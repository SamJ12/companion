# Cuts Sam's song into pieces that heart-song.js can place to the exact sample. python3 tools/song/cut.py song.mp3 beta/scenes/heart-song
# The song: 90 beats a minute without any drift, first kick at .5275 s, 132 bars with a kick on nearly every beat; then an outro without drums, left out,
# so that it goes round for ever on the beat. A piece is 6 bars (16 s). Decoders add an unknown bit of silence in front of an mp3, each browser its own;
# so every file begins with a short chirp that is never played: heart-song.js finds it and knows where the music starts. (.05 s chirp, .25 s music)
import subprocess,sys,numpy as np
src,out=sys.argv[1:]; sr=44100; B=.5275; CUT=.03; PRE=.02; POST=.05
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','2','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2)*10**(-1/20)
t=np.arange(int(.02*sr))/sr; chirp=.5*np.sin(2*np.pi*(1000*t+125000*t*t))*np.sin(np.pi*t/.02)
for i in range(22):
    s=B-CUT+16*i-PRE; n=int(round(s*sr)); m=int(round((16+PRE+POST)*sr)); head=np.zeros((int(.25*sr),2),np.float32); p=int(.05*sr); head[p:p+len(chirp)]=chirp[:,None]
    x=np.vstack([head,a[n:n+m],np.zeros((2304,2),np.float32)]).astype('<f4')
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','192k',f'{out}/{i:02d}.mp3'],input=x.tobytes(),check=True)
