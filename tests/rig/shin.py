# shin.py IN OUT : Tomas' bare legs. The hair was painted on in dark clumps that look like dirt from a step away; it stays as a faint trace.
# Works on the picture inside the packed model: only skin that belongs to thighs and calves, everything else is left alone.
import sys,os,shutil,struct,json,zlib,io; sys.path.insert(0,'/tmp/kn'); from kn2 import *; from PIL import Image
def repaint(src,dst,tex,q=90):
    b=open(src,'rb').read(); m,lz,lb=struct.unpack('<4sII',b[:12]); body=zlib.decompress(b[12:12+lz],-15); hl=struct.unpack('<I',body[:4])[0]; h=json.loads(body[4:4+hl]); old=h['im'][0]; rest=b[12+lz+old:]
    f=io.BytesIO(); Image.fromarray(tex).save(f,'WEBP',quality=q,method=6); im=f.getvalue(); h['im'][0]=len(im); j=json.dumps(h,separators=(',',':')).encode(); body=struct.pack('<I',len(j))+j+body[4+hl:]; c=zlib.compressobj(9,zlib.DEFLATED,-15,9); z=c.compress(body)+c.flush()
    open(dst,'wb').write(struct.pack('<4sII',m,len(z),len(body))+z+im+rest); return old,len(im),len(b),12+len(z)+len(im)+len(rest)
def main(src,dst,n='tomas',keep=.30,light=.55,sg=15.):
    I,D,JP,tex=unbin(f'{src}/r_{n}.bin'); rm=np.round(np.array(Image.open(f'/tmp/kn/g13/rm_{n}.webp').convert('L'))/60).astype(int); H=tex.shape[0]; dom=D['JOINTS_0'][np.arange(len(D['W'])),D['W'].argmax(1)]; us=np.zeros((H,H),np.uint8)
    for q in np.round((D['TEXCOORD_0'][I[np.isin(dom,(11,12,14,15))[I].all(1)]]*H-.5)*16).astype(np.int32): cv2.fillConvexPoly(us,q,1,cv2.LINE_8,4)
    m=((us>0)&(rm==0)); m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((3,3),np.uint8)); t=tex.astype('f4'); al=np.zeros((H,H),np.uint8)
    for q in np.round((D['TEXCOORD_0'][I[~np.isin(dom,(11,12,14,15))[I].all(1)]]*H-.5)*16).astype(np.int32): cv2.fillConvexPoly(al,q,1,cv2.LINE_8,4)
    al=(al>0)|((us>0)&(m==0)); wide=(cv2.dilate(m,np.ones((9,9),np.uint8))>0)&~al        # a few points beyond the edge too: dark edges showed as thin lines round the knee
    def soft(im,w,s): return cv2.GaussianBlur(im*w[...,None],(0,0),s)/np.maximum(cv2.GaussianBlur(w,(0,0),s),1e-3)[...,None]
    w=m.astype('f4'); lo=soft(t,w,sg); lum=t.mean(2)-lo.mean(2); w2=w*np.clip(1+np.minimum(lum,0)/14.,.02,1); lo=soft(t,w2,sg)      # the second mean leaves the hair out
    d=t-lo; dl=d.mean(2,keepdims=True); new=lo+d*np.where(dl<0,keep,light); new=np.where(((m==0)&wide)[...,None]|(dl<-26),lo,new); a=wide.astype('f4')[...,None]; out=np.clip(t+(new-t)*a,0,255).round().astype(np.uint8); os.makedirs(dst,exist_ok=True)
    print(n,'skin of the legs %.1f %% of the picture'%(m.mean()*100),'picture and file, before and now',repaint(f'{src}/r_{n}.bin',f'{dst}/r_{n}.bin',out)); back=unbin(f'{dst}/r_{n}.bin')[3].astype('f4'); print('rest of the picture, mean difference %.2f'%np.abs(back-t)[m==0].mean()); shutil.copy(f'{src}/ab_{n}.txt',f'{dst}/ab_{n}.txt') if src!=dst else None
if __name__=='__main__': main(*sys.argv[1:3])
