# Kyuubu's words, in English and French

Made from `src/words.ts`, `src/strings.ts` and `src/tags.ts` by `pnpm docs:make`. A test compares this list with its sources.

**The French has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{n}` and the other braces are filled in when shown.

| Name | English | French |
| --- | --- | --- |
| `cubeLabel` | A {n}×{n} cube | Un cube {n}×{n} |
| `solved` | Solved | Résolu |
| `notSolved` | Not solved | Non résolu |
| `stageHold` | Hold it | Tenir le cube |
| `stageWhiteCross` | White cross | Croix blanche |
| `stageWhiteCorners` | White corners | Coins blancs |
| `stageWhiteLayer` | White layer | Couche blanche |
| `stageMiddleLayer` | Middle layer | Couche du milieu |
| `stageYellowCross` | Yellow cross | Croix jaune |
| `stageYellowFace` | Yellow face | Face jaune |
| `stageYellowCorners` | Yellow corners | Coins jaunes |
| `stageYellowEdges` | Yellow edges | Arêtes jaunes |
| `saysHold` | Turn the whole cube so that white is on the bottom. | Tournez tout le cube pour mettre le blanc en bas. |
| `saysWhiteCross` | Put a white edge in its place on the bottom, with its other colour matching the side. | Placez une arête blanche à sa place en bas, son autre couleur correspondant à celle du côté. |
| `saysWhiteCorners` | Put a white corner in its place on the bottom, between the edges of the cross. | Placez un coin blanc à sa place en bas, entre les arêtes de la croix. |
| `saysWhiteLayer` | Put a white corner in its place on the bottom. | Placez un coin blanc à sa place en bas. |
| `saysMiddleLayer` | Drop an edge from the top into its place in the middle layer. | Faites descendre une arête du haut jusqu'à sa place dans la couche du milieu. |
| `saysYellowCross` | Make a yellow cross on the top. | Faites une croix jaune sur le dessus. |
| `saysYellowFace` | Turn the whole top yellow. | Rendez tout le dessus jaune. |
| `saysYellowCorners` | Move the top corners to their own places. | Déplacez les coins du haut à leur propre place. |
| `saysYellowEdges` | Move the top edges to their own places, and the cube is solved. | Déplacez les arêtes du haut à leur propre place, et le cube est résolu. |
| `algCornerIn` | Corner in | Coin en place |
| `algEdgeRight` | Edge in, to the right | Arête en place, à droite |
| `algEdgeLeft` | Edge in, to the left | Arête en place, à gauche |
| `algYellowCross` | Yellow cross | Croix jaune |
| `algSune` | Sune | Sune |
| `algCornerCycle` | Three corners round | Trois coins en cycle |
| `algEdgeCycle` | Three edges round | Trois arêtes en cycle |
| `playerPlay` | Play | Lire |
| `playerPause` | Pause | Pause |
| `playerBack` | Back | Reculer |
| `playerOn` | Forward | Avancer |
| `playerAgain` | To the scramble | Revenir au mélange |
| `playerLoop` | Repeat | Répéter |
| `playerSpeed` | Speed | Vitesse |
| `playerOwnPace` | Real speed | Vitesse réelle |
| `playerMoveOf` | Move {at} of {total} | Mouvement {at} sur {total} |
| `playerScrub` | Where in the solve | Position dans la résolution |
| `playerUnsolved` | These moves do not end on a solved cube. | Ces mouvements ne se terminent pas sur un cube résolu. |
| `playerCannotRead` | “{token}” is not a move (line {line}, place {column}). | « {token} » n'est pas un mouvement (ligne {line}, position {column}). |
| `playerNoSuchLayer` | “{token}” turns a layer this cube does not have (line {line}, place {column}). | « {token} » tourne une couche que ce cube n'a pas (ligne {line}, position {column}). |
| `playerTooLong` | That is too long to play. | C'est trop long pour être lu. |
| `playerEvenPace` | The solve took {time} seconds. Its moves are spread evenly over that time here; the real solve was not this even. | La résolution a duré {time} secondes. Ici, ses mouvements sont répartis uniformément sur ce temps; la vraie résolution n'était pas aussi régulière. |
| `playerCredit` | Kyuubu | Kyuubu |
| `guideSideR` | right | droite |
| `guideSideL` | left | gauche |
| `guideSideU` | top | du haut |
| `guideSideD` | bottom | du bas |
| `guideSideF` | front | avant |
| `guideSideB` | back | arrière |
| `guideFace` | the {side} face | la face {side} |
| `guideInner` | layer {depth} in from the {side} | la couche {depth} en partant de la face {side} |
| `guideWide` | the {count} layers on the {side} | les {count} couches de la face {side} |
| `guideMiddleM` | the middle layer between left and right | la couche du milieu entre la gauche et la droite |
| `guideMiddleE` | the middle layer between top and bottom | la couche du milieu entre le haut et le bas |
| `guideMiddleS` | the middle layer between front and back | la couche du milieu entre l'avant et l'arrière |
| `guideTowards` | towards you | vers vous |
| `guideAway` | away from you | en l'éloignant de vous |
| `guideToRight` | to the right | vers la droite |
| `guideToLeft` | to the left | vers la gauche |
| `guideClockwise` | clockwise, as you look at the front | dans le sens horaire, en regardant la face avant |
| `guideAnticlockwise` | anticlockwise, as you look at the front | dans le sens antihoraire, en regardant la face avant |
| `guideTurn` | Turn {layers} {way}. | Tournez {layers} {way}. |
| `guideHalf` | Turn {layers} half way round. | Tournez {layers} d'un demi-tour. |
| `guideWholeX` | Turn the whole cube so that the front goes to the top. | Tournez tout le cube pour que l'avant passe en haut. |
| `guideWholeXPrime` | Turn the whole cube so that the front goes to the bottom. | Tournez tout le cube pour que l'avant passe en bas. |
| `guideWholeX2` | Turn the whole cube upside down, rolling it forwards. | Retournez tout le cube sens dessus dessous, en le faisant rouler vers l'avant. |
| `guideWholeY` | Turn the whole cube so that the front goes to the left. | Tournez tout le cube pour que l'avant passe à gauche. |
| `guideWholeYPrime` | Turn the whole cube so that the front goes to the right. | Tournez tout le cube pour que l'avant passe à droite. |
| `guideWholeY2` | Turn the whole cube round, so that the back comes to the front. | Tournez tout le cube d'un demi-tour, pour que l'arrière passe à l'avant. |
| `guideWholeZ` | Turn the whole cube so that the top goes to the right. | Tournez tout le cube pour que le haut passe à droite. |
| `guideWholeZPrime` | Turn the whole cube so that the top goes to the left. | Tournez tout le cube pour que le haut passe à gauche. |
| `guideWholeZ2` | Turn the whole cube upside down, rolling it sideways. | Retournez tout le cube sens dessus dessous, en le faisant rouler sur le côté. |
| `guideDrag` | Take hold of the sticker with the dot, and drag it along the arrow. | Saisissez l'autocollant marqué d'un point et glissez-le le long de la flèche. |
| `guideDragHalf` | A half turn: drag twice as far, or make two quarter turns the same way. | Un demi-tour : glissez deux fois plus loin, ou faites deux quarts de tour dans le même sens. |
| `guideDragSlab` | {count} layers turn together: drag each of them along the arrow. | {count} couches tournent ensemble : glissez chacune le long de la flèche. |
| `guideDragSeam` | Two layers turn together: put a finger on the line between them, at the dot, and drag along the arrow. Or drag each of them in turn. | Deux couches tournent ensemble : posez un doigt sur la ligne entre elles, au point, et glissez le long de la flèche. Ou glissez chacune à tour de rôle. |
| `guideLook` | Drag beside the cube to look round it, until you can see a side of the lit layer. | Glissez à côté du cube pour en faire le tour, jusqu'à voir un côté de la couche éclairée. |
| `guideWholeHow` | No drag on a sticker does this: press {key}, or choose “{button}”. | Aucun glissement sur un autocollant ne fait cela : appuyez sur {key} ou choisissez « {button} ». |
| `guideOff` | You turned {made}, not {wanted}. | Vous avez tourné {made} au lieu de {wanted}. |
| `guideOffHow` | Take it back to carry on from where you were, or turn it back yourself. | Annulez ce mouvement pour reprendre là où vous étiez, ou remettez-le en place vous-même. |
| `guideTakeBack` | Take it back | Annuler |
| `guideDoIt` | Turn it for me | Le tourner pour moi |
| `guideDone` | That was the last move. | C'était le dernier mouvement. |
| `guideLabel` | What to turn next | Ce qu'il faut tourner ensuite |
| `playerFollow` | Turn it yourself | À vous de tourner |
| `playerMovesLabel` | The moves | Les mouvements |
| `playerScrambleLabel` | Scramble | Mélange |
| `playerSolutionLabel` | Solution | Solution |
| `playerScrambleOf` | Scramble move {at} of {total} | Mouvement {at} sur {total} du mélange |
| `playerBeforeScramble` | The solved cube, before the scramble | Le cube résolu, avant le mélange |
| `playerHeard` | {code}: {name}. {where}. | {code} : {name}. {where}. |
| `playerToken` | {code}: {name}. {where} | {code} : {name}. {where} |
| `moveFace` | {side} face | Face {side} |
| `moveLayers` | {side} {count} layers | Les {count} couches de la face {side} |
| `moveLayer` | {side} layer {depth} | Couche {depth} en partant de la face {side} |
| `moveSliceM` | Middle slice | Tranche du milieu (entre la gauche et la droite) |
| `moveSliceE` | Equator slice | Tranche du milieu (entre le haut et le bas) |
| `moveSliceS` | Standing slice | Tranche du milieu (entre l'avant et l'arrière) |
| `moveSliceWay` | {slice}, same way as {side} {amount} | {slice}, comme la face {side} tournée {amount} |
| `moveWhole` | Whole cube on {axis} | Tout le cube sur l'axe {axis} |
| `moveSays` | {what}, {amount} | {what}, {amount} |
| `moveCw` | clockwise | dans le sens horaire |
| `moveCcw` | anticlockwise | dans le sens antihoraire |
| `moveTwice` | twice | deux fois |
| `moveCount2` | two | deux |
| `moveCount3` | three | trois |
| `moveCount4` | four | quatre |
| `moveCount5` | five | cinq |
| `moveCount6` | six | six |
| `cliUsage` | Usage: kyuubu [options] [turns]<br><br>A turning cube from the command line: scrambles, turns, a check and a solve.<br>Turns are written in cubers' notation. Quote them, since a shell reads the ' itself.<br><br>  kyuubu                                   a scramble for the 3×3<br>  kyuubu -n 4 -c 5                         five scrambles for the 4×4<br>  kyuubu --seed "club night"               the same scramble for everyone with the seed<br>  kyuubu --apply "R U R' U'"               the cube after those turns<br>  kyuubu --verify --from "R U" "U' R'"     whether the turns solve the scramble<br>  kyuubu --solve "R U2 F' L"               the layer-by-layer solve of that scramble<br><br>What to do:<br>      --scramble        Print a scramble. This is what happens when nothing else is asked<br>      --apply           Make the turns and show the cube<br>      --verify          Say whether the turns solve the cube: exit code 0 if they do, 1 if not<br>      --solve           Show the layer-by-layer solve, step by step (2×2 and 3×3)<br><br>Options:<br>  -n, --size <n>        The cube's side, 2 to 7. 3 when left out<br>  -l, --length <n>      How many turns a scramble has. The usual length for the size when left out<br>  -c, --count <n>       How many scrambles, 1 to 100<br>  -s, --seed <seed>     The same seed gives the same scrambles, everywhere<br>      --faces           Scramble with the outer faces only: no inner layers<br>  -f, --from <turns>    The scramble the cube starts from<br>      --state <state>   The cube to start from, as its 6 × n × n letters<br>      --stdin           Read the turns from standard input<br>  -j, --json            Print JSON<br>      --lang <en\|ja\|fr> English, Japanese or French<br>      --no-color        No colour<br>  -h, --help            This help<br>  -v, --version         The version<br> | Utilisation : kyuubu [options] [mouvements]<br><br>Un cube à tourner en ligne de commande : mélanges, mouvements, vérification et résolution.<br>Les mouvements s'écrivent dans la notation des cubeurs. Mettez-les entre guillemets, car le shell lit lui-même le '.<br><br>  kyuubu                                   un mélange pour le 3×3<br>  kyuubu -n 4 -c 5                         cinq mélanges pour le 4×4<br>  kyuubu --seed "club night"               le même mélange pour tous ceux qui ont la même graine<br>  kyuubu --apply "R U R' U'"               le cube après ces mouvements<br>  kyuubu --verify --from "R U" "U' R'"     si ces mouvements résolvent le mélange<br>  kyuubu --solve "R U2 F' L"               la résolution couche par couche de ce mélange<br><br>Actions :<br>      --scramble            Affiche un mélange. C'est ce qui se passe quand rien d'autre n'est demandé<br>      --apply               Fait les mouvements et montre le cube<br>      --verify              Dit si les mouvements résolvent le cube : code de sortie 0 si oui, 1 sinon<br>      --solve               Montre la résolution couche par couche, étape par étape (2×2 et 3×3)<br><br>Options :<br>  -n, --size <n>            Le côté du cube, de 2 à 7. 3 si omis<br>  -l, --length <n>          Le nombre de mouvements d'un mélange. La longueur habituelle pour la taille si omis<br>  -c, --count <n>           Le nombre de mélanges, de 1 à 100<br>  -s, --seed <graine>       La même graine donne les mêmes mélanges, partout<br>      --faces               Mélange avec les faces extérieures seulement : aucune couche intérieure<br>  -f, --from <mouvements>   Le mélange dont le cube part<br>      --state <état>        Le cube de départ, donné par ses 6 × n × n lettres<br>      --stdin               Lit les mouvements depuis l'entrée standard<br>  -j, --json                Affiche du JSON<br>      --lang <en\|ja\|fr>     Anglais, japonais ou français<br>      --no-color            Sans couleur<br>  -h, --help                Cette aide<br>  -v, --version             La version<br> |
| `cliBadOption` | unknown option {option} | option inconnue {option} |
| `cliNeedsValue` | {option} needs a value | {option} attend une valeur |
| `cliOneMode` | choose one of --scramble, --apply, --verify and --solve | choisissez une seule option parmi --scramble, --apply, --verify et --solve |
| `cliBadSize` | “{value}”: a cube is 2 to 7 on a side | « {value} » : un cube mesure de 2 à 7 de côté |
| `cliBadLength` | “{value}”: a scramble is 1 to 1000 turns | « {value} » : un mélange compte de 1 à 1000 mouvements |
| `cliBadCount` | “{value}”: 1 to 100 scrambles at a time | « {value} » : de 1 à 100 mélanges à la fois |
| `cliBadLang` | “{value}”: the languages are en, ja and fr | « {value} » : les langues sont en, ja et fr |
| `cliBadMoves` | “{part}” is not a turn a {n}×{n} cube can make | « {part} » n'est pas un mouvement qu'un cube {n}×{n} peut faire |
| `cliBadState` | that is not a {n}×{n} cube: it takes {count} letters, {each} each of U, R, F, D, L and B | ce n'est pas un cube {n}×{n} : il faut {count} lettres, soit {each} de chacune de U, R, F, D, L et B |
| `cliNoMethod` | the step-by-step solve is for the 2×2 and the 3×3 | la résolution étape par étape existe pour le 2×2 et le 3×3 |
| `cliImpossible` | this cube cannot be solved by turning it: a piece has been twisted or swapped | ce cube ne peut pas être résolu en le tournant : une pièce a été tordue ou échangée |
| `cliNeedsStart` | --verify needs the cube it starts from: --from "<scramble>" or --state <state> | --verify a besoin du cube de départ : --from "<mélange>" ou --state <état> |
| `cliSolvedIn` | Solved. Moves: {count} | Résolu. Mouvements : {count} |
| `cliNotSolvedAfter` | Not solved. Moves: {count} | Non résolu. Mouvements : {count} |
| `cliAlreadySolved` | Already solved | Déjà résolu |
| `cliSteps` | Steps: {steps}. Moves: {count} | Étapes : {steps}. Mouvements : {count} |
| `cliState` | state | état |

## Catalogue tags

| Tag | English | French | English search words | French search words |
| --- | --- | --- | --- | --- |
| `replay` | Replay | Relecture | replays, playback | relectures, rejouer |
| `competition-solve` | Competition solve | Résolution en compétition | competition solves, official solve | résolution officielle |
| `world-record` | World record | Record du monde | world records, wr | records du monde, record mondial |
| `speed-solve` | Speed solve | Résolution de vitesse | speed solves, speedcubing | résolution rapide, speedcubing |
| `algorithm` | Algorithm | Algorithme | algorithms, move sequence | algorithmes, suite de mouvements |
| `cube` | Cube | Cube | cubes, cubic puzzle | cubes, puzzle cubique |
| `cuboid` | Cuboid | Cuboïde | cuboids, box-shaped puzzle | cuboïdes, pavé droit |
| `flat-cuboid` | Flat cuboid | Cuboïde plat | flat cuboids, thin cuboid | cuboïdes plats, cuboïde mince |
| `tower` | Tower | Tour | towers, tall cuboid | tours, cuboïde allongé |
| `half-turn-only` | Half turns only | Demi-tours seulement | half turn only, half-turn-only, 180 degree turns only | demi-tour uniquement, demi-tours uniquement |
| `rectangular` | Rectangular cuboid | Cuboïde sans face carrée | rectangular cuboids, no square faces | trois côtés de longueurs différentes |
