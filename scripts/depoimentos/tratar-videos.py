"""Tratamento dos 5 depoimentos (Wilker, 15/12/2026): mesma luz e cor em todos
(gama até a mesma luminância média + contraste, saturação e temperatura iguais),
som limpo e no mesmo volume (-16 LUFS), entrada e saída suaves, corte em frase
inteira e a Jolie um pouco mais lenta (92%).
Uso: python tratar-videos.py <pasta>  (lê <pasta>/antes/<slug>.mp4, grava <pasta>/novo/)
`antes` = os cortes de 30/07/2026 (git 5c04fb21); os brutos das gravações não estão
no Dropbox. Mudou o corte? Rodar transcrever.py e gerar-fala.py de novo."""
import subprocess, math, json, sys, re
D=sys.argv[1]
Y={'casa-1190':139.87,'jolie-cafe-patisserie':125.62,'mr-cupcake-confeitaria':142.72,'o-maestro-cafe':127.25,'paneer-patisserie':143.09}
T=134.0
CORTE={'casa-1190':(7.80,None),'o-maestro-cafe':(1.80,None),'mr-cupcake-confeitaria':(0,21.85)}
for slug,y in Y.items():
    src=f"{D}/antes/{slug}.mp4"; out=f"{D}/novo/{slug}.mp4"
    g=math.log(y/255)/math.log(T/255)
    lento = slug=='jolie-cafe-patisserie'
    dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
    ss,to=CORTE.get(slug,(0,None))
    dur=(to or dur)-ss
    if lento: dur/=0.92
    vf=(("setpts=PTS/0.92," if lento else "")+
        f"eq=gamma={g:.3f}:contrast=1.06:saturation=1.08,colortemperature=temperature=6100:mix=0.6,"
        "unsharp=5:5:0.35,"
        f"fade=t=in:st=0:d=0.25,fade=t=out:st={dur-0.4:.2f}:d=0.4,format=yuv420p")
    af=(("atempo=0.92," if lento else "")+"highpass=f=80,afftdn=nf=-28,"
        "loudnorm=I=-16:TP=-1.5:LRA=11,"
        f"afade=t=in:st=0:d=0.15,afade=t=out:st={dur-0.4:.2f}:d=0.4,aresample=48000")
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(ss)]+(['-to',str(to)] if to else [])+['-i',src,'-vf',vf,'-af',af,'-c:v','libx264','-preset','slow','-crf','23','-profile:v','high','-pix_fmt','yuv420p','-movflags','+faststart','-c:a','aac','-b:a','128k',out],check=True)
    print(slug, f"gamma {g:.3f}", f"dur {dur:.2f}")
