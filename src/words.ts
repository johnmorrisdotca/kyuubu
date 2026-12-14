import type { SolveAlgorithm, SolveStage } from "./solve.ts";
import { FR } from "./words-fr.data.ts";

/**
 * THE WORDS THE CUBE ITSELF SAYS, in English, Japanese and French: what a screen
 * reader calls it, whether it is solved, the names of the steps of a solve
 * and what each is for, and the names of the method's algorithms. They are
 * kept apart from the command line's words (`strings.ts`), so that a page
 * that only draws a cube carries only these.
 *
 * `{n}` and the other braces are filled in when a line is shown; a table in
 * another language must keep them.
 *
 * @example
 * ```ts
 * import type { CubeWords } from "@johnmorrisdotca/kyuubu";
 * import { WORDS } from "@johnmorrisdotca/kyuubu";
 *
 * const value: CubeWords = WORDS.en;
 * console.log(value.solved);
 * ```
 */
export type CubeWords = {
  cubeLabel: string;
  solved: string;
  notSolved: string;
  stageHold: string;
  stageWhiteCross: string;
  stageWhiteCorners: string;
  stageWhiteLayer: string;
  stageMiddleLayer: string;
  stageYellowCross: string;
  stageYellowFace: string;
  stageYellowCorners: string;
  stageYellowEdges: string;
  saysHold: string;
  saysWhiteCross: string;
  saysWhiteCorners: string;
  saysWhiteLayer: string;
  saysMiddleLayer: string;
  saysYellowCross: string;
  saysYellowFace: string;
  saysYellowCorners: string;
  saysYellowEdges: string;
  algCornerIn: string;
  algEdgeRight: string;
  algEdgeLeft: string;
  algYellowCross: string;
  algSune: string;
  algCornerCycle: string;
  algEdgeCycle: string;
  playerPlay: string;
  playerPause: string;
  playerBack: string;
  playerOn: string;
  playerAgain: string;
  playerLoop: string;
  playerSpeed: string;
  playerOwnPace: string;
  playerMoveOf: string;
  playerScrub: string;
  playerUnsolved: string;
  playerCannotRead: string;
  playerNoSuchLayer: string;
  playerTooLong: string;
  playerEvenPace: string;
  playerCredit: string;
  guideSideR: string;
  guideSideL: string;
  guideSideU: string;
  guideSideD: string;
  guideSideF: string;
  guideSideB: string;
  guideFace: string;
  guideInner: string;
  guideWide: string;
  guideMiddleM: string;
  guideMiddleE: string;
  guideMiddleS: string;
  guideTowards: string;
  guideAway: string;
  guideToRight: string;
  guideToLeft: string;
  guideClockwise: string;
  guideAnticlockwise: string;
  guideTurn: string;
  guideHalf: string;
  guideWholeX: string;
  guideWholeXPrime: string;
  guideWholeX2: string;
  guideWholeY: string;
  guideWholeYPrime: string;
  guideWholeY2: string;
  guideWholeZ: string;
  guideWholeZPrime: string;
  guideWholeZ2: string;
  guideDrag: string;
  guideDragHalf: string;
  guideDragSlab: string;
  guideDragSeam: string;
  guideLook: string;
  guideWholeHow: string;
  guideOff: string;
  guideOffHow: string;
  guideTakeBack: string;
  guideDoIt: string;
  guideDone: string;
  guideLabel: string;
  playerFollow: string;
  playerMovesLabel: string;
  playerScrambleLabel: string;
  playerSolutionLabel: string;
  playerScrambleOf: string;
  playerBeforeScramble: string;
  playerHeard: string;
  playerToken: string;
  moveFace: string;
  moveLayers: string;
  moveLayer: string;
  moveSliceM: string;
  moveSliceE: string;
  moveSliceS: string;
  moveSliceWay: string;
  moveWhole: string;
  moveSays: string;
  moveCw: string;
  moveCcw: string;
  moveTwice: string;
  moveCount2: string;
  moveCount3: string;
  moveCount4: string;
  moveCount5: string;
  moveCount6: string;
};

