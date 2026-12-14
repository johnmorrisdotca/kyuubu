/** The choices a builder page draws, and the ones it leaves out. */
import { REPLAY_SPEEDS } from "./replay.ts";
import { CUBE_SCALES } from "./scale.ts";
import { SCRAMBLE_PACES } from "./scrambler.ts";
import type { KyuubuLanguage } from "./words.ts";
import type { CubeOption, OptionGroup } from "./options.ts";

const face = (
  letter: "U" | "R" | "F" | "D" | "L" | "B",
  id: string,
  en: [string, string],
  ja: [string, string],
  fr: [string, string],
): CubeOption => ({
  id,
  group: "look",
  kind: "colour",
  names: { view: `colours.${letter}`, cuboid: `colours.${letter}` },
  say: { en: { label: en[0], help: en[1] }, ja: { label: ja[0], help: ja[1] }, fr: { label: fr[0], help: fr[1] } },
});

/** Every choice the package offers, grouped, with what each is called in each way of making a cube.
 *
 * @example
 * ```ts
 * import { CUBE_OPTIONS } from "@johnmorrisdotca/kyuubu";
 *
 * console.log(CUBE_OPTIONS.slice(0, 5).map((option) => option.id));
 * ```
 */
export const CUBE_OPTIONS: readonly CubeOption[] = [
  {
    id: "size",
    group: "size",
    kind: "number",
    default: 3,
    range: { min: 2, max: 7, step: 1 },
    names: { view: "size", player: "size", cube: "size", turning: "size" },
    say: {
      en: { label: "Size", help: "The cube's side: 2 for a 2×2, 3 for the classic, up to 7." },
      ja: { label: "大きさ", help: "キューブの一辺の層の数です。2なら2×2、3なら標準、最大7です。" },
      fr: {
        label: "Taille",
        help: "Le côté du cube\u00a0: 2 pour un 2×2, 3 pour le classique, jusqu'à 7.",
      },
    },
  },
  {
    id: "dims",
    group: "size",
    kind: "text",
    default: "3x3x3",
    names: { cuboid: "dims", cuboidPlayer: "dims", cuboidElement: "dims" },
    say: {
      en: {
        label: "Width, height, depth",
        help: "A cuboid's three sides, each from 1 to 7 and not 1×1×1, written 3x3x1: a call takes them as [3, 3, 1].",
      },
      ja: {
        label: "幅・高さ・奥行き",
        help: "直方体の3辺です。各辺は1から7まで、1×1×1は不可。3x3x1のように書きます。呼び出しでは[3, 3, 1]です。",
      },
      fr: {
        label: "Largeur, hauteur, profondeur",
        help: "Les trois côtés d'un cuboïde, chacun de 1 à 7 et pas 1×1×1, écrits 3x3x1\u00a0: un appel les reçoit sous la forme [3, 3, 1].",
      },
    },
  },
  {
    id: "scale",
    group: "size",
    kind: "choice",
    choices: CUBE_SCALES,
    names: { view: "scale", turning: "scale" },
    say: {
      en: {
        label: "Scale",
        help: "How big it is drawn: small for a list, medium, or large. Left out, it fills its box.",
      },
      ja: {
        label: "表示の大きさ",
        help: "表示の大きさです。小はリスト向き、中、大。選ばないと、入れ物いっぱいに表示します。",
      },
      fr: {
        label: "Échelle",
        help: "La taille du dessin\u00a0: petit pour une liste, moyen ou grand. Sans choix, le cube remplit sa boîte.",
      },
    },
  },
  {
    id: "width",
    group: "size",
    kind: "number",
    range: { min: 48, max: 600, step: 4 },
    names: { view: "width", turning: "width" },
    say: {
      en: { label: "Width", help: "How wide it is drawn, in pixels, instead of a scale." },
      ja: { label: "幅", help: "表示の幅をピクセルで指定します。大きさの選択より優先されます。" },
      fr: {
        label: "Largeur",
        help: "La largeur du dessin, en pixels, au lieu d'une échelle.",
      },
    },
  },
  {
    id: "fill",
    group: "size",
    kind: "number",
    default: 0.9,
    range: { min: 0.5, max: 1, step: 0.05 },
    names: { view: "fill", cuboid: "fill" },
    say: {
      en: { label: "Fill", help: "How much of its box the cube fills, from half to all of it." },
      ja: { label: "余白", help: "入れ物のどのくらいをキューブが占めるかです。半分から全部まで。" },
      fr: {
        label: "Remplissage",
        help: "La part de sa boîte que le cube remplit, de la moitié à la totalité.",
      },
    },
  },
  {
    id: "rounded",
    group: "size",
    kind: "boolean",
    default: true,
    names: { view: "rounded", cuboid: "rounded" },
    say: {
      en: { label: "Rounded corners", help: "Rounds the cube's corners like real plastic; off for square ones." },
      ja: { label: "角を丸く", help: "本物のキューブのように角を丸くします。オフにすると角ばります。" },
      fr: {
        label: "Coins arrondis",
        help: "Arrondit les coins du cube comme du vrai plastique; désactivé pour des coins carrés.",
      },
    },
  },
  {
    id: "theme",
    group: "look",
    kind: "choice",
    choices: ["standard", "paper", "stickerless"],
    names: {
      view: "theme",
      player: "theme",
      cube: "theme",
      turning: "theme",
      cuboid: "theme",
      cuboidPlayer: "theme",
      cuboidElement: "theme",
    },
    say: {
      en: {
        label: "Theme",
        help: "A whole look at once: standard, paper or stickerless. The colours below are given on top of it.",
      },
      ja: {
        label: "テーマ",
        help: "見た目をまとめて選びます（標準・ペーパー・ステッカーなし）。下の色はその上に重ねて指定します。",
      },
      fr: {
        label: "Thème",
        help: "Tout un style d'un coup\u00a0: standard, papier ou sans autocollants. Les couleurs ci-dessous s'ajoutent par-dessus.",
      },
    },
  },
  {
    id: "cloth",
    group: "look",
    kind: "choice",
    choices: ["green", "blue", "red", "black", "wood"],
    choiceLabels: {
      en: { green: "Green", blue: "Blue", red: "Red", black: "Black", wood: "Wood" },
      ja: { green: "緑", blue: "青", red: "赤", black: "黒", wood: "木目" },
      fr: { green: "Vert", blue: "Bleu", red: "Rouge", black: "Noir", wood: "Bois" },
    },
    names: { player: "cloth", cube: "cloth", cuboidPlayer: "cloth", cuboidElement: "cloth" },
    say: {
      en: { label: "Cloth", help: "The cloth on the stage behind the cube. Unless said, the stage is clear." },
      ja: { label: "テーブルの色", help: "キューブの後ろのテーブルの色です。指定がなければ透明です。" },
      fr: {
        label: "Tapis",
        help: "Le tapis de la scène derrière le cube. Sans choix, la scène est transparente.",
      },
    },
  },
  face("U", "colour-up", ["Top colour", "The colour of the top face."], ["上の色", "上の面の色です。"], ["Couleur du haut", "La couleur de la face du haut."]),
  face("R", "colour-right", ["Right colour", "The colour of the right face."], ["右の色", "右の面の色です。"], ["Couleur de droite", "La couleur de la face de droite."]),
  face("F", "colour-front", ["Front colour", "The colour of the front face."], ["前の色", "前の面の色です。"], ["Couleur de devant", "La couleur de la face avant."]),
  face("D", "colour-down", ["Bottom colour", "The colour of the bottom face."], ["下の色", "下の面の色です。"], ["Couleur du bas", "La couleur de la face du bas."]),
  face("L", "colour-left", ["Left colour", "The colour of the left face."], ["左の色", "左の面の色です。"], ["Couleur de gauche", "La couleur de la face de gauche."]),
  face("B", "colour-back", ["Back colour", "The colour of the back face."], ["後ろの色", "後ろの面の色です。"], ["Couleur de derrière", "La couleur de la face arrière."]),
  {
    id: "plastic",
    group: "look",
    kind: "colour",
    default: "#111111",
    names: { view: "plastic", cuboid: "plastic" },
    say: {
      en: { label: "Plastic", help: "The colour between the stickers and inside the cube." },
      ja: { label: "プラスチックの色", help: "ステッカーのあいだと、キューブの内側の色です。" },
      fr: {
        label: "Plastique",
        help: "La couleur entre les autocollants et à l'intérieur du cube.",
      },
    },
  },
  {
    id: "yaw",
    group: "look",
    kind: "number",
    default: -35,
    range: { min: -180, max: 180, step: 5 },
    names: { view: "yaw", cuboid: "yaw" },
    say: {
      en: { label: "Turned by", help: "How the cube is first seen: turned about its up axis, in degrees." },
      ja: { label: "最初の向き（左右）", help: "最初に見える向きです。縦の軸まわりの角度（度）。" },
      fr: {
        label: "Rotation",
        help: "L'orientation de départ du cube\u00a0: tourné autour de son axe vertical, en degrés.",
      },
    },
  },
  {
    id: "pitch",
    group: "look",
    kind: "number",
    default: 28,
    range: { min: -90, max: 90, step: 5 },
    names: { view: "pitch", cuboid: "pitch" },
    say: {
      en: { label: "Tipped by", help: "How the cube is first seen: tipped towards the viewer, in degrees." },
      ja: { label: "最初の向き（上下）", help: "最初に見える向きです。手前に傾ける角度（度）。" },
      fr: {
        label: "Inclinaison",
        help: "L'orientation de départ du cube\u00a0: penché vers le spectateur, en degrés.",
      },
    },
  },
  {
    id: "turn-ms",
    group: "turning",
    kind: "number",
    default: 160,
    range: { min: 0, max: 1000, step: 20 },
    names: { view: "turnMs", cuboid: "turnMs" },
    say: {
      en: {
        label: "Turn speed",
        help: "How long a quarter turn takes, in milliseconds, when a key, notation or code makes it.",
      },
      ja: { label: "回す速さ", help: "キーや回転記号、コードで回すとき、4分の1回転にかかる時間（ミリ秒）です。" },
      fr: {
        label: "Vitesse de rotation",
        help: "La durée d'un quart de tour, en millisecondes, quand une touche, la notation ou le code le fait.",
      },
    },
  },
  {
    id: "animate-scramble",
    group: "turning",
    kind: "boolean",
    default: true,
    names: { view: "animateScramble" },
    say: {
      en: {
        label: "Show the scramble turning",
        help: "Shows the last turns of a scramble turning, quickly; the rest are made at once.",
      },
      ja: {
        label: "スクランブルを回して見せる",
        help: "スクランブルの最後の数手を素早く回して見せます。それ以前は一度に行います。",
      },
      fr: {
        label: "Montrer le mélange en train de tourner",
        help: "Montre rapidement les derniers mouvements d'un mélange en train de tourner; les autres sont faits d'un coup.",
      },
    },
  },
  {
    id: "commit-angle",
    group: "turning",
    kind: "number",
    default: 30,
    range: { min: 5, max: 85, step: 5 },
    names: { view: "commitAngle", cuboid: "commitAngle" },
    say: {
      en: {
        label: "Point of no return",
        help: "How far a dragged layer must be turned, in degrees, before letting go makes the move.",
      },
      ja: { label: "確定する角度", help: "ドラッグした層を離したときに回転が確定する角度（度）です。" },
      fr: {
        label: "Point de non-retour",
        help: "De combien de degrés il faut tourner une couche glissée pour que la relâcher fasse le mouvement.",
      },
    },
  },
  {
    id: "interactive",
    group: "input",
    kind: "boolean",
    default: true,
    names: { view: "interactive", turning: "interactive", cuboid: "interactive" },
    say: {
      en: {
        label: "Can be turned by hand",
        help: "Whether a person can drag a layer. A small cube is for looking at unless this says otherwise.",
      },
      ja: {
        label: "手で回せる",
        help: "層をドラッグして回せるかどうかです。小さいキューブは、指定しない限り見るだけです。",
      },
      fr: {
        label: "Se tourne à la main",
        help: "Si une personne peut glisser une couche. Un petit cube sert à regarder, sauf indication contraire.",
      },
    },
  },
  {
    id: "keyboard",
    group: "input",
    kind: "choice",
    default: "focus",
    choices: ["focus", "page", "none"],
    names: { view: "keyboard", cuboid: "keyboard" },
    say: {
      en: {
        label: "Keys",
        help: "Where the keys are heard: on the cube once it has focus, anywhere on the page, or nowhere.",
      },
      ja: {
        label: "キー操作",
        help: "キーを受け付ける場所です。キューブにフォーカスがあるとき、ページ全体、またはなし。",
      },
      fr: {
        label: "Touches",
        help: "Où les touches sont prises en compte\u00a0: sur le cube une fois qu'il a le focus, n'importe où sur la page, ou nulle part.",
      },
    },
  },
  {
    id: "pace",
    group: "scramble",
    kind: "choice",
    default: "normal",
    choices: Object.keys(SCRAMBLE_PACES),
    names: { turning: "pace" },
    say: {
      en: { label: "Pace", help: "How often it makes a turn: every half second, every second or every four seconds." },
      ja: { label: "回る間隔", help: "回る間隔です。0.5秒ごと、1秒ごと、4秒ごと。" },
      fr: {
        label: "Rythme",
        help: "La fréquence des mouvements\u00a0: toutes les demi-secondes, toutes les secondes ou toutes les quatre secondes.",
      },
    },
  },
  {
    id: "paused",
    group: "scramble",
    kind: "boolean",
    default: false,
    names: { turning: "paused" },
    say: {
      en: { label: "Stopped", help: "Starts it still; it turns when played." },
      ja: { label: "止めておく", help: "止まった状態から始めます。再生すると回ります。" },
      fr: {
        label: "Arrêté",
        help: "Démarre à l'arrêt; il tourne quand on lance la lecture.",
      },
    },
  },
  {
    id: "faces",
    group: "scramble",
    kind: "boolean",
    default: false,
    names: { turning: "faces" },
    say: {
      en: { label: "Outer faces only", help: "Turns only the outer faces, never an inner layer." },
      ja: { label: "外側の面だけ", help: "外側の面だけを回し、内側の層は回しません。" },
      fr: {
        label: "Faces extérieures seulement",
        help: "Tourne seulement les faces extérieures, jamais une couche intérieure.",
      },
    },
  },
  {
    id: "seed",
    group: "scramble",
    kind: "text",
    names: { turning: "seed" },
    say: {
      en: { label: "Seed", help: "The same seed turns the same layers in the same order, everywhere." },
      ja: { label: "シード", help: "同じシードなら、どこでも同じ層を同じ順に回します。" },
      fr: {
        label: "Graine",
        help: "La même graine tourne les mêmes couches dans le même ordre, partout.",
      },
    },
  },
  {
    id: "scramble",
    group: "solve",
    kind: "moves",
    default: "R U R' U'",
    names: { player: "scramble", cube: "scramble", cuboidPlayer: "scramble", cuboidElement: "scramble" },
    say: {
      en: {
        label: "Scramble",
        help: "The moves that scramble the cube, as cubers write them: R U R' U', wide turns Rw, x y z.",
      },
      ja: {
        label: "スクランブル",
        help: "キューブを崩す手順です。回転記号で書きます（R U R' U'、ワイド Rw、x y z）。",
      },
      fr: {
        label: "Mélange",
        help: "Les mouvements qui mélangent le cube, écrits comme les cubeurs les écrivent\u00a0: R U R' U', tours larges Rw, x y z.",
      },
    },
  },
  {
    id: "solution",
    group: "solve",
    kind: "moves",
    default: "U R U' R'",
    names: { player: "solution", cube: "moves", cuboidPlayer: "solution", cuboidElement: "moves" },
    say: {
      en: { label: "Moves", help: "The moves that solve it, as cubers write them. Comments after // are skipped." },
      ja: { label: "手順", help: "そろえる手順です。回転記号で書きます。// のあとはコメントとして読み飛ばします。" },
      fr: {
        label: "Mouvements",
        help: "Les mouvements qui le résolvent, écrits comme les cubeurs les écrivent. Les commentaires après // sont ignorés.",
      },
    },
  },
  {
    id: "time",
    group: "solve",
    kind: "number",
    range: { min: 0, max: 600, step: 0.01 },
    names: { player: "timeMs", cube: "time", cuboidPlayer: "timeMs", cuboidElement: "time" },
    factor: { player: 1000 },
    say: {
      en: {
        label: "Time",
        help: "How long the solve took, in seconds. The moves are spread over it; left out, a steady pace.",
      },
      ja: { label: "タイム", help: "ソルブにかかった秒数です。各手をその時間に割り振ります。空なら一定の速さです。" },
      fr: {
        label: "Temps",
        help: "La durée de la résolution, en secondes. Les mouvements y sont répartis; sans valeur, un rythme régulier.",
      },
    },
  },
  {
    id: "speed",
    group: "replay",
    kind: "choice",
    default: "1",
    choices: REPLAY_SPEEDS.map(String),
    names: { player: "speed", cube: "speed", cuboidPlayer: "speed", cuboidElement: "speed" },
    say: {
      en: {
        label: "Speed",
        help: "The speed it starts at: 1 is the solve's own pace, then a half, a quarter and a tenth.",
      },
      ja: { label: "再生の速さ", help: "再生を始める速さです。1は実際の速さ。ほかに2分の1、4分の1、10分の1。" },
      fr: {
        label: "Vitesse",
        help: "La vitesse de départ\u00a0: 1 est le rythme de la résolution, puis la moitié, le quart et le dixième.",
      },
    },
  },
  {
    id: "autoplay",
    group: "replay",
    kind: "boolean",
    default: false,
    names: { player: "autoplay", cube: "autoplay", cuboidPlayer: "autoplay", cuboidElement: "autoplay" },
    say: {
      en: { label: "Start at once", help: "Plays as soon as it is drawn." },
      ja: { label: "すぐに再生", help: "表示されたらすぐに再生を始めます。" },
      fr: {
        label: "Lancer tout de suite",
        help: "Se lance dès qu'il est dessiné.",
      },
    },
  },
  {
    id: "loop",
    group: "replay",
    kind: "boolean",
    default: false,
    names: { player: "loop", cube: "loop", cuboidPlayer: "loop", cuboidElement: "loop" },
    say: {
      en: { label: "Repeat", help: "Begins again when it reaches the end." },
      ja: { label: "くり返す", help: "最後まで来たら、また最初から再生します。" },
      fr: {
        label: "Répéter",
        help: "Recommence quand il arrive à la fin.",
      },
    },
  },
  {
    id: "controls",
    group: "replay",
    kind: "boolean",
    default: true,
    names: { player: "controls", cube: "controls", cuboidPlayer: "controls", cuboidElement: "controls" },
    say: {
      en: { label: "Controls", help: "Shows play, step, the slider and the speeds. Off, the cube plays alone." },
      ja: {
        label: "操作ボタン",
        help: "再生、コマ送り、スライダー、速さの切り替えを表示します。オフなら再生だけです。",
      },
      fr: {
        label: "Commandes",
        help: "Affiche lecture, pas à pas, curseur et vitesses. Désactivé, le cube joue seul.",
      },
    },
  },
  {
    id: "readout",
    group: "replay",
    kind: "boolean",
    default: true,
    names: { player: "readout", cube: "readout", cuboidPlayer: "readout", cuboidElement: "readout" },
    say: {
      en: { label: "Move readout", help: "Shows the move just made in large type, with what it turns in words." },
      ja: { label: "手の表示", help: "いま回した手を大きな文字と、回す内容を表す言葉で表示します。" },
      fr: {
        label: "Affichage du mouvement",
        help: "Affiche le mouvement qui vient d'être fait en gros caractères, avec ce qu'il tourne en mots.",
      },
    },
  },
  {
    id: "move-list",
    group: "replay",
    kind: "boolean",
    default: true,
    names: { player: "moveList", cube: "movelist", cuboidPlayer: "moveList", cuboidElement: "movelist" },
    say: {
      en: {
        label: "List of moves",
        help: "Shows the moves as buttons; the one just made is marked and each one takes the replay there.",
      },
      ja: { label: "手順の一覧", help: "手順をボタンで表示します。いまの手に印が付き、押すとそこへ移ります。" },
      fr: {
        label: "Liste des mouvements",
        help: "Affiche les mouvements sous forme de boutons; le dernier fait est marqué et chacun amène la lecture à cet endroit.",
      },
    },
  },
  {
    id: "animate-scrub",
    group: "replay",
    kind: "boolean",
    default: true,
    names: { player: "animateScrub", cube: "scrub", cuboidPlayer: "animateScrub", cuboidElement: "scrub" },
    say: {
      en: {
        label: "Slider turns the cube",
        help: "Moving the slider turns the cube between where it was and where it goes.",
      },
      ja: { label: "スライダーで回す", help: "スライダーを動かすと、元の位置から新しい位置までキューブが回ります。" },
      fr: {
        label: "Le curseur fait tourner le cube",
        help: "Déplacer le curseur fait tourner le cube entre sa position de départ et celle où il va.",
      },
    },
  },
  {
    id: "guide",
    group: "guide",
    kind: "boolean",
    default: false,
    names: { player: "guide", cube: "guide" },
    say: {
      en: {
        label: "Turn it yourself",
        help: "Starts with the cube handed to the viewer, the solve's next move shown on it.",
      },
      ja: { label: "自分で回す", help: "キューブを見る人に渡した状態から始めます。次の手がキューブ上に示されます。" },
      fr: {
        label: "À vous de tourner",
        help: "Commence avec le cube remis au spectateur, le prochain mouvement de la résolution affiché dessus.",
      },
    },
  },
  {
    id: "locale",
    group: "words",
    kind: "choice",
    choices: ["en", "ja", "fr"],
    names: {
      view: "locale",
      player: "locale",
      cube: "lang",
      turning: "lang",
      cuboid: "locale",
      cuboidPlayer: "locale",
      cuboidElement: "lang",
    },
    say: {
      en: { label: "Language", help: "English, Japanese or French, for everything it says. Left out, it follows the page." },
      ja: { label: "言語", help: "表示される言葉の言語です。選ばないと、ページの言語に従います。" },
      fr: {
        label: "Langue",
        help: "Anglais, japonais ou français, pour tout ce qu'il dit. Sans choix, il suit la langue de la page.",
      },
    },
  },
  {
    id: "label",
    group: "words",
    kind: "text",
    names: { view: "label", cuboid: "label" },
    say: {
      en: {
        label: "Name for a screen reader",
        help: "What a screen reader calls the cube. Left out, it is “A 3×3 cube”.",
      },
      ja: {
        label: "読み上げる名前",
        help: "スクリーンリーダーが読み上げるキューブの名前です。空なら「3×3のキューブ」のようになります。",
      },
      fr: {
        label: "Nom pour un lecteur d'écran",
        help: "Comment un lecteur d'écran appelle le cube. Sans valeur, c'est «\u00a0Un cube 3×3\u00a0».",
      },
    },
  },
];

