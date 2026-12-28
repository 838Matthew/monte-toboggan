import cv2,glob,numpy as np,sys
src=open('/tmp/w63/tests/shop/cards.py').read(); ns={}; exec("import cv2,numpy as np\n"+src[src.index('def grade'):src.index('D = sys.argv')],ns); g=ns['grade']
D,O,S=sys.argv[1],sys.argv[2],int(sys.argv[4]); R=[]
for n in sys.argv[3].split(','):
    F=sorted(glob.glob(f'{D}/{n}_*.png')); I=[cv2.resize(g(cv2.imread(f)),(S,S)) for f in F][:11]; I+=[np.zeros((S,S,3),np.uint8)]*(11-len(I)); R.append(np.hstack(I))
cv2.imwrite(O,np.vstack(R))