/** The three languages the package speaks.
 *
 * @example
 * ```ts
 * import type { KyuubuLanguage } from "@johnmorrisdotca/kyuubu";
 *
 *
 * const value: KyuubuLanguage = "ja";
 * console.log(value);
 * ```
 */
export type KyuubuLanguage = "en" | "ja" | "fr";

/** The cube's words in every language. `STRINGS` in `strings.ts` is these and the command line's together.
 *
 * @example
 * ```ts
 * import { WORDS } from "@johnmorrisdotca/kyuubu";
 *
 * console.log(Object.keys(WORDS.en).slice(0, 5));
 * ```
 */
export const WORDS: Readonly<Record<KyuubuLanguage, CubeWords>> = {
  en: {
    cubeLabel: "A {n}×{n} cube",
    solved: "Solved",
    notSolved: "Not solved",
    stageHold: "Hold it",
    stageWhiteCross: "White cross",
    stageWhiteCorners: "White corners",
    stageWhiteLayer: "White layer",
    stageMiddleLayer: "Middle layer",
    stageYellowCross: "Yellow cross",
    stageYellowFace: "Yellow face",
    stageYellowCorners: "Yellow corners",
    stageYellowEdges: "Yellow edges",
    saysHold: "Turn the whole cube so that white is on the bottom.",
    saysWhiteCross: "Put a white edge in its place on the bottom, with its other colour matching the side.",
    saysWhiteCorners: "Put a white corner in its place on the bottom, between the edges of the cross.",
    saysWhiteLayer: "Put a white corner in its place on the bottom.",
    saysMiddleLayer: "Drop an edge from the top into its place in the middle layer.",
    saysYellowCross: "Make a yellow cross on the top.",
    saysYellowFace: "Turn the whole top yellow.",
    saysYellowCorners: "Move the top corners to their own places.",
    saysYellowEdges: "Move the top edges to their own places, and the cube is solved.",
    algCornerIn: "Corner in",
    algEdgeRight: "Edge in, to the right",
    algEdgeLeft: "Edge in, to the left",
    algYellowCross: "Yellow cross",
    algSune: "Sune",
    algCornerCycle: "Three corners round",
    algEdgeCycle: "Three edges round",
    playerPlay: "Play",
    playerPause: "Pause",
    playerBack: "Back",
    playerOn: "Forward",
    playerAgain: "To the scramble",
    playerLoop: "Repeat",
    playerSpeed: "Speed",
    playerOwnPace: "Real speed",
    playerMoveOf: "Move {at} of {total}",
    playerScrub: "Where in the solve",
    playerUnsolved: "These moves do not end on a solved cube.",
    playerCannotRead: "“{token}” is not a move (line {line}, place {column}).",
    playerNoSuchLayer: "“{token}” turns a layer this cube does not have (line {line}, place {column}).",
    playerTooLong: "That is too long to play.",
    playerEvenPace:
      "The solve took {time} seconds. Its moves are spread evenly over that time here; the real solve was not this even.",
    playerCredit: "Kyuubu",
    guideSideR: "right",
    guideSideL: "left",
    guideSideU: "top",
    guideSideD: "bottom",
    guideSideF: "front",
    guideSideB: "back",
    guideFace: "the {side} face",
    guideInner: "layer {depth} in from the {side}",
    guideWide: "the {count} layers on the {side}",
    guideMiddleM: "the middle layer between left and right",
    guideMiddleE: "the middle layer between top and bottom",
    guideMiddleS: "the middle layer between front and back",
    guideTowards: "towards you",
    guideAway: "away from you",
    guideToRight: "to the right",
    guideToLeft: "to the left",
    guideClockwise: "clockwise, as you look at the front",
    guideAnticlockwise: "anticlockwise, as you look at the front",
    guideTurn: "Turn {layers} {way}.",
    guideHalf: "Turn {layers} half way round.",
    guideWholeX: "Turn the whole cube so that the front goes to the top.",
    guideWholeXPrime: "Turn the whole cube so that the front goes to the bottom.",
    guideWholeX2: "Turn the whole cube upside down, rolling it forwards.",
    guideWholeY: "Turn the whole cube so that the front goes to the left.",
    guideWholeYPrime: "Turn the whole cube so that the front goes to the right.",
    guideWholeY2: "Turn the whole cube round, so that the back comes to the front.",
    guideWholeZ: "Turn the whole cube so that the top goes to the right.",
    guideWholeZPrime: "Turn the whole cube so that the top goes to the left.",
    guideWholeZ2: "Turn the whole cube upside down, rolling it sideways.",
    guideDrag: "Take hold of the sticker with the dot, and drag it along the arrow.",
    guideDragHalf: "A half turn: drag twice as far, or make two quarter turns the same way.",
    guideDragSlab: "{count} layers turn together: drag each of them along the arrow.",
    guideDragSeam:
      "Two layers turn together: put a finger on the line between them, at the dot, and drag along the arrow. Or drag each of them in turn.",
    guideLook: "Drag beside the cube to look round it, until you can see a side of the lit layer.",
    guideWholeHow: "No drag on a sticker does this: press {key}, or choose “{button}”.",
    guideOff: "You turned {made}, not {wanted}.",
    guideOffHow: "Take it back to carry on from where you were, or turn it back yourself.",
    guideTakeBack: "Take it back",
    guideDoIt: "Turn it for me",
    guideDone: "That was the last move.",
    guideLabel: "What to turn next",
    playerFollow: "Turn it yourself",
    playerMovesLabel: "The moves",
    playerScrambleLabel: "Scramble",
    playerSolutionLabel: "Solution",
    playerScrambleOf: "Scramble move {at} of {total}",
    playerBeforeScramble: "The solved cube, before the scramble",
    playerHeard: "{code}: {name}. {where}.",
    playerToken: "{code}: {name}. {where}",
    moveFace: "{side} face",
    moveLayers: "{side} {count} layers",
    moveLayer: "{side} layer {depth}",
    moveSliceM: "Middle slice",
    moveSliceE: "Equator slice",
    moveSliceS: "Standing slice",
    moveSliceWay: "{slice}, same way as {side} {amount}",
    moveWhole: "Whole cube on {axis}",
    moveSays: "{what}, {amount}",
    moveCw: "clockwise",
    moveCcw: "anticlockwise",
    moveTwice: "twice",
    moveCount2: "two",
    moveCount3: "three",
    moveCount4: "four",
    moveCount5: "five",
    moveCount6: "six",
  },
  ja: {
    cubeLabel: "{n}×{n}のキューブ",
    solved: "完成",
    notSolved: "未完成",
    stageHold: "持ち方",
    stageWhiteCross: "白のクロス",
    stageWhiteCorners: "白のコーナー",
    stageWhiteLayer: "白の面",
    stageMiddleLayer: "二段目",
    stageYellowCross: "黄色のクロス",
    stageYellowFace: "黄色の面",
    stageYellowCorners: "黄色のコーナー",
    stageYellowEdges: "黄色のエッジ",
    saysHold: "キューブ全体を回して、白を下にします。",
    saysWhiteCross: "白のエッジを下の面の正しい位置に入れ、もう一方の色を側面に合わせます。",
    saysWhiteCorners: "白のコーナーを、下の面のクロスのエッジの間に入れます。",
    saysWhiteLayer: "白のコーナーを下の面の正しい位置に入れます。",
    saysMiddleLayer: "上の面のエッジを二段目の正しい位置に入れます。",
    saysYellowCross: "上の面に黄色のクロスを作ります。",
    saysYellowFace: "上の面をすべて黄色にします。",
    saysYellowCorners: "上の面のコーナーを正しい位置に動かします。",
    saysYellowEdges: "上の面のエッジを正しい位置に動かすと、キューブの完成です。",
    algCornerIn: "コーナーを入れる",
    algEdgeRight: "エッジを右に入れる",
    algEdgeLeft: "エッジを左に入れる",
    algYellowCross: "黄色のクロス",
    algSune: "Sune",
    algCornerCycle: "コーナーの三点交換",
    algEdgeCycle: "エッジの三点交換",
    playerPlay: "再生",
    playerPause: "一時停止",
    playerBack: "戻る",
    playerOn: "進む",
    playerAgain: "スクランブルに戻す",
    playerLoop: "くり返す",
    playerSpeed: "速さ",
    playerOwnPace: "実際の速さ",
    playerMoveOf: "{total}手中{at}手目",
    playerScrub: "ソルブの位置",
    playerUnsolved: "この手順ではキューブはそろいません。",
    playerCannotRead: "「{token}」は回転記号ではありません（{line}行目、{column}文字目）。",
    playerNoSuchLayer: "「{token}」はこのキューブにない層を回します（{line}行目、{column}文字目）。",
    playerTooLong: "長すぎて再生できません。",
    playerEvenPace:
      "このソルブのタイムは{time}秒です。ここでは各手をその時間に均等に割り振っています。実際のソルブはこれほど均等ではありません。",
    playerCredit: "Kyuubu",
    guideSideR: "右",
    guideSideL: "左",
    guideSideU: "上",
    guideSideD: "下",
    guideSideF: "前",
    guideSideB: "後ろ",
    guideFace: "{side}の面",
    guideInner: "{side}から{depth}番目の層",
    guideWide: "{side}側の{count}層",
    guideMiddleM: "左右の間の中央の層",
    guideMiddleE: "上下の間の中央の層",
    guideMiddleS: "前後の間の中央の層",
    guideTowards: "手前に",
    guideAway: "奥に",
    guideToRight: "右に",
    guideToLeft: "左に",
    guideClockwise: "正面から見て時計回りに",
    guideAnticlockwise: "正面から見て反時計回りに",
    guideTurn: "{layers}を{way}回します。",
    guideHalf: "{layers}を半回転させます。",
    guideWholeX: "キューブ全体を回して、前の面を上にします。",
    guideWholeXPrime: "キューブ全体を回して、前の面を下にします。",
    guideWholeX2: "キューブ全体を前に転がして、上下を逆にします。",
    guideWholeY: "キューブ全体を回して、前の面を左にします。",
    guideWholeYPrime: "キューブ全体を回して、前の面を右にします。",
    guideWholeY2: "キューブ全体を回して、後ろの面を前にします。",
    guideWholeZ: "キューブ全体を回して、上の面を右にします。",
    guideWholeZPrime: "キューブ全体を回して、上の面を左にします。",
    guideWholeZ2: "キューブ全体を横に転がして、上下を逆にします。",
    guideDrag: "点のあるステッカーを持って、矢印に沿ってドラッグします。",
    guideDragHalf: "半回転です。2倍の距離をドラッグするか、同じ向きに2回回します。",
    guideDragSlab: "{count}つの層を一緒に回します。それぞれを矢印に沿ってドラッグします。",
    guideDragSeam:
      "2つの層を一緒に回します。2つの層の間の線の上の点に指を置いて、矢印に沿ってドラッグします。1つずつドラッグしても回せます。",
    guideLook: "キューブの外側をドラッグして、光っている層の側面が見えるまで見る向きを変えます。",
    guideWholeHow: "ステッカーのドラッグではできません。{key}を押すか、「{button}」を選びます。",
    guideOff: "{wanted}ではなく{made}を回しました。",
    guideOffHow: "取り消して元の位置から続けるか、自分で回して戻します。",
    guideTakeBack: "取り消す",
    guideDoIt: "代わりに回す",
    guideDone: "これが最後の手でした。",
    guideLabel: "次に回す手",
    playerFollow: "自分で回す",
    playerMovesLabel: "手順",
    playerScrambleLabel: "スクランブル",
    playerSolutionLabel: "ソルブ",
    playerScrambleOf: "スクランブル{total}手中{at}手目",
    playerBeforeScramble: "スクランブル前のそろったキューブ",
    playerHeard: "{code}：{name}。{where}。",
    playerToken: "{code}：{name}。{where}",
    moveFace: "{side}の面",
    moveLayers: "{side}の{count}層",
    moveLayer: "{side}から{depth}層目",
    moveSliceM: "中の層（左右の間）",
    moveSliceE: "中の層（上下の間）",
    moveSliceS: "中の層（前後の間）",
    moveSliceWay: "{slice}、{side}の{amount}と同じ向き",
    moveWhole: "キューブ全体を{axis}軸で",
    moveSays: "{what}、{amount}",
    moveCw: "時計回り",
    moveCcw: "反時計回り",
    moveTwice: "2回",
    moveCount2: "2",
    moveCount3: "3",
    moveCount4: "4",
    moveCount5: "5",
    moveCount6: "6",
  },
  fr: FR,
};

