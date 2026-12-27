#!/bin/bash
# the ten falls: once on their own, once next to how they were (v74)
cd /tmp/act; N=(x perfect waltz banana house bay palm cliff shift gone golo); A=(); B=()
for i in 1 2 3 4 5 6 7 8 9 10; do d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 tp74/t$i.mp4); A+=("$i F$i snd/${N[$i]}.webm auto"); B+=("$i F$i snd/${N[$i]}.webm auto /tmp/act/tp74/t$i.mp4 0.4 $(python3 -c "print($d-0.25)")"); done
python3 ten3.py -ba /tmp/act/ba.mp4 "${B[@]}" > ba.log 2>&1 & python3 ten3a.py /tmp/act/ten.mp4 "${A[@]}" > ten.log 2>&1 & wait; echo done > two3.done
