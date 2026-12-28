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

# Riders up close (v79)
In this order, each tool reads one rider file and writes the next one:
1. `shin.py` Tomás' leg hair fainter. `level.py IN OUT NAME [classes] [mu] [mask]` pieces of the picture agree in colour where they meet (Amélia classes 1,2 mu 2e-4; Sofia 0,1,2 mu 1e-3). Not for shirts: it turned half of Ricardo's shirt white.
2. `edges.py IN OUT NAME` finds the border between cloth and skin on the body, smooths it in space and repaints a narrow band; gives shared triangles a piece of their own and writes the new mask. `neck=.36` for the four with collars, `shorts=25502 band=.022 win=.012` for the hem of Tomás' shorts. Ricardo's neckline got worse: leave it.
3. `lump.py IN OUT 25502` the turned up hem at the back of Tomás' knees gets plain cloth.
4. `halo.py IN OUT NAME TAIL reach r low high` takes out the light line between hair and skin: Matilde, Ricardo, Tomás twice (20 4.6 2 9, then 26 5.5 2 8), Agostinho once 6 4.6 3 12 and twice at the nape with ZONE='(y<.71)&(z<-.17)', Amélia once 9 4.6 3 11, Sofia not at all. In grey hair a wide reach leaves dark dots.
5. `strand.py IN OUT 39629 .716` Matilde's grey threads below the ears are folded away.
6. `skirtring.py IN OUT SITTING STANDING sofia|amelia` one whole skirt, drawn only when she stands (`stand.py` draws her standing). It prints the two new numbers for `lm.breadth` in riders.js: Sofia 13728, 17920; Amélia 16753, 12672.
7. `arms.py IN OUT NAME .9` undersides of the arms, wrists and palms of all six as light as the rest of the skin. They were modelled with their hands on their knees, so the picture held the shade of that pose. Look with `palms.py OUT "dir:name ..."`.
8. `armhole2.py IN OUT MASK` Sofia only, last of all: the body is cut along one smooth line round each arm, one side all dress, the other all skin, with a narrow white binding on the cut. Look with `shoulder.py OUT dir:sofia L` and `R` (three poses, four sides). New triangles go before the standing part, so the numbers stay.
9. `cuffin.py IN OUT TAIL MASK` (Ricardo) shreds of the old sleeve inside the cuff folded away. `cuffband.py IN OUT TAIL MASK` (the four with short sleeves, after arms.py) the skin below the cuff takes the tone of the arm; it ended in a lighter band with teeth.
- TAIL = the number of triangles at the end that are the standing clothes (riders.js).
- A picture inside the file is written back with `shin.repaint`; the third number of the header is the length of the BODY, not of the picture.
- Look at the result with `tests/shop/hats.js` (four sides) and in the wardrobe, and take the wardrobe cards again (`tests/shop/cards.js`, `cards.py`).