/** A line of a table with its braces filled in: `fill("A {n}×{n} cube", { n: 3 })` is "A 3×3 cube". A brace with nothing to fill it is left as it is.
 *
 * @param text - The text to parse or format.
 * @param values - Replacement values keyed by the braces in the text.
 * @returns A line of a table with its braces filled in: `fill("A {n}×{n} cube", { n: 3 })` is "A 3×3 cube". A brace with nothing to fill it is left as it is.
 *
 * @example
 * ```ts
 * import { fill } from "@johnmorrisdotca/kyuubu";
 *
 * console.log(fill("A {n}×{n} cube", { n: 3 }));
 * ```
 */
export function fill(text: string, values: Readonly<Record<string, string | number>> = {}): string {
  return text.replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
}

const upper = (text: string) => text[0].toUpperCase() + text.slice(1);

/** The name of a step of the solve, as a person would say it: "White cross", 「白のクロス」.
 *
 * @param stage - The stage of the layer-by-layer solving method.
 * @param language - English, Japanese or French for the displayed words.
 * @returns The name of a step of the solve, as a person would say it: "White cross", 「白のクロス」.
 *
 * @example
 * ```ts
 * import { stageName } from "@johnmorrisdotca/kyuubu";
 *
 * console.log(stageName("whiteCross", "en"));
 * ```
 */
