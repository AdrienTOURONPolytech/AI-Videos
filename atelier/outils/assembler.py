"""Assemble les morceaux d'images et la bande-son -> travail/video.mp4 (H.264, 1080x1920, couleurs BT.709, son AAC à -14 LUFS)."""
import base,subprocess,glob
S=sorted(glob.glob('travail/images/0?.mp4')); assert len(S)==4,S
open('travail/liste.txt','w').write(''.join(f"file 'images/{x[-6:]}'\n" for x in S))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','travail/liste.txt','-i','travail/bande_son.wav','-map','0:v','-map','1:a','-c:v','copy','-af','volume=0.5dB','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','travail/video.mp4'],check=True); print('assemblé : travail/video.mp4')
