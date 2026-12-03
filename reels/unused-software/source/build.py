import subprocess
SRC="/root/.claude/uploads/f6ac6669-84db-5730-9308-c4598a9b4fb5/ca74aa39-Accrevise_Unused_Software_preview_silent.mp4"
R=[(0.16,3.04),(3.12,6.4),(6.56,10.8)]
A=[(0.08,2.72),(3.104,7.6),(7.669,10.64),(10.773,14.92),(15.187,19.6),(19.68,24.08),(24.16,28.72)]
# (video seg start, end, line, offset of speech inside the seg)
plan=[(0.0,2.8,('A',0),0.2),(2.8,4.5,('R',0),0.1),(4.5,8.7,('A',1),0.25),(8.7,11.0,('R',1),0.6),
      (11.0,14.0,('A',2),0.15),(14.0,18.0,('A',3),0.2),(18.0,22.0,('A',4),0.2),(22.0,25.0,('R',2),0.2),
      (25.0,28.7,('A',5),0.2),(28.7,34.0,('A',6),0.6)]
vparts=[];aparts=[];t=0.0;log=[]
for k,(s,e,(spk,i),off) in enumerate(plan):
    a,b=(R if spk=='R' else A)[i]; a-=0.04; b+=0.08; sd=b-a
    need=off+sd+0.25; ext=max(0.0,need-(e-s)); dur=(e-s)+ext
    v=f'v{k}.mp4'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{s}','-to',f'{e}','-i',SRC,'-vf',f'tpad=stop_mode=clone:stop_duration={ext:.3f},fps=30,format=yuv420p','-an','-c:v','libx264','-crf','16','-preset','fast',v],check=True)
    c=f'a{k}.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{a:.3f}','-to',f'{b:.3f}','-i','ronnie.mp3' if spk=='R' else 'alia.mp3','-ar','48000','-ac','1',c],check=True)
    vparts.append(v); aparts.append((c,t+off)); log.append(f'{spk}{i}: scene {s}-{e}s held +{ext:.2f}s, line at {t+off:.2f}s'); t+=dur
open('vlist.txt','w').write(''.join(f"file '{v}'\n" for v in vparts))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','vlist.txt','-c','copy','video.mp4'],check=True)
inp=sum([['-i',c] for c,_ in aparts],[])
flt=''.join(f'[{k}]adelay={int(o*1000)}|{int(o*1000)}[d{k}];' for k,(c,o) in enumerate(aparts))
flt+=''.join(f'[d{k}]' for k in range(len(aparts)))+f'amix=inputs={len(aparts)}:normalize=0,apad=whole_dur={t:.3f},atrim=0:{t:.3f},loudnorm=I=-14:TP=-1.5,aresample=48000,aformat=channel_layouts=stereo[o]'
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',flt,'-map','[o]','-ar','48000','vo.wav'],check=True)
print('\n'.join(log)); print('total',round(t,2))
