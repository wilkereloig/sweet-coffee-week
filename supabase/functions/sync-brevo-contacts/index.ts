// =============================================================================
// Edge Function: sync-brevo-contacts
// Mantém a lista mestre "Sweet & Coffee Week" no Brevo com TODO e-mail que aceitou
// receber novidades. Quem aceitou vem de public.brevo_contatos_consentidos() (LGPD:
// só consentimento explícito; fonte nova entra lá, não aqui).
// Cada contato leva FIRSTNAME e ORIGEM (ex.: "Cartoon avaliação, Lovers 2026.1").
//
// Chamada: agendador scw-brevo-sincronizar (pg_cron, a cada 30 min), POST sem corpo útil.
// Pode ser chamada por qualquer um (verify_jwt off, como caca-push): é idempotente e
// tem trava de 10 min entre execuções, registrada em public.brevo_sincronizacao.
// {"incluir_antigas": true} copia também os contatos das listas antigas (2 e 3).
//
// Secrets: BREVO_API_KEY (já existe). SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY injetadas.
// =============================================================================

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const LISTA_MESTRE = 'Sweet & Coffee Week'
const PASTA = 1 // pasta das listas Sweet Lovers
const LISTAS_ANTIGAS = [2, 3]
const TRAVA_MIN = 10
const API = 'https://api.brevo.com/v3'

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405)
  const KEY = Deno.env.get('BREVO_API_KEY')
  if (!KEY) return json({ error: 'sem_BREVO_API_KEY' }, 500)
  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const corpo = await req.json().catch(() => ({}))

  const brevo = async (path: string, init: RequestInit = {}) => {
    const r = await fetch(API + path, { ...init, headers: { 'api-key': KEY, 'Content-Type': 'application/json', accept: 'application/json' } })
    const txt = await r.text()
    let dado: any = null
    try { dado = txt ? JSON.parse(txt) : null } catch { dado = txt }
    return { ok: r.ok, status: r.status, dado }
  }
  const registrar = async (resultado: unknown) => { await db.from('brevo_sincronizacao').insert({ resultado }) }

  // trava: no máximo 1 execução a cada 10 min
  const { data: ultima } = await db.from('brevo_sincronizacao').select('em').order('em', { ascending: false }).limit(1)
  if (ultima?.[0] && Date.now() - new Date(ultima[0].em).getTime() < TRAVA_MIN * 60_000) {
    return json({ ok: true, pulado: 'trava_10_min' })
  }

  try {
    // atributo ORIGEM (400 = já existe)
    await brevo('/contacts/attributes/normal/ORIGEM', { method: 'POST', body: JSON.stringify({ type: 'text' }) })

    // lista mestre: acha pelo nome ou cria
    const listas = await brevo('/contacts/lists?limit=50')
    let listaId = (listas.dado?.lists || []).find((l: any) => l.name === LISTA_MESTRE)?.id
    if (!listaId) {
      const nova = await brevo('/contacts/lists', { method: 'POST', body: JSON.stringify({ name: LISTA_MESTRE, folderId: PASTA }) })
      if (!nova.ok) throw new Error('criar_lista ' + nova.status + ' ' + JSON.stringify(nova.dado))
      listaId = nova.dado.id
    }

    const data: any[] = [] // PostgREST devolve no máximo 1000 linhas por chamada
    for (let de = 0; ; de += 1000) {
      const { data: pag, error } = await db.rpc('brevo_contatos_consentidos').order('email').range(de, de + 999)
      if (error) throw new Error('db ' + error.message)
      data.push(...(pag || []))
      if (!pag || pag.length < 1000) break
    }
    const contatos = data.map((c: any) => ({
      email: c.email,
      attributes: { ORIGEM: c.origem, ...(c.nome ? { FIRSTNAME: String(c.nome).split(' ')[0] } : {}) },
    }))

    let importacao: unknown = null
    if (contatos.length) {
      const imp = await brevo('/contacts/import', {
        method: 'POST',
        body: JSON.stringify({ listIds: [listaId], updateExistingContacts: true, emptyContactsAttributes: false, jsonBody: contatos }),
      })
      if (!imp.ok) throw new Error('importar ' + imp.status + ' ' + JSON.stringify(imp.dado))
      importacao = imp.dado // { processId }: o Brevo processa em segundo plano
    }

    // uma vez: traz os contatos das listas antigas para a mestre
    let antigas = 0
    if (corpo?.incluir_antigas) {
      for (const id of LISTAS_ANTIGAS) {
        for (let offset = 0; ; offset += 500) {
          const pag = await brevo(`/contacts/lists/${id}/contacts?limit=500&offset=${offset}`)
          const emails = (pag.dado?.contacts || []).map((c: any) => c.email).filter(Boolean)
          for (let i = 0; i < emails.length; i += 150) {
            const add = await brevo(`/contacts/lists/${listaId}/contacts/add`, { method: 'POST', body: JSON.stringify({ emails: emails.slice(i, i + 150) }) })
            if (add.ok) antigas += (add.dado?.contacts?.success || []).length
          }
          if (emails.length < 500) break
        }
      }
    }

    const resultado = { ok: true, lista: listaId, consentidos: contatos.length, antigas_adicionadas: antigas, importacao }
    await registrar(resultado)
    return json(resultado)
  } catch (e) {
    const resultado = { ok: false, erro: String((e as Error)?.message || e) }
    await registrar(resultado)
    return json(resultado, 502)
  }
})
