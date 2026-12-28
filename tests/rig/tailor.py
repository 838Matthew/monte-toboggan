# tailor.py IN_DIR OUT_DIR [names] : trousers, shorts and shirt fronts for standing.
# The riders were made sitting. Standing up, the cloth of a sitting body hung on them like an apron, with a hole between the legs. Here each of the four gets a pair of trousers (or shorts)
# cut like real ones: two halves, sewn together down the middle of the front and the back, each going round one leg. They are only drawn when a rider stands (Limbs.breadth); sitting, nothing changes.
# Cloth: a small even patch of the rider's own trousers, laid over and over (mirrored); light and shade, seams and stitches are colours of the corners. So the picture of the rider stays as it is.
# Lengths in metres; heights from the middle of the two hip joints, legs straight (lap0.ST).
import sys,os; from kn2 import *; from hb import hipsbin,lap0,WD,HT,R0,FI,TOP; from rebin import rebin; import re
from scipy.interpolate import PchipInterpolator as PC; from scipy.ndimage import gaussian_filter,gaussian_filter1d,distance_transform_edt; from scipy.spatial import cKDTree
from scipy.ndimage import map_coordinates
unv=lambda v:v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-12)
# hips: height, half width, front, back (from the line of the hip joints); legs: height, inner edge, outer edge, front, back
SPEC=dict(
 ricardo=dict(folds=1.6,crotch=-.135,hem=-.440,shorts=1,cap=-.030,
  hips=[(.16,.250,.096,-.172),(.10,.262,.100,-.182),(.04,.274,.105,-.180),(-.02,.292,.111,-.172),(-.08,.305,.116,-.160),(-.14,.312,.119,-.152),(-.20,.314,.120,-.148)],
  legs=[(-.135,.0,.313,.119,-.150),(-.20,.022,.315,.120,-.146),(-.26,.040,.315,.121,-.143),(-.32,.054,.316,.121,-.140),(-.38,.064,.318,.120,-.138),(-.44,.070,.321,.119,-.137)],
  shirt=dict(top=.168,front=.139,back=.188,wide=.300,hem=[(0,-.012),(5,-.050),(13,-.080),(24,-.090),(37,-.084),(52,-.052),(68,-.008),(81,.012),(95,.010),(110,-.020),(130,-.068),(150,-.092),(180,-.098)])),
 tomas=dict(folds=1.6,crotch=-.140,hem=-.470,shorts=1,cap=-.052,
  hips=[(.16,.232,.205,-.176),(.10,.244,.200,-.186),(.04,.253,.190,-.176),(-.02,.263,.177,-.168),(-.08,.273,.164,-.160),(-.14,.280,.151,-.153),(-.20,.284,.140,-.148)],
  legs=[(-.140,.0,.281,.150,-.152),(-.20,.020,.284,.140,-.148),(-.26,.036,.285,.132,-.145),(-.32,.048,.287,.126,-.142),(-.38,.057,.288,.121,-.140),(-.47,.066,.291,.116,-.138)],
  shirt=dict(top=.236,front=.200,back=.192,wide=.274,hem=[(0,-.030),(45,-.024),(90,-.012),(135,-.018),(180,-.030)])),
 matilde=dict(folds=.62,crotch=-.135,hem=-.945,shorts=0,
  hips=[(.14,.205,.182,-.128),(.10,.226,.176,-.154),(.04,.246,.163,-.162),(-.02,.258,.150,-.156),(-.08,.267,.137,-.147),(-.14,.271,.125,-.138),(-.20,.271,.115,-.131)],
  legs=[(-.135,.0,.271,.126,-.139),(-.20,.022,.271,.115,-.131),(-.26,.037,.268,.108,-.126),(-.32,.050,.265,.103,-.122),(-.38,.061,.262,.098,-.118),(-.46,.076,.260,.093,-.113),(-.56,.095,.263,.085,-.108),(-.68,.115,.269,.079,-.103),(-.80,.132,.270,.075,-.094),(-.945,.148,.266,.071,-.084)],
  shirt=dict(top=.300,front=.184,back=.178,wide=.258,hem=[(0,.050),(45,.055),(90,.066),(135,.062),(180,.056)])),
 agostinho=dict(crotch=-.135,hem=-.995,shorts=0,
  hips=[(.16,.258,.146,-.166),(.10,.264,.143,-.176),(.04,.278,.140,-.172),(-.02,.290,.136,-.162),(-.08,.297,.132,-.153),(-.14,.300,.127,-.146),(-.20,.302,.122,-.141)],
  legs=[(-.135,.0,.300,.128,-.147),(-.20,.022,.302,.122,-.141),(-.26,.038,.305,.119,-.138),(-.32,.050,.309,.116,-.136),(-.38,.062,.313,.113,-.133),(-.46,.079,.318,.109,-.129),(-.56,.099,.322,.104,-.126),(-.68,.121,.325,.100,-.123),(-.80,.141,.316,.095,-.117),(-.90,.151,.311,.097,-.113),(-.995,.157,.307,.101,-.111)],
  shirt=dict(top=.172,front=.158,back=.186,wide=.302,hem=[(0,-.054),(45,-.048),(90,-.036),(135,-.032),(180,-.036)])))
def patch(tex,rm,used,cls,S,bright):
    """the most even square of S points of this cloth"""
    lum=tex.mean(2).astype('f4'); lo=cv2.GaussianBlur(lum,(0,0),1.6); ok=((rm==cls)&(used>0)).astype('f8'); I0=cv2.integral(1-ok); I1,I2=cv2.integral2(lo.astype('f8')); a=lambda M:M[S:,S:]-M[:-S,S:]-M[S:,:-S]+M[:-S,:-S]; n=S*S
    bad=a(I0); m=a(I1)/n; sd=np.sqrt(np.maximum(a(I2)/n-m*m,0)); sc=np.where(bad<1,sd/np.maximum(m,1)*100-m*bright,1e9); y,x=np.unravel_index(sc.argmin(),sc.shape); return x,y,sd[y,x],m[y,x],bad[y,x]
