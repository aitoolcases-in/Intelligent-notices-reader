# Natural neural voiceover per beat: python vo_edge.py <dir> [voice] [rate]. Writes vo_XX.wav, vo.js, vo.json.
import json, sys, subprocess, os
d=sys.argv[1]; voice=sys.argv[2] if len(sys.argv)>2 else 'en-US-AvaMultilingualNeural'; rate=sys.argv[3] if len(sys.argv)>3 else '-2%'
L=json.load(open(f'{d}/vo_lines.json')); env=dict(os.environ,SSL_CERT_FILE='/root/.ccr/ca-bundle.crt'); durs=[]
for i,t in enumerate(L):
    mp=f'{d}/vo_{i:02d}.mp3'
    for _ in range(4):
        subprocess.run(['edge-tts','--proxy',os.environ.get('HTTPS_PROXY',''),'--voice',voice,f'--rate={rate}','--text',t,'--write-media',mp],env=env,capture_output=True)
        if os.path.exists(mp) and os.path.getsize(mp)>1000: break
    # trim leading/trailing silence, 24 kHz mono wav
    subprocess.run(['ffmpeg','-v','error','-y','-i',mp,'-af','silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse','-ar','24000','-ac','1',f'{d}/vo_{i:02d}.wav'],check=True)
    dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{d}/vo_{i:02d}.wav']).decode())
    durs.append(round(dur,3))
open(f'{d}/vo.js','w').write('window.VO='+json.dumps(durs)+';')
json.dump({'lines':L,'durs':durs,'voice':voice,'rate':rate},open(f'{d}/vo.json','w'))
print(durs,round(sum(durs),1),'s of speech')