export function stageName(stage: SolveStage, language: KyuubuLanguage = "en"): string {
  return WORDS[language][`stage${upper(stage)}` as keyof CubeWords];
}

/** What a step of the solve is for, in a sentence: "Make a yellow cross on the top."
 *
 * @param stage - The stage of the layer-by-layer solving method.
 * @param language - English, Japanese or French for the displayed words.
 * @returns What a step of the solve is for, in a sentence: "Make a yellow cross on the top."
 *
 * @example
 * ```ts
 * import { stageSays } from "@johnmorrisdotca/kyuubu";
 *
 * console.log(stageSays("whiteCross", "en"));
 * ```
 */
export function stageSays(stage: SolveStage, language: KyuubuLanguage = "en"): string {
  return WORDS[language][`says${upper(stage)}` as keyof CubeWords];
}

/** The name of one of the method's algorithms, as a person would say it: "Three corners round", 「コーナーの三点交換」.
 *
 * @param algorithm - The named solving algorithm.
 * @param language - English, Japanese or French for the displayed words.
 * @returns The name of one of the method's algorithms, as a person would say it: "Three corners round", 「コーナーの三点交換」.
 *
 * @example
 * ```ts
 * import { algorithmName } from "@johnmorrisdotca/kyuubu";
 *
 * console.log(algorithmName("sune", "en"));
 * ```
 */
export function algorithmName(algorithm: SolveAlgorithm, language: KyuubuLanguage = "en"): string {
  return WORDS[language][`alg${upper(algorithm)}` as keyof CubeWords];
}

/** The language a tag names, as far as the package speaks it: anything beginning "ja" is Japanese, anything beginning "fr" is French, and the rest is English.
 *
 * @param tag - The language tag to read.
 * @returns The language a tag names, as far as the package speaks it: anything beginning "ja" is Japanese, anything beginning "fr" is French, and the rest is English.
 *
 * @example
 * ```ts
 * import { languageOf } from "@johnmorrisdotca/kyuubu";
 *
 * console.log(languageOf("ja-JP"));
 * ```
 */
export function languageOf(tag: string | null | undefined): KyuubuLanguage {
  const lower = String(tag ?? "").toLowerCase();
  return lower.startsWith("ja") ? "ja" : lower.startsWith("fr") ? "fr" : "en";
}