NC=120
def hullmap(pts,rr=None):
    """how far out a surface is, for every height and every direction"""
    h=np.zeros((HT//6+2,NC),'f4'); np.maximum.at(h,(((TOP-pts[:,1])*1000/6).round().astype(int).clip(0,h.shape[0]-1),np.round((np.arctan2(pts[:,0],pts[:,2])/np.pi+1)*NC/2).astype(int)%NC),np.hypot(pts[:,0],pts[:,2])); return h
def hullat(h,x,y,z,order=1): q=np.concatenate([h[:,-2:],h,h[:,:2]],1); return map_coordinates(q,[np.ravel((TOP-y)*1000/6),np.ravel((np.arctan2(x,z)/np.pi+1)*NC/2+2)],order=order,mode='nearest').reshape(np.shape(x))
def rounddil(h,k): q=np.concatenate([h[:,-k:],h,h[:,:k]],1); return cv2.dilate(q,np.ones((2*k+1,2*k+1)))[:,k:-k]
def rounder(h,k): q=np.concatenate([h[:,-k:],h,h[:,:k]],1); return cv2.erode(q,np.ones((2*k+1,2*k+1)))[:,k:-k]
def roundblur(h,sg): q=np.concatenate([h[:,-12:],h,h[:,:12]],1); return cv2.GaussianBlur(q,(0,0),sg)[:,12:-12]
def spots(tri_,k=14):
    rg=np.random.default_rng(1); a,b=rg.random((2,k,len(tri_),1)); f=a+b>1; a,b=np.where(f,1-a,a),np.where(f,1-b,b); return (tri_[:,0]*(1-a-b)+tri_[:,1]*a+tri_[:,2]*b).reshape(-1,3)
def skinmap(tex,rm,sp):
    t=cv2.GaussianBlur(tex.astype('f4'),(0,0),1.); a=np.array(sp.get('skin',(205,150,120)),float); q=t/np.maximum(t.mean(2,keepdims=True),1); return np.where((np.abs(q-a/a.mean()).max(2)<.10)&(rm!=1)&(rm!=2)&(t.mean(2)>140),3,0)
def tri(s,L): s=np.mod(s,2*L); return np.where(s>L,2*L-s,s)
def skinw(P0_,W,R,T,JP,nn):
    M=np.einsum('nk,kij->nij',W,R); t=np.einsum('nk,ki->ni',W,T-np.einsum('kij,kj->ki',R,JP)); r=np.linalg.solve(M,(P0_-t)[...,None])[...,0]; n=np.linalg.solve(M,nn[...,None])[...,0]; return r,unv(n)
def grid(ny,nx,wrap=False): i,j=np.mgrid[0:ny-1,0:nx-1]; a=i*nx+j; return np.stack([np.stack([a,a+nx,a+1],-1),np.stack([a+1,a+nx,a+nx+1],-1)],2).reshape(-1,3)
class Bag:
    def __init__(s): s.p=[];s.n=[];s.c=[];s.w=[];s.uv=[];s.f=[];s.k=0
    def add(s,p,n,c,w,uv,f): s.p.append(p);s.n.append(n);s.c.append(c);s.w.append(w);s.uv.append(uv);s.f.append(f+s.k);s.k+=len(p)
def higher(sp,dy):
    """the same clothes with the crotch dy higher: the inner edges of the legs move up with it and are back at the old line at mid thigh"""
    hp=np.array(sp['hips'],float)[::-1]; lg=np.array(sp['legs'],float)[::-1]; yo=sp['crotch']; yc=round(yo+dy,4); hip=lambda y:[float(PC(hp[:,0],hp[:,k])(y)) for k in (1,2,3)]; inn=PC(lg[:,0],lg[:,1]); L=[(yc,0.,*hip(yc))]
    for y in (yc-.035,*[v[0] for v in sp['legs'][1:]]):
        if y>yc-.03: continue
        q=[float(PC(lg[:,0],lg[:,k],extrapolate=True)(min(y,yo))) for k in (2,3,4)]; L.append((y,float(inn(max(lg[0,0],y-dy*ss(-.46,-.16,y)))) ,*q))
    return dict(sp,crotch=yc,legs=L)
def main(n,src,dst):
    sp=SPEC[n]; sp=higher(sp,float(os.environ.get('UP','.036'))); brk={a:(int(b),int(c)) for a,b,c in re.findall(r"(\w+): \[(\d+), (\d+)\]",open(os.environ.get('RIDERS','/tmp/kn/riders0.js')).read())}; a0,b0=brk.get(n,(0,0))
    I,D,JP,tex,rm,P,N,R,T,o=hipsbin(n,src); H=tex.shape[0]; uv=D['TEXCOORD_0']; c0=o['c']; S=o['S']; sg=1 if JP[11][0]>0 else -1; hx=abs(T[11][0]); print(n,'triangles',len(I),'sitting only',a0,'standing only',b0)
    used=np.zeros((H,H),np.uint8)
    for q in np.round((uv[I]*H-.5)*16).astype(np.int32): cv2.fillConvexPoly(used,q,1,cv2.LINE_8,4)
    kc=rm[np.clip((uv[I].mean(1)[:,1]*H).astype(int),0,H-1),np.clip((uv[I].mean(1)[:,0]*H).astype(int),0,H-1)]; C=P[I].mean(1)-c0; dom=o['dom'][I]; low=np.isin(dom,(0,1,2,11,12,13,14,15,16)).all(1); com=np.arange(len(I)); com=(com>=a0)&(com<len(I)-b0); tail=np.arange(len(I))>=len(I)-b0
    B=Bag(); im,tid,cm,zb=lap0.roll(I[a0:],D,tex,rm,N,dict(o,keep=np.nonzero(np.isin(o['dom'],(0,1,2,11,14,12,15))[I[a0:]].all(1))[0]))
    tc_=np.clip((uv[I].mean(1)*H).astype(int),0,H-1); cl0=cv2.GaussianBlur(tex.astype('f4'),(0,0),1.2)[tc_[:,1],tc_[:,0]]*(D['COLOR_0'][I][:,:,:3].astype(float).mean(1)/255); chrom=lambda c:np.stack([c.mean(-1)/255*.3,(c[...,0]-c[...,2])/np.maximum(c.mean(-1),25),(c[...,0]-c[...,1])/np.maximum(c.mean(-1),25)*1.6],-1)
    md=lambda q_:np.median(chrom(cl0[q_]),0); m1,m2=md((kc==1)&low&(C[:,1]>.0)),md((kc==2)&low); m3=chrom(np.array(sp.get('skin',(196,142,112)),float)); un_=~np.isin(kc,(1,2)); q_=chrom(cl0); d1,d2,d3=[np.linalg.norm(q_-v_,axis=1) for v_ in (m1,m2,m3)]
    kr=kc.copy(); kc=np.where(un_&(C[:,1]>-.115),np.where(d1<d2,1,2),np.where(un_,np.where(d2<d3,2,3),kc)); print(n,'told by colour',[int((kc[un_&low]==k_).sum()) for k_ in (1,2,3)],m1.round(2),m2.round(2),m3.round(2))
    # ---- what the shirt leaves free: how far out the inside of the shirt is, for each angle and height
    col=lambda cls,f:np.median(im[(cm==cls)&f&(zb>0)],0).astype(float)
    yy,xx=np.mgrid[0:HT,0:WD]; ys=TOP-yy*.001; base=col(2,(ys<-.16)&(ys>-.30)); lum=im.mean(2); th=(cm==2)&(ys<-.14)&(ys>-.32)&(zb>0); base=np.percentile(im[th&(lum>np.percentile(lum[th],55))&(lum<np.percentile(lum[th],90))],50,0).astype(float); print(n,'cloth of the trousers',base.round())
    sh=(cm==1)&(zb>0)
    # ================= the trousers
    hp=np.array(sp['hips'],float)[::-1]; lg=np.array(sp['legs'],float)[::-1]; hf=[PC(hp[:,0],hp[:,k],extrapolate=True) for k in (1,2,3)]; lf=[PC(lg[:,0],lg[:,k],extrapolate=True) for k in (1,2,3,4)]; yc,ye=sp['crotch'],sp['hem']; ky=T[12][1]-c0[1]; short=sp['shorts']
    top=.135 if n!='matilde' else .125
    ax=lambda y:(np.interp(y,[T[13][1]-c0[1],ky,0,.2],[abs(T[13][0]),abs(T[12][0]),hx,hx]),np.interp(y,[T[13][1]-c0[1],ky,0,.2],[T[13][2]-c0[2],T[12][2]-c0[2],0,0]))
    F1=(-1,2.3,2.7)
    def rho(phi,y,wall=False):
        cx,cz=ax(y); s,c=np.sin(phi),np.cos(phi); xi,xo,zf,zk=[f(np.clip(y,ye,yc+.012)) for f in lf]; d=np.where(c>0,zf-cz,cz-zk); w=np.maximum(np.where(s>0,xo-cx,cx-xi),.004); e=2.35; rl=1/((np.abs(s)/w)**e+(np.abs(c)/d)**e)**(1/e)
        a,f,b=[g(np.maximum(y,-.20)) for g in hf]; e=2.5; lo,hi=np.zeros_like(rl),np.full_like(rl,.7)
        for _ in range(26):
            m=(lo+hi)/2; X,Z=cx+m*s,cz+m*c; q=(np.abs(X)/a)**e+(np.abs(Z)/np.where(Z>0,f,-b))**e; lo,hi=np.where(q<1,m,lo),np.where(q<1,hi,m)
        rc=np.where(s<-1e-3,cx/np.maximum(-s,1e-3),9.); k=np.where(c>0,.004,.016); h_=np.clip(.5+.5*(rc-lo)/k,0,1); rh=rc*(1-h_)+lo*h_-k*h_*(1-h_); rh=np.minimum(rh,rc)
        g=ss(yc+.012,yc-.075,y); return (rc<lo-.010) if wall else rh*(1-g)+rl*g
    SIDE=[1.]
    def bump(phi,y):
        """folds and round parts, on top of the plain cut"""
        sd_=SIDE[0]; q_=lambda p0:(phi-np.radians(p0)+np.pi)%(2*np.pi)-np.pi
        def hang(p0,p1,y0,y1,w,fade=.05):
            """a fold that runs down the leg: from direction p0 at height y0 to direction p1 at y1"""
            u=np.clip((y0-y)/(y0-y1),0,1); return np.exp(-((phi-np.radians(p0+(p1-p0)*u+7*np.sin(u*4.4+p0*.13+sd_))+np.pi)%(2*np.pi)-np.pi)**2/np.radians(w)**2)*ss(y0+.02,y0-fade,y)*ss(y1-.02,y1+fade,y)
        cross=lambda p0,y0,sl,w,l:np.exp(-((y-y0-sl*q_(p0))/w)**2)*np.exp(-(q_(p0)/np.radians(l))**2)
        ang=lambda p0,w:np.exp(-(((phi-np.radians(p0)+np.pi)%(2*np.pi)-np.pi)/np.radians(w))**2); g=lambda y0,w:np.exp(-((y-y0)/w)**2); r=0*phi
        r=r+.013*ang(168,38)*g(yc+.080,.055)-.005*ang(178,40)*g(yc-.015,.022)                                   # the seat, and the crease under it
        cr=lambda p0,y0,sl,w,l:np.exp(-((y-y0-sl*(phi-np.radians(p0)))/w)**2)*np.exp(-((phi-np.radians(p0))/np.radians(l))**2)
        r=r-.0036*cr(-8,yc+.027,.060,.0125,36)+.0024*cr(-4,yc+.053,.060,.0125,32)-.0026*cr(6,yc+.079,.045,.0125,26)       # pulled from the crotch to the hip
        r=r-.0026*cr(-52,yc-.037,-.05,.0125,28)+.0018*cr(-55,yc-.063,-.055,.0125,28)
        r=r+.0022*np.sin(3*phi+1.1+3*y)*ss(-.12,-.30,y)+.0018*np.sin(4*phi+.4-6*y)*ss(-.16,-.34,y)
        be=ss(yc-.01,yc-.09,y)
        if not short:
            k=ky; m_=sp.get('folds',1.); f=0*r
            f=f+.010*ang(0,44)*g(k+.012,.060)-.004*ang(0,60)*g(k-.075,.040)                                          # the knee, and the hollow under it
            f=f+.0062*hang(-34,34+4*sd_,yc-.03,k+.05,13)-.0050*hang(-60,8+4*sd_,yc-.05,k+.045,14)+.0036*hang(66,58,yc-.02,k+.02,13)   # across the thigh, from the crotch to the outside of the knee
            f=f+.0078*hang(46-8*sd_,2,k-.045,ye+.085,13)-.0062*hang(76-8*sd_,30,k-.05,ye+.080,14)+.0050*hang(-34,-72+8*sd_,k-.055,ye+.10,13)-.0050*hang(-6,-44+8*sd_,k-.08,ye+.10,12)   # down the shin
            f=f+.0060*hang(150,172+8*sd_,k-.09,ye+.11,16)-.0052*hang(182,204+8*sd_,k-.10,ye+.10,14)                      # and down the calf
            f=f-.0060*cross(-6,k-.060,.030*sd_,.0125,40)+.0050*cross(2,k-.086,.034*sd_,.0125,38)-.0040*cross(14,k+.080,-.045,.0135,36)+.0034*cross(10,k+.108,-.045,.0135,34)
            for i,(d,am) in enumerate(((-.034,.0052),(.004,.0060),(.042,.0050),(-.072,.0036),(.080,.0034))): f=f-am*ang(180+(-1)**i*14,46)*np.exp(-((y-k-d-(.022+.006*sd_*(-1)**i)*np.sin(phi+i))/.0120)**2)
            for i,(d,am) in enumerate(((.024,.0055),(.052,.0075),(.086,.0062),(.124,.0040))):                             # the cloth stands on the shoe
                w_=.22+.78*np.cos((phi-i*2.1-.5*sd_)/2)**2; yy_=y-ye-d-.013*np.sin(phi*1.0+i*1.9+.4*sd_)-.006*np.sin(phi*2+i*1.3); f=f+w_*(am*np.exp(-(yy_/.0110)**2)-.75*am*np.exp(-((yy_-.0185)/.0085)**2))*ss(ye+.016,ye+.034,y)
            f=f+.0030*ang(0,9)*ss(-.20,-.34,y)*ss(ye+.10,ye+.22,y)*(.8 if n=='agostinho' else .3)*0
            r=r+m_*f*be
        else:
            m_=sp.get('folds',1.); r=r+m_*be*(.0035*np.sin(3*phi+.6+.5*sd_)*ss(-.26,ye,y)+.0058*hang(-36,28+6*sd_,yc-.03,ye-.05,14)-.0050*hang(-66,-4+6*sd_,yc-.05,ye-.05,14)+.0046*hang(74,62,yc-.03,ye-.05,14)+.0052*hang(146,160+8*sd_,yc-.05,ye-.05,16)-.0046*hang(182,192+8*sd_,yc-.06,ye-.05,14))
        return r
    ph=np.radians(np.r_[np.arange(-172,96,6.),97.5,99.2,100.,100.8,102.5,np.arange(108,181,6.),184.]); ph=np.unique(np.r_[ph,np.radians([-176.])]); ph=np.sort(ph); ph=np.r_[ph[:-1],ph[0]+2*np.pi]
    fine=[ye+.0205,ye+.0225,ye+.0245,ye+.006,ye+.0015,ye] ; step=.0125 if short else .0092; yr=np.arange(top,ye+.03,-step); yr=np.unique(np.round(np.r_[yr,fine,yc],5))[::-1]; Y,F_=np.meshgrid(yr,ph,indexing='ij')
    sm=com&low&(kc==1)&(C[:,1]<.22)&(C[:,1]>-.14); hs=hullmap(spots(P[I[sm|(tail&(kc==1))]]-c0)); hs=np.where(hs>.08,hs,0); hs=np.where(hs>0,hs,rounddil(hs,1)); lim=np.where(hs>0,hs-.007,9.)
    lim[:]=9.
    lim=np.where(lim>5,9.,rounder(lim,1)); has=(lim<5).astype('f4'); num,den=roundblur(np.where(lim<5,lim,0).astype('f4'),1.1),roundblur(has,1.1); limS=np.where(den>.03,num/np.maximum(den,1e-6),9.)+np.where(den>.03,(1-np.clip(den*2,0,1))*.03,0); limS=limS.astype('f4')
    def surf(phi,y,sd,off=0.):
        old_,SIDE[0]=SIDE[0],float(sd)
        try: return surf_(phi,y,sd,off)
        finally: SIDE[0]=old_
    def surf_(phi,y,sd,off=0.):
        cx,cz=ax(y); r=rho(phi,y)+bump(phi,y)*ss(.02,.05,rho(phi,y))+off; r=r-.020*ss(.0,.055,y-.030-hemf(np.arctan2(cx+r*np.sin(phi),cz+r*np.cos(phi)))); X,Z=cx+r*np.sin(phi),cz+r*np.cos(phi); X=np.where(y>yc-.004,np.maximum(X,0),X)
        # nowhere through the shirt
        q=np.hypot(X,Z); L_=np.minimum(hullat(limS,X,y,Z),hullat(limS,-X,y,Z)); k=np.where(q>L_,L_/np.maximum(q,1e-6),1); return np.stack([sd*X*k,y,Z*k],-1)
    def weights(phi,y,x):
        """how much of a point goes with the thigh, and how much with the shin"""
        q=np.degrees((phi+np.pi)%(2*np.pi)-np.pi); f=lambda a,b,e_,c,d:PC([-180,-90,-55,0,90,180],[a,b,e_,c,d,a])(q); hi,lo=f(yc+.050,yc+.0,.055,.075,.065),f(yc-.085,yc-.065,-.060,-.045,-.105); t=ss(0,1,(hi-y)/(hi-lo)); bk=.5-.5*np.cos(np.radians(q)); bk=bk*bk; xx_=x+1.9*np.maximum(0,yc-y); ow=.5+.5*ss(0,.09,xx_); other=t*bk*(1-ow); t=t*((1-bk)*ss(-.005,.075+float(os.environ.get('XW','.10'))*np.maximum(0,np.cos(np.radians(q))),xx_)+bk*ow)      # behind, the middle of the seat goes with both legs alike: with the knees up to the chest it opened in a deep groove
        s=ss(ky+.085,ky-.085,y) if not short else 0*y; return t,s,other
    k0,k1=(11,12) if sg>0 else (14,15); k2,k3=(14,15) if sg>0 else (11,12)
    def put(phi,y,sd,colr,off=0.,f=None,flip=False,edge=None):
        h=2e-3; p=surf(phi,y,sd,off); du=surf(phi+h/.12,y,sd,off)-surf(phi-h/.12,y,sd,off); dv=surf(phi,y-h,sd,off)-surf(phi,y+h,sd,off); nn=np.cross(dv,du)*sd; nn=unv(nn); cx,cz=ax(y); out_=np.stack([sd*np.sin(phi),0*phi,np.cos(phi)],-1); nn=np.where((nn*out_).sum(-1,keepdims=True)<-.2,out_,nn)
        iw=(ss(yc-.012,yc+.03,y)*(sd*nn[...,0]<0))[...,None]; zs=np.where(p[...,2]>0,1.,-1.); nn=unv(nn*(1-iw)+iw*np.stack([0*phi,nn[...,1],zs*np.maximum(np.abs(nn[...,2]),.6)],-1))      # above the crotch the two halves meet in one even front, no valley
        if edge is not None: nn=edge(nn,out_)
        t,s,o_=weights(phi,y,np.abs(p[...,0])); W=np.zeros(phi.shape+(17,)); a,b=(k0,k1) if sd>0 else (k2,k3); W[...,0]=1-t-o_; W[...,a]=t*(1-s); W[...,b]=t*s; W[...,k2 if sd>0 else k0]+=o_; pts=p.reshape(-1,3)+c0; r_,m_=skinw(pts,W.reshape(-1,17),R,T,JP,nn.reshape(-1,3)); arc=np.cumsum(np.r_[0,np.hypot(*np.diff(np.stack([surf(ph,np.full_like(ph,-.3),1)[:,0],surf(ph,np.full_like(ph,-.3),1)[:,2]]),axis=1))]); u=np.interp(phi,ph,arc)
        B.add(r_,m_,colr.reshape(-1,3),W.reshape(-1,17),np.stack([u,-y],-1).reshape(-1,2),f if not flip else f[:,::-1])
    def shade(phi,y):
        q=np.degrees((phi+np.pi)%(2*np.pi)-np.pi); m=np.ones(phi.shape); inn=np.exp(-((q+92)/62)**2); m*=1-.40*inn*ss(yc-.16,yc-.01,y); m*=1-.10*inn; h=2.5e-3; b=lambda p,y_:bump(p,y_)
        lap=(b(phi+.05,y)+b(phi-.05,y)+b(phi,y+.007)+b(phi,y-.007)-4*b(phi,y)); m*=np.clip(1-lap*28,.80,1.07)                    # a fold is darker at its bottom, lighter on its back
        m*=1-.20*np.exp(-((np.abs(q)-180)/40)**2)*np.exp(-((y-yc+.017)/.02)**2)
        if short is not None:
            hm=hemline(phi,y); m*=1-.38*np.exp(-np.clip(hm,0,1)/.016)-.10*np.exp(-np.clip(hm,0,1)/.05)      # the shadow of the shirt
        return m
    def hemline(phi,y):
        """how far below the hem of the shirt"""
        p=surf(phi,y,1); return np.maximum(0,np.interp(np.arctan2(p[...,0],p[...,2]),np.linspace(-np.pi,np.pi,NC+1),HA)-y)
    # the hem of the shirt, all round
    hk=np.array(sp['shirt']['hem'],float); hemf=lambda f_:PC(hk[:,0],hk[:,1])(np.abs(np.degrees((f_+np.pi)%(2*np.pi)-np.pi))); HA=hemf(np.linspace(-np.pi,np.pi,NC+1))
    f=grid(len(yr),len(ph)); wl=(rho(F_,Y,True)&(Y>yc+.004)).ravel(); f=f[~wl[f].all(1)]               # the wall between the halves is not drawn
    under_=lambda p_,k=.004:(p_[...,1]>hemf(np.arctan2(p_[...,0],p_[...,2]))+k)&(np.abs(np.arctan2(p_[...,0],p_[...,2]))<np.radians(118))      # in front the cloth ends just above the hem of the shirt: a knee that comes up pushed it through the shirt
    f=f[~under_(surf(F_,Y,1).reshape(-1,3))[f].all(1)]
    def cloth_(sd):
        SIDE[0]=float(sd)
        m=shade(F_,Y); q=np.degrees(F_); side=np.abs(q-100); m=m*(1-.26*(side<.2)-.05*(np.abs(side-.8)<.2)); m=m*np.where((side>.7)&(side<3),1.02,1); mid=np.exp(-(surf(F_,Y,1)[...,0]/.0022)**2)*(Y>yc-.01); m=m*(1-.42*mid*(np.abs(((q+180)%360)-180)<175)); d=Y-ye; m=m*(1-.28*(np.abs(d-.0225)<.0006))*(1+.03*(d<.019))*(1-.16*(d<.003))
        colr=m[...,None]*base
        SIDE[0]=1.; return colr
    for sd in (1,-1):
        put(F_,Y,sd,cloth_(sd),f=f,flip=(sd<0))
        # the hem turned in: a hand's breadth of the inside, dark
        yi=np.array([ye,ye+.004,ye+.012,ye+.030]); Yi,Fi=np.meshgrid(yi,ph,indexing='ij'); off=np.array([0,-.0035,-.0085,-.021])[:,None]*np.ones_like(Fi); ci=np.array([.62,.40,.26,.16])[:,None,None]*np.ones(Fi.shape+(1,))*base
        put(Fi,Yi,sd,ci,off=off,f=grid(len(yi),len(ph)),flip=(sd>0),edge=lambda a,b:-a*.6+np.array([0,-.8,0]))
    # stitched lines: thin bands laid on the cloth
    def band(pts,sd,w=.0026,tone=.70,off=.0011):
        q=np.array(pts,float); s_=np.r_[0,np.cumsum(np.hypot(np.diff(q[:,0])*.16*np.pi/180,np.diff(q[:,1])))]; k=max(3,int(s_[-1]/.011)+1); t=np.linspace(0,s_[-1],k); a=PC(s_,np.radians(q[:,0]))(t); y=PC(s_,q[:,1])(t); da,dy=np.gradient(a)*.16,np.gradient(y); l=np.hypot(da,dy); na,ny_=-dy/l,da/l
        A=np.stack([a-na*w/2/.16,a+na*w/2/.16]); Yb=np.stack([y-ny_*w/2,y+ny_*w/2]); gb=grid(2,k); gb=gb[~under_(surf(A,Yb,1).reshape(-1,3),.004)[gb].any(1)]
        if not len(gb): return
        SIDE[0]=float(sd); mm=shade(A,Yb)*tone; SIDE[0]=1.; put(A,Yb,sd,mm[...,None]*base,off=off,f=gb,flip=False); f_=B.f[-1]; p_=np.stack([surf(A,Yb,sd)],0)[0].reshape(-1,3); g=f_-f_.min(); nn=np.cross(p_[g[:,1]]-p_[g[:,0]],p_[g[:,2]]-p_[g[:,0]]).sum(0); o_=p_.mean(0)-np.array([sd*hx,p_.mean(0)[1],0])
        if nn@o_<0: B.f[-1]=f_[:,::-1]
    pk=lambda y0:[(38,y0),(47,y0-.045),(60,y0-.085),(72,y0-.115)]
    if n=='matilde':          # the others' shirts hide them, only the ends looked out like two scratches
        for sd in (1,-1): band(pk(.055),sd); band([(a-4,b+.001) for a,b in pk(.055)],sd,w=.0018,tone=.72)
    fx=lambda x,y:np.degrees(np.arctan2(x-hx,.12)); band([(fx(.036,0),.07),(fx(.036,0),.0),(fx(.034,0),-.045),(fx(.024,0),-.078),(fx(.006,0),-.094)],1,w=.002,tone=.64)
    if n=='matilde':
        for sd in (1,-1):
            A_=[(177-4,.040),(143,.037),(145,-.058),(159,-.074),(174,-.062),(173,.040)]
            for a,b in zip(A_[:-1],A_[1:]): band([a,b],sd,w=.0024,tone=.56)
    else:
        for sd in (1,-1): band([(173,.012),(143,.010)],sd,w=.005,tone=.42); band([(175,.018),(141,.016)],sd,w=.002,tone=.8); band([(175,.006),(141,.004)],sd,w=.002,tone=.8)
    nT=B.k
    # ================= the lower part of the shirt, all the way round
    hide=np.zeros(len(I),bool); q=sp['shirt']; yT=q['top']; fd=np.arange(-180,181,4.)
    if n=='ricardo': fd=np.unique(np.r_[fd,(np.array([333,336.,338.5,341,345,356,364,367.5,371,374.5,378,386,404,408,410,412,416])-371)/R0/1000*180/np.pi])
    half=lambda a_:np.sort(np.r_[a_,(a_[1:]+a_[:-1])/2]); fr_=np.radians(half(half(fd)))                  # every fourth direction is used low down, every second near the rim, all of them on the rim
    # the old shirt above the rim, seen from outside: how far out it is, which way it looks, its colour and the bones that hold it, for every half degree and every millimetre
    NF,NU=720,176; Zr=np.zeros((NU,NF),'f4'); Zt=np.full((NU,NF),-1); Zb=np.zeros((NU,NF,3),'f4'); vq=P-c0; tq=np.arctan2(vq[:,0],vq[:,2]); rq_=np.hypot(vq[:,0],vq[:,2])
    for t in np.nonzero(low&(kc==1)&(np.arange(len(I))>=a0)&(C[:,1]<yT+.19)&(C[:,1]>yT-.03))[0]:
        i=I[t]; a_=tq[i]; a_=a_[0]+(a_-a_[0]+np.pi)%(2*np.pi)-np.pi; px=np.stack([(a_+np.pi)*NF/2/np.pi,(vq[i,1]-yT)*1000],1); lo_=np.ceil(px.min(0)).astype(int); hi_=np.floor(px.max(0)).astype(int); lo_[1]=max(lo_[1],0); hi_[1]=min(hi_[1],NU-1)
        if (hi_<lo_).any(): continue
        A_,B_,C_=px; de=(B_[0]-A_[0])*(C_[1]-A_[1])-(B_[1]-A_[1])*(C_[0]-A_[0])
        if abs(de)<1e-9: continue
        gx,gy=np.meshgrid(np.arange(lo_[0],hi_[0]+1),np.arange(lo_[1],hi_[1]+1)); w1=((gx-A_[0])*(C_[1]-A_[1])-(gy-A_[1])*(C_[0]-A_[0]))/de; w2=((B_[0]-A_[0])*(gy-A_[1])-(B_[1]-A_[1])*(gx-A_[0]))/de; w0=1-w1-w2; q3=np.stack([w0,w1,w2],-1); r_=q3@rq_[i]; gm=gx%NF; ok_=(q3>=-1e-5).all(-1)&(r_>Zr[gy,gm]); Zr[gy[ok_],gm[ok_]]=r_[ok_]; Zt[gy[ok_],gm[ok_]]=t; Zb[gy[ok_],gm[ok_]]=q3[ok_]
    roll3=lambda a_:np.concatenate([a_[:,-60:],a_,a_[:,:60]],1); miss=Zt<0; ix=distance_transform_edt(roll3(miss),return_indices=True)[1]; pick=lambda a_:roll3(a_)[ix[0],ix[1]][:,60:-60]; Zr,Zt,Zb=pick(Zr),pick(Zt),pick(Zb); print(n,'rim: directions without cloth',int(miss[0].sum()),'of',NF)
    Vi=I[Zt]; of=lambda a_:np.einsum('ijk,ijkl->ijl',Zb,a_[Vi].astype('f4')); Zn=unv(of(N)); u_=of(uv)*H-.5; Zc=cv2.remap(cv2.GaussianBlur(tex.astype('f4'),(0,0),1.),u_[...,0].astype('f4'),u_[...,1].astype('f4'),cv2.INTER_LINEAR)*np.clip(of(D['COLOR_0'][:,:3].astype('f4'))/255,0,1)
    fw_=np.zeros((len(P),17),'f4'); np.add.at(fw_,(np.arange(len(P))[:,None].repeat(4,1),D['JOINTS_0'].astype(int)),D['W']); Zw=np.einsum('jk,jkl->jl',Zb[0],fw_[Vi[0]]); Zw[:,3:11]=0; Zw/=Zw.sum(1,keepdims=True)      # an arm that goes up does not pull at the hem
    blur_=lambda a_,sy,sx:cv2.GaussianBlur(cv2.copyMakeBorder(roll3(a_).astype('f4'),90,90,0,0,cv2.BORDER_REPLICATE),(0,0),sigmaX=sx,sigmaY=sy)[90:-90,60:-60]; Zs=blur_(Zr,26,15); G=blur_(Zr,1.6,1.6)-Zs; Zc=blur_(Zc,3,2.5); s0=(Zs[8]-Zs[0])/.008
    bs=np.percentile(Zc[:150].reshape(-1,3),60,0)
    bw=np.stack([gaussian_filter1d(np.percentile(Zc[20:170,:,j_],62,0),36,mode='wrap') for j_ in range(3)],1)      # the even colour of the cloth, for every direction (the front is lighter than the back)
    # the new cloth on a close grid: a degree and two millimetres
    ga=np.linspace(-np.pi,np.pi,361); g0_=-.06; gd=np.arange(g0_,yT-hk[:,1].min()+.012,.002); Dh,Ag=np.meshgrid(gd,ga,indexing='ij'); Yg_=yT-Dh; Dg=np.maximum(Dh,0); sf,cf=np.sin(Ag),np.cos(Ag); at_=lambda a_,d_,f_:map_coordinates(roll3(a_),[np.ravel(np.clip(d_,0,.172)*1000),np.ravel((f_+np.pi)*NF/2/np.pi%NF+60)],order=1,mode='nearest').reshape(np.shape(f_))
    a=ss(0,1,Dg/(yT-hk[:,1].min()))**.9; e_=2.4; rq=1/((np.abs(sf)/q['wide'])**e_+(np.abs(cf)/np.where(cf>0,q['front'],q['back']))**e_)**(1/e_); one=np.zeros_like(Ag)
    rr=at_(Zs,one,Ag)*(1-a)+rq*a-np.interp((Ag+np.pi)%(2*np.pi),np.arange(NF)*2*np.pi/NF,gaussian_filter1d(s0,6,mode='wrap'),period=2*np.pi)*Dg*np.exp(-Dg/.03)
    g0=at_(G,one,Ag); fold=(g0-(at_(G,Dg,Ag)-g0)*np.exp(-Dg/.035))*(1-ss(0,.13,Dg))                    # the folds of the old cloth run on over the rim, bent the same way, and die out
    dn_=ss(.04,.18,Dg); wob=(.0040*np.sin(Ag*5+.8+4*Yg_)+.0026*np.sin(Ag*9+2.2-5*Yg_))*dn_+sum(a_*np.exp(-(((np.degrees(Ag)-c_-k_*Dg*100+180)%360-180)/w_)**2) for c_,w_,a_,k_ in ((-38,6,-.0045,.35),(-27,7,.0030,.35),(44,6,-.0040,-.3),(33,7,.0028,-.3),(82,7,-.0045,.2),(-86,7,-.0045,-.2),(138,7,-.0050,-.4),(-141,7,-.0050,.4),(168,6,-.0035,.2),(-120,8,.003,.3),(118,8,.003,-.3)))*dn_
    rr=rr+fold+wob; gt=np.concatenate([surf(F_,Y,s_).reshape(-1,3)[f] for s_ in(1,-1)]); hu=roundblur(rounddil(hullmap(spots(gt,8)),1),.8); need=hullat(hu,sf,Yg_,cf)+.007; need=np.where((Yg_<.13)&(Dg>.02),need,0); w3=lambda a_:np.concatenate([a_[:,-13:-1],a_,a_[:,1:13]],1)
    q_=np.maximum(rr,need); q_=np.maximum(gaussian_filter(w3(q_),(3.,2.4),mode='nearest')[:,12:-12],need-.002); k_=ss(.012,.05,Dg); rr=rr*(1-k_)+q_*k_; rr=np.where(Dh<0,at_(blur_(Zr,1.6,1.6),-Dh,Ag),rr); rr[:,-1]=rr[:,0]
    ps=np.stack([rr*sf,Yg_,rr*cf],-1); pu=w3(ps); du=(pu[:,2:]-pu[:,:-2])[:,11:-11]; dv=np.gradient(ps,axis=0); gn=unv(np.cross(dv,du)); ot=np.stack([sf,0*Ag,cf],-1); gn=np.where((gn*ot).sum(-1,keepdims=True)<0,-gn,gn); gn=unv(gaussian_filter(w3(gn),(1.6,1.6,0),mode='nearest')[:,12:-12])
    lp=np.zeros_like(rr); lp[:,4:-4]=wob[:,8:]+wob[:,:-8]-2*wob[:,4:-4]
    # the rows that are drawn
    hx_=hemf(fr_); Lm=(yT-hx_-.022).mean(); da=np.r_[-.004,0,.003,.007,.012,.018,.025,.033,.042,.052,.063,.075]; da=np.r_[da,np.linspace(.075,Lm,max(3,int((Lm-.075)/.0115)+1))[1:]]; Yq=np.stack([yT+(hx_+.022-yT)*(d_/Lm) if d_>0 else np.full(len(fr_),yT-d_) for d_ in da]+[hx_+d_ for d_ in (.0195,.0175,.0155,.010,.005,.0012,0.)]); fi=np.tile(fr_,(len(Yq),1)); Xq=fi*R0*1000+371; sf,cf=np.sin(fi),np.cos(fi); Dq=yT-Yq; dp=np.maximum(Dq,0)
    gat=lambda a_:map_coordinates(a_,[np.ravel((Dq-g0_)/.002),np.ravel((fi+np.pi)*180/np.pi)],order=1,mode='nearest').reshape(fi.shape); up=np.maximum(-Dq,0); r0_=at_(Zr,up,fi); k_=ss(0,.007,dp); rr=gat(rr)*k_+r0_*(1-k_)-.003*(Dq<0); ps=np.stack([rr*sf,Yq,rr*cf],-1); nn=unv(np.stack([gat(gn[...,j_]) for j_ in range(3)],-1)); ot=np.stack([sf,0*fi,cf],-1)
    fl=ps.reshape(-1,3)+c0; fx=(fi+np.pi)*NF/2/np.pi; per_=lambda a_:np.interp(fx.ravel()%NF,np.arange(NF),a_,period=NF); wk=np.stack([per_(Zw[:,j_]) for j_ in range(17)],1); wk2=np.stack([per_(gaussian_filter1d(Zw[:,j_],8,mode='wrap')) for j_ in range(17)],1); k_=ss(0,.012,dp).reshape(-1,1); wk=wk*(1-k_)+wk2*k_
    er=(1-ss(.004,.052,dp)).reshape(-1,1); ya=Yq.reshape(-1); down=ss(yT,min(-.02,hk[:,1].max()-.03),ya); wi=np.zeros((len(fl),17)); spi=(wk[:,1]+wk[:,2])*(1-down); lr=ss(-.03,.03,sg*ps[...,0].reshape(-1)); xa=np.abs(ps[...,0]).reshape(-1); cx_,cz_=ax(ya); th_=float(os.environ.get('TH','1'))*weights(np.arctan2(xa-cx_,ps[...,2].reshape(-1)-cz_),ya,xa)[0]*ss(.16,.07,ya); wi[:,1]=spi; wi[:,0]=(1-spi)*(1-th_); wi[:,11]=(1-spi)*th_*lr; wi[:,14]=(1-spi)*th_*(1-lr); W=wk*er+wi*(1-er); W[W<.02*(1-er)]=0; W/=W.sum(1,keepdims=True); nn=nn.reshape(-1,3)
    rimc=np.stack([at_(Zc[...,j_],np.abs(Dq),fi) for j_ in range(3)],-1); far=1-ss(.0,.125,dp); d=Yq-hx_; m=np.clip(1-gat(lp)*40,.90,1.04); m*=1-.20*(np.abs(d-.0175)<.0008)+.03*(np.abs(d-.010)<.004)-.14*(d<.002)
    if n=='ricardo': m*=1-ss(0,.03,dp)*(.42*np.exp(-((Xq-338.5)/1.6)**2)+.10*np.exp(-((Xq-333)/4)**2)*(Yq>-.05)+.10*np.exp(-((Xq-410)/1.6)**2))
    bt=np.stack([per_(bw[:,j_]) for j_ in range(3)],1).reshape(fi.shape+(3,)); colr=(rimc*far[...,None]+bt*(1-far[...,None]))*m[...,None]; rs,ns=skinw(fl,W,R,T,JP,nn); K=len(fr_); st=[1,1]+[2]*8+[4]*(len(Yq)-10); fs=[]
    for i in range(len(Yq)-1):
        s1,s2=st[i],st[i+1]; a_=np.arange(0,K-1,s2); t_,b_=i*K,(i+1)*K
        if s1==s2: fs+=[np.stack([t_+a_,b_+a_,t_+a_+s1],1),np.stack([t_+a_+s1,b_+a_,b_+a_+s1],1)]
        else: fs+=[np.stack([t_+a_,b_+a_,t_+a_+s1],1),np.stack([t_+a_+s1,b_+a_,b_+a_+s2],1),np.stack([t_+a_+s1,b_+a_+s2,t_+a_+s2],1)]
    fs=np.concatenate(fs); g=fl[fs]; fn=np.cross(g[:,1]-g[:,0],g[:,2]-g[:,0]); flip_=(fn*nn[fs[:,0]]).sum()<0; fs=fs[:,::-1] if flip_ else fs; us,iv=np.unique(fs,return_inverse=True); B.add(rs[us],ns[us],colr.reshape(-1,3)[us],W[us],np.stack([Xq*.001,-Yq],-1).reshape(-1,2)[us],iv.reshape(-1,3))
    f4,w4_=fl.reshape(len(Yq),K,3)[:,::4],W.reshape(len(Yq),K,17)[:,::4]; k=f4.shape[1]; rad=ot[-1][::4]; fl2=np.vstack([f4[-1],f4[-3]-rad*.0035,f4[-7]-rad*.0045]); W2=np.concatenate([w4_[-1],w4_[-3],w4_[-7]]); n2=-np.tile(rad,(3,1))+np.array([0,-.5,0]); r2,m2=skinw(fl2,W2,R,T,JP,unv(n2)); c2=np.concatenate([np.full((k,3),v)*bs for v in (.7,.5,.34)]); gi=grid(3,k); B.add(r2,m2,c2,W2,np.stack([np.tile(Xq[0][::4]*.001,3),np.repeat([0,.005,.03],k)],-1),gi if flip_ else gi[:,::-1])
    if n=='ricardo':
        for yb in (.112,.022):       # buttons
            t_=np.linspace(0,2*np.pi,15)[:-1]; xb=371+4+np.r_[0,np.cos(t_)*4.2,np.cos(t_)*5.6]; ybb=yb+np.r_[0,np.sin(t_)*4.2,np.sin(t_)*5.6]*.001; it=cKDTree(np.stack([Xq.ravel(),Yq.ravel()*1000],1)); dd,ii=it.query(np.stack([xb,ybb*1000],1),k=3); gw=1/(dd+.3); gw/=gw.sum(1,keepdims=True); p_=np.einsum('nk,nkj->nj',gw,fl[ii]); n_=unv(np.einsum('nk,nkj->nj',gw,nn[ii])); W3=np.einsum('nk,nkj->nj',gw,W[ii]); p_=p_+n_*np.r_[.0032,np.full(14,.0034),np.full(14,.0012)][:,None]; r3,m3=skinw(p_,W3,R,T,JP,n_); c3=np.r_[.93,np.full(14,1.),np.full(14,.66)][:,None]*np.minimum(bw[NF//2]*1.0,255); f3=[(0,1+i,1+(i+1)%14) for i in range(14)]+[t for i in range(14) for t in ((1+i,15+i,1+(i+1)%14),(1+(i+1)%14,15+i,15+(i+1)%14))]; f3=np.array(f3); g=p_[f3]; fn=np.cross(g[:,1]-g[:,0],g[:,2]-g[:,0]); f3=f3 if (fn*n_[f3[:,0]]).sum()>0 else f3[:,::-1]; B.add(r3,m3,c3,W3,np.stack([xb*.001,-ybb],-1),f3)
    vy=P[I][...,1]-c0[1]; alive=np.arange(len(I))>=a0; under=low&alive&(kc==1)&(vy.max(1)<=yT); cross=np.nonzero(low&alive&(kc==1)&~under&(vy.min(1)<yT+.042))[0]; hide|=com&under; hide[cross[com[cross]]]=True
    # cloth that begins above the rim and ends below it is cut off on the rim itself, where the new piece begins; just above it the old cloth gets a copy that catches the light like the new one
    yc_=yT; Yv=P[:,1]-c0[1]; E_={}; cE=[]; cF=[]
    def mid_(i,j):
        k_=(min(i,j),max(i,j))
        if k_ not in E_: E_[k_]=len(cE); cE.append((k_[0],k_[1],(yc_-Yv[k_[0]])/(Yv[k_[1]]-Yv[k_[0]])))
        return ('e',E_[k_])
    def own_(i):
        if (i,i) not in E_: E_[(i,i)]=len(cE); cE.append((i,i,0.))
        return ('e',E_[(i,i)])
    for t in I[cross]:
        pg=[]
        for a_ in range(3):
            i,j=int(t[a_]),int(t[(a_+1)%3])
            if Yv[i]>=yc_: pg.append(own_(i))
            if (Yv[i]>=yc_)!=(Yv[j]>=yc_): pg.append(mid_(i,j))
        cF+=[(pg[0],pg[a_],pg[a_+1]) for a_ in range(1,len(pg)-1)]
    cut=None
    if cF:
        cE=np.array(cE,float).reshape(-1,3); i_,j_,f_=cE[:,0].astype(int),cE[:,1].astype(int),cE[:,2:3]; fw=lambda v:(lambda W_:(np.add.at(W_,(np.arange(len(v))[:,None].repeat(4,1),D['JOINTS_0'][v].astype(int)),D['W'][v]),W_)[1])(np.zeros((len(v),17))); W=fw(i_)*(1-f_)+fw(j_)*f_; hi_=ss(0,.040,Yv[i_]*(1-f_[:,0])+Yv[j_]*f_[:,0]-yT)[:,None]; W[:,3:11]*=hi_; W/=W.sum(1,keepdims=True); o2=np.argsort(-W,1)[:,:4]; w2=np.take_along_axis(W,o2,1); w2/=w2.sum(1,keepdims=True); W=np.zeros_like(W); np.put_along_axis(W,o2,w2,1); mix=lambda A:A[i_].astype(float)*(1-f_)+A[j_].astype(float)*f_
        pw=mix(P); nw=unv(mix(N)); q3=pw-c0; a3=np.arctan2(q3[:,0],q3[:,2]); d3=yT-q3[:,1]; g3=np.stack([map_coordinates(gn[...,j_],[(d3-g0_)/.002,(a3+np.pi)*180/np.pi],order=1,mode='nearest') for j_ in range(3)],1); w3_=((1-ss(0,.040,q3[:,1]-yT))*(1-ss(.003,.007,np.abs(np.hypot(q3[:,0],q3[:,2])-at_(Zr,np.maximum(-d3,0),a3)))))[:,None]; nw=unv(nw*(1-w3_)+g3*w3_)
        rs_,ns_=skinw(pw,W,R,T,JP,nw); cut=dict({k_:mix(D[k_]) for k_ in D},POSITION=rs_,NORMAL=ns_,JOINTS_0=o2,WEIGHTS_0=w2,W=w2); [cut.__setitem__(k_,cut[k_]*hi_) for k_ in ('_UP','_UN') if k_ in cut]; cut['F']=np.array([[(-1-q_[1]) if q_[0]=='e' else q_[1] for q_ in t] for t in cF])
    print(n,'shirt hidden',int(hide.sum()),'cut',len(cross))
    # ================= what is not seen when they stand
    lim_=ye+(.05 if short else .03); gt=np.concatenate([surf(F_,Y,s_).reshape(-1,3)[f] for s_ in(1,-1)]); hu=rounddil(hullmap(spots(gt,8)),1); hr=hullat(hu,C[:,0],C[:,1],C[:,2]); rc_=np.hypot(C[:,0],C[:,2])
    hide|=com&low&(kc==2)&(C[:,1]<.2)&((C[:,1]>ye+.01)|(kr==2)); hide|=com&low&(kc==3)&(C[:,1]>lim_)&(C[:,1]<.13); hide|=com&low&(kc==1)&(C[:,1]<.10)&(C[:,1]>-.34)
    # of the old standing-only parts, the shirt stays
    keepT=(tail&(kc==3)&(C[:,1]<lim_)); q_=tail&(kc==1)&(C[:,1]>yT-.03)&~under; q_[cross]=False; keepT|=q_
    # ================= legs under shorts: from inside the hem to the top of the kneecap in front, to the thick of the calf behind. (Sitting, that part was never seen, and was made of threads.)
    nS=B.k
    if short:
        kn=ky; q=P-c0; legk=com|(tail&(kc==3))
        for sd in (1,-1):
            kt=sp['cap']; low_=lambda f_:kn+kt-(.205+kt)*ss(.55,1.9,np.abs((f_+np.pi)%(2*np.pi)-np.pi)); y0=lambda a_:ax(a_)
            mine=legk&low&(kc!=1)&((dom.max(1)>=14) if (sd>0)!=(sg>0) else (dom.max(1)<14)&(dom.max(1)>=11))&(C[:,1]<kn+.10)&(C[:,1]>kn-.34); vt=P[I[mine]]-c0; pt=spots(vt,24); wh=np.repeat(np.nonzero(mine)[0][None],24,0).ravel(); cx_,cz_=ax(pt[:,1]); dx,dz=sd*pt[:,0]-cx_,pt[:,2]-cz_; fp,rp=np.arctan2(dx,dz),np.hypot(dx,dz)
            # how far out the old leg is just under the rim, and how it goes on from there
            fb=np.radians(np.arange(-180,180,6.)); hv=np.zeros((len(fb),3)); cc_=np.zeros((len(fb),3)); cs=cl0[wh]
            for i_,f0 in enumerate(fb):
                a_=np.abs((fp-f0+np.pi)%(2*np.pi)-np.pi)<np.radians(5)
                for k_,(d0,d1) in enumerate(((-.016,.002),(-.034,-.018),(-.052,-.036))):
                    b_=a_&(pt[:,1]-low_(f0)>d0)&(pt[:,1]-low_(f0)<d1); hv[i_,k_]=np.percentile(rp[b_],90) if b_.sum()>4 else np.nan
                b_=a_&(pt[:,1]-low_(f0)>-.03)&(pt[:,1]-low_(f0)<.0); b_&=rp>np.nan_to_num(hv[i_,0],nan=.05)-.012; cc_[i_]=np.median(cs[b_],0) if b_.sum()>4 else np.nan
            bad=np.isnan(hv).any(1)|np.isnan(cc_).any(1); print(n,'leg',sd,'directions without skin',int(bad.sum()),'radius',np.nanmin(hv[:,0]).round(3),np.nanmax(hv[:,0]).round(3)); ok_=np.nonzero(~bad)[0]
            fill_=lambda a_:np.interp(np.arange(len(fb)),np.r_[ok_-len(fb),ok_,ok_+len(fb)],np.tile(a_[ok_],3)); hv=np.stack([gaussian_filter1d(fill_(hv[:,k_]),1.,mode='wrap') for k_ in range(3)],1); cc_=np.stack([gaussian_filter1d(fill_(cc_[:,k_]),1.2,mode='wrap') for k_ in range(3)],1)
            per=lambda a_:(lambda f_:np.interp((f_+np.pi)%(2*np.pi)-np.pi,np.r_[fb,np.pi],np.r_[a_,a_[0]])); R0_,sl=per(hv[:,0]),per((hv[:,0]-hv[:,2])/.036); C0=[per(cc_[:,k_]) for k_ in range(3)]
            fr,bk,inn_,ou=[hv[np.abs(fb-np.radians(a_)).argmin(),0] for a_ in (0,-180,-90,90)]
            K_=np.array([(ye+.075,.100,.108,.102,.108),(ye,.094,.102,.097,.103),(kn+.02,.080,.089,max(fr,.074)+.010,.088),(kn-.05,.074,.083,max(fr,.070)+.003,.080),(kn-.12,.074,.083,fr,.087),(kn-.205,inn_,ou,fr,bk)])[::-1]; kf=[PC(K_[:,0],K_[:,k_]) for k_ in (1,2,3,4)]
            def rad_(f_,y_):
                wi,wo,df,db=[g_(np.clip(y_,kn-.205,ye+.075)) for g_ in kf]; s_,c_=np.sin(f_),np.cos(f_); e_=2.25; r_=1/((np.abs(s_)/np.where(s_>0,wo,wi))**e_+(np.abs(c_)/np.where(c_>0,df,db))**e_)**(1/e_); g=lambda y1,w:np.exp(-((y_-y1)/w)**2); an_=lambda p0,w:np.exp(-(((f_-np.radians(p0)+np.pi)%(2*np.pi)-np.pi)/np.radians(w))**2)
                r_=r_+.0035*an_(150,16)*g(kn-.04,.05)+.0035*an_(-150,16)*g(kn-.04,.05)-.004*an_(180,22)*g(kn-.045,.03)+.003*an_(30,20)*g(kn+.03,.04)+.003*an_(-30,20)*g(kn+.02,.04)       # the two cords behind the knee, the hollow between them, the muscle above the kneecap
                yh_=np.maximum(y_,ye+.001); SIDE[0]=float(sd); dent=np.minimum(bump(f_,yh_),0); SIDE[0]=1.; r_=np.minimum(r_,rho(f_,yh_)+dent-.013-9*(y_<ye-.004)*-1); d_=y_-low_(f_); e=1-ss(0,.06,d_); return r_*(1-e)+(R0_(f_)+.0014+np.clip(sl(f_),-.5,.5)*np.clip(d_,-.02,.02))*e
            fg=np.radians(np.r_[np.arange(-180,181,8.)]); tt=np.linspace(0,1,27); Fg=np.tile(fg,(len(tt),1)); Yg=low_(Fg)-.018+(ye+.093-low_(Fg))*(tt[:,None]**1.15); rg=rad_(Fg,Yg); rg[0]-=.0030; cx_,cz_=ax(Yg); pg=np.stack([sd*(cx_+rg*np.sin(Fg)),Yg,cz_+rg*np.cos(Fg)],-1)
            pu=np.concatenate([pg[:,-2:-1],pg,pg[:,1:2]],1); du=pu[:,2:]-pu[:,:-2]; dv=np.gradient(pg,axis=0); nn=unv(np.cross(dv,du)); ot=np.stack([sd*np.sin(Fg),0*Fg,np.cos(Fg)],-1); nn=np.where((nn*ot).sum(-1,keepdims=True)<0,-nn,nn)
            vis=np.unique(I[mine]); vis=vis[(P[vis,1]-c0[1])<kn+.03]; fl=pg.reshape(-1,3)+c0; dd,ii=cKDTree(P[vis]).query(fl,k=8); gw=1/(dd+.004)**2; gw/=gw.sum(1,keepdims=True); full=np.zeros((len(vis),17)); np.add.at(full,(np.arange(len(vis))[:,None].repeat(4,1),D['JOINTS_0'][vis].astype(int)),D['W'][vis]); wk=np.einsum('nk,nkj->nj',gw,full[ii]); nk=unv(np.einsum('nk,nkj->nj',gw,N[vis][ii]))
            er=(1-ss(0,.035,Yg-low_(Fg))).reshape(-1,1); t_=ss(kn+.075,kn-.085,Yg).reshape(-1); wi=np.zeros((len(fl),17)); a_,b_=(k0,k1) if sd>0 else (k2,k3); wi[:,a_]=1-t_; wi[:,b_]=t_; W=wk*er+wi*(1-er); W[W<.02]=0; W/=W.sum(1,keepdims=True); nn=unv(nn.reshape(-1,3)*(1-er)+nk*er)
            rim_=np.stack([g_(Fg) for g_ in C0],-1); wd=np.median(cc_,0); far=1-ss(.0,.12,Yg-low_(Fg)); an_=lambda p0,w:np.exp(-(((Fg-np.radians(p0)+np.pi)%(2*np.pi)-np.pi)/np.radians(w))**2); m=1-.13*an_(180,26)*np.exp(-((Yg-kn+.045)/.02)**2)-.10*an_(-90,55)-.30*ss(ye-.045,ye+.004,Yg); m=m*(1-far*.9)+far*.9*1; colr=(rim_*far[...,None]+wd*(1-far[...,None]))*m[...,None]
            rs,ns=skinw(fl,W,R,T,JP,nn); fs=grid(len(tt),len(fg)); g=fl[fs]; fn=np.cross(g[:,1]-g[:,0],g[:,2]-g[:,0]); fs=fs if (fn*nn[fs[:,0]]).sum()>0 else fs[:,::-1]; B.add(rs,ns,colr.reshape(-1,3),W,np.stack([Fg*.09,-Yg],-1).reshape(-1,2),fs)
            cx_,cz_=ax(C[:,1]); fc=np.arctan2(sd*C[:,0]-cx_,C[:,2]-cz_); vv=(P[I]-c0); cx3,cz3=ax(vv[...,1]); f3=np.arctan2(sd*vv[...,0]-cx3,vv[...,2]-cz3); ab=(vv[...,1]-low_(f3)); gone=mine&((ab.min(1)>.002)|((ab.max(1)>.014)&(C[:,1]-low_(fc)>.0))|((np.ptp(vv[...,1],axis=1)>.07)&(ab.max(1)>.03))); far2=legk&low&(kc!=1)&(sd*C[:,0]>0)&(C[:,1]>=kn+.10)&(C[:,1]<ye+.06); hide|=com&(gone|far2); keepT&=~(gone|far2)
    # ================= put together
    p=np.vstack(B.p); nn=np.vstack(B.n); cl=np.vstack(B.c); W=np.vstack(B.w); u=np.vstack(B.uv); F=np.vstack(B.f); PS=56 if n!='ricardo' else 34; out=np.zeros((len(p),2)); colo=np.zeros((len(p),3))
    num=np.arange(len(p))
    for cls,sel in ((2,num<nT),(1,(num>=nT)&(num<nS)),(3,num>=nS)):
        if not sel.any(): continue
        x,y,sd_,mn,bad=patch(tex,rm if cls!=3 else skinmap(tex,rm,sp),used,cls,PS,.03 if cls==1 else .02); pc=np.percentile(tex[y:y+PS,x:x+PS].reshape(-1,3),50,0).astype(float); print(n,'patch',cls,PS,x,y,'uneven %.1f of %.0f'%(sd_,mn),'bad',bad,pc); L=PS-8; mm=1.35e-3; out[sel]=(np.stack([x+4+tri(u[sel,0]/mm,L),y+4+tri(u[sel,1]/mm,L)],1))/H; r_=cl[sel]/pc; print(n,'brighter than the patch: %.2f'%(r_>1.02).mean(),'most %.2f'%r_.max()); colo[sel]=np.clip(r_,0,1)*255
    oo=np.argsort(-W,1)[:,:4]; w4=np.take_along_axis(W,oo,1); w4/=w4.sum(1,keepdims=True); add=dict(POSITION=p,NORMAL=nn,TEXCOORD_0=out,JOINTS_0=oo,WEIGHTS_0=w4,W=w4,COLOR_0=np.concatenate([colo,np.full((len(p),D['COLOR_0'].shape[1]-3),255.)],1)); nv=len(P)
    if cut is not None: F=np.vstack([F,np.where(cut['F']<0,len(p)-1-cut['F'],cut['F']-nv)]); add={k:np.concatenate([add[k] if k in add else np.zeros((len(p),D[k].shape[1])),cut[k].astype(float)]) for k in D}; p=np.vstack([p,cut['POSITION']])
    D2={k:np.concatenate([D[k].astype(float),add[k] if k in add else np.zeros((len(p),D[k].shape[1]))]) for k in D}; D2['JOINTS_0']=D2['JOINTS_0'].astype(int); D2['COLOR_0']=np.clip(np.round(D2['COLOR_0']),0,255).astype(np.uint8)
    head=np.concatenate([I[:a0],I[com&hide]]); body=I[com&~hide]; tl=np.concatenate([I[keepT],F+nv]); I2=np.concatenate([head,body,tl]).astype(np.int64); os.makedirs(dst,exist_ok=True); rebin(f'{src}/r_{n}.bin',f'{dst}/r_{n}.bin',I2,D2); print('Limbs.breadth',n,len(head),len(tl),'of',len(I2),'corners',len(p),'file',os.path.getsize(f'{src}/r_{n}.bin'),'->',os.path.getsize(f'{dst}/r_{n}.bin')); open(f'{dst}/ab_{n}.txt','w').write(f'{len(head)} {len(tl)}')
if __name__=='__main__':
    for n in sys.argv[3:] or list(SPEC): main(n,sys.argv[1],sys.argv[2])
