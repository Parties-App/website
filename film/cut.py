# Draws the pointer on the frames and joins the end to the start.
import os,sys
from multiprocessing import Pool
from PIL import Image,ImageDraw,ImageFilter
N=585; W,H=1600,1000; K=W/1440
src=lambda i:f"{'fa' if i<292 else 'fb'}/{i:04}.png"
pts={}
for d in('fa','fb'):
    for l in open(d+'/pointer.txt'):
        a=l.split()
        if len(a)==3:
            i=int(a[0])
            if (i<292)==(d=='fa'): pts[i]=(float(a[1]),float(a[2]))
S=4; A=[(0,0),(0,17),(4,13.2),(6.6,19.4),(9.4,18.2),(6.8,12.2),(12.4,12.2)]
def arrow():
    im=Image.new('RGBA',(34*S,40*S)); d=ImageDraw.Draw(im); p=[((x*1.25+6)*S,(y*1.25+5)*S) for x,y in A]
    sh=Image.new('RGBA',im.size); ImageDraw.Draw(sh).polygon([(x,y+2*S) for x,y in p],fill=(0,0,0,150)); sh=sh.filter(ImageFilter.GaussianBlur(2*S))
    d.polygon(p,fill=(12,12,14,255)); d.line(p+[p[0],p[1]],fill=(255,255,255,255),width=int(1.5*S),joint='curve')
    sh.alpha_composite(im); return sh.resize((34,40),Image.LANCZOS)
C=arrow()
def one(i):
    im=Image.open(src(i)).convert('RGB').resize((W,H),Image.LANCZOS)
    x,y=pts.get(i,pts.get(1,(720,450)))
    if x<1432: im.paste(C,(round(x*K)-6,round(y*K)-5),C)
    if i>=N-12:
        im=Image.blend(im,Image.open(src(0)).convert('RGB').resize((W,H),Image.LANCZOS),(i-(N-13))/13)
    im.save(f'cut/{i:04}.png',compress_level=1)
if __name__=='__main__':
    os.makedirs('cut',exist_ok=True)
    with Pool(8) as p: p.map(one,range(N),chunksize=8)
