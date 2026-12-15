# the bright dots a player would see in a screenshot: small local maxima above the hazy background (excluding the dock)
import sys,numpy as np
from PIL import Image
im=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float);L=im.max(axis=2)
H,W=L.shape;n=int(sys.argv[2]) if len(sys.argv)>2 else 40
from scipy.ndimage import maximum_filter,uniform_filter
bg=uniform_filter(L,31);pk=(L==maximum_filter(L,9))&(L-bg>45)&(L>120)
ys,xs=np.nonzero(pk);m=(ys<720)&(ys>8)&(xs>8)&(xs<W-8);ys,xs=ys[m],xs[m]
o=np.argsort(-(L[ys,xs]-bg[ys,xs]));pts=[];
for i in o:
  if all(abs(xs[i]-a)+abs(ys[i]-b)>30 for a,b in pts):pts.append((int(xs[i]),int(ys[i])))
  if len(pts)>=n:break
print(' '.join(f'{a},{b}' for a,b in pts))
