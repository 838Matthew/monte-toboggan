# New clothes for the riders (v77)
All tools run in one folder (/tmp/kn here) with the game's rider files in `src0` and the masks `g13/rm_NAME.webp` (0 skin, 1 shirt, 2 trousers, 3 shoes, 4 hair).

1. `thorn.py src0 src1` two stray corners (Ricardo's side, Agostinho's armpit)
2. `seatlight.py src1 src2` black shadow painted on the seat goes, new directions for the light
3. `sew.sh u6` (tailor.py) trousers, shorts and shirt hems for standing, sewn from the sitting ones
4. `hemcut.py u6 u7` Tomás: one smooth hem on the back of the thighs
5. `cuffskin.py u7 u8` skin below the short sleeves in one even colour
6. `lap.py u8 u9` cloth between the thighs takes the light as one piece (Ricardo, Agostinho)
   then `calf.py` (Tomás' grey calf takes the colour of the leg; loose crumbs that float beside a rider are only drawn sitting) and `ankle.py` (Matilde, Agostinho: a clean leg or sock from the shoe into the trousers); `tailorall.sh` runs 3 to 6 and these two
7. `armhole.py src2 s3 104` Sofia: smooth edge under the arms
8. `in.sh u9` puts the four files in the game and writes `lm.breadth` in riders.js; Sofia's file is copied by hand

- A corner colour multiplies the picture straight, without gamma: corner colour = wanted colour / picture colour.
- Dark slashes can come from the directions of the corners, not from the picture: draw once with all directions alike (lapview.py) before painting over anything.
- No file may reach 65,536 corners (Tomás: 65,236).
- limbs.js shows the standing clothes when both thighs hang down (sum below -0.55 after a fall).
- `hips_view.py`, `seeall.sh`: what the game draws of a standing rider, with bones taken from the running game (dumpn.sh); compare two folders side by side in seconds.
- Crotch 36 mm higher than first cut (`higher` in tailor.py): with a knee up the seat hung down like a sack.
- In front the trousers end just above the hem of the shirt, and shirt and trousers go with the thigh by the same rule (`weights`): otherwise a raised knee pushes the trousers through the shirt.
- Folds (v78): `bump` in tailor.py, `hang` = a fold that hangs along the leg, `cross` = across it; `folds` in SPEC makes them deeper (shorts 1.6, Matilde .62). The leg inside the shorts keeps 13 mm away from the deepest fold.
- `legs_view.py` shows the whole legs of several folders in rows, `stray.py` lists loose pieces.