/** The order the groups are shown in, with what each is called.
 *
 * @example
 * ```ts
 * import { CUBE_OPTION_GROUPS } from "@johnmorrisdotca/kyuubu";
 *
 * console.log(Object.keys(CUBE_OPTION_GROUPS).slice(0, 8));
 * ```
 */
export const CUBE_OPTION_GROUPS: Readonly<Record<OptionGroup, Record<KyuubuLanguage, string>>> = {
  size: { en: "Size and shape", ja: "大きさと形", fr: "Taille et forme" },
  look: { en: "Colours and look", ja: "色と見た目", fr: "Couleurs et apparence" },
  turning: { en: "Turning", ja: "回し方", fr: "Rotation" },
  input: { en: "Hands and keys", ja: "手とキー", fr: "Mains et touches" },
  scramble: { en: "A cube that keeps turning", ja: "回り続けるキューブ", fr: "Un cube qui tourne sans cesse" },
  solve: { en: "The solve", ja: "ソルブ", fr: "La résolution" },
  replay: { en: "The replay", ja: "再生", fr: "La lecture" },
  guide: { en: "Turn it yourself", ja: "自分で回す", fr: "À vous de tourner" },
  words: { en: "Words", ja: "言葉", fr: "Mots" },
};

/**
 * What is not a choice, by the way of making a cube that has it and its
 * name there, each with why: a function, a value that is itself the state, a
 * list that needs a program to write. A name is in this list or in
 * `CUBE_OPTIONS`, or `test/options.test.ts` fails.
 *
 * @example
 * ```ts
 * import { CUBE_OPTIONS_LEFT_OUT } from "@johnmorrisdotca/kyuubu";
 *
 * console.log(Object.keys(CUBE_OPTIONS_LEFT_OUT).slice(0, 8));
 * ```
 */
export const CUBE_OPTIONS_LEFT_OUT: Readonly<Record<string, string>> = {
  "view.state": "the stickers themselves: a state is the cube's, and is made by turning it",
  "view.onTurn": "a function the page gives, told of every turn a person makes",
  "view.onLook": "a function the page gives, told whenever the view turns",
  "view.colours": "six options of its own, one for each face (`colour-up` and the rest)",
  "cuboid.state": "the stickers themselves: a state is the puzzle's, and is made by turning it",
  "cuboid.onTurn": "a function the page gives, told of every turn a person makes",
  "cuboid.onLook": "a function the page gives, told whenever the view turns",
  "cuboid.colours": "six options of its own, one for each face (`colour-up` and the rest)",
  "cuboidPlayer.stepMs": "a time for each step: a list of numbers that only a program has",
  "cuboidPlayer.onChange": "a function the page gives, told after every step",
  "cuboidPlayer.onEnd": "a function the page gives, told at the end",
  "player.stepMs": "a time for each step: a list of numbers that only a program has",
  "player.onChange": "a function the page gives, told after every step",
  "player.onEnd": "a function the page gives, told at the end",
};
