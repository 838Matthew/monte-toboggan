# suns.sh DIR names pose "views" S "dy,rad" : colour above, form below
cd /tmp/kn; python3 sun.py $1 /tmp/cs/y1.jpg $2 "$4" $3 $5 "$6" & python3 sun.py $1 /tmp/cs/y2.jpg $2 "$4" $3 $5 "$6" plain & wait
python3 -I -c "
from PIL import Image
a=[Image.open(f'/tmp/cs/y{i}.jpg') for i in (1,2)]; w,h=a[0].size; o=Image.new('RGB',(w,2*h)); o.paste(a[0],(0,0)); o.paste(a[1],(0,h)); o.save('/tmp/cs/z3.jpg',quality=92)"
