-- Reverte 20270130_brevo_sincronizar_consentidos.sql (a lista e os contatos no Brevo ficam).
select cron.unschedule('scw-brevo-sincronizar');
drop function if exists public.brevo_contatos_consentidos();
drop table if exists public.brevo_sincronizacao;
