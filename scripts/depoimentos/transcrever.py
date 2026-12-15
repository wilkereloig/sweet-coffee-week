"""Transcreve vídeos com tempo por palavra (faster-whisper, CPU).
Uso: python transcrever.py <modelo: small|medium|large-v3> <saida.json> <videos...>"""
import sys, json
from faster_whisper import WhisperModel
m = WhisperModel(sys.argv[1], device="cpu", compute_type="int8")
out = {}
for f in sys.argv[3:]:
    segs, info = m.transcribe(f, language="pt", word_timestamps=True, vad_filter=False, beam_size=5)
    ws = []
    for s in segs:
        for w in s.words: ws.append([round(w.start,2), round(w.end,2), w.word])
    out[f] = ws
    print(f, '|', ''.join(w[2] for w in ws).strip()[:400], flush=True)
json.dump(out, open(sys.argv[2],'w',encoding='utf-8'), ensure_ascii=False)
