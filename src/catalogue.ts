import { type KyuubuTag, TAGS } from "./tags.ts";

type TagId = KyuubuTag["id"];

/** One tag id or an any-of list of ids for a catalogue finder. */
export type TagFilter = TagId | readonly TagId[];

const parents = new Map(TAGS.map(({ id, parent }) => [id, parent]));

/** Includes every ancestor and orders the ids for the catalogue. */
export function expandTags(ids: readonly TagId[]): readonly TagId[] {
  const tags = new Set<TagId>();
  for (const id of ids) {
    for (let tag: TagId | undefined = id; tag !== undefined && !tags.has(tag); tag = parents.get(tag)) {
      tags.add(tag);
    }
  }
  return [...tags].sort();
}

function fold(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .normalize("NFD")
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
    .normalize("NFC")
    .replace(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 96))
    .replace(/(\d)\s*[x×]\s*(?=\d)/g, "$1x")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

const tagFields = new Map(
  TAGS.map(({ id, en, ja, fr, reading, search }) => [
    id,
    [id, en, ja, fr, reading, ...search.en, ...search.ja, ...search.fr].map(fold),
  ]),
);

const tagTerms = new Set([...tagFields.values()].flat());
const phrases = [...tagTerms].filter((term) => term.includes(" ")).sort((a, b) => b.length - a.length);

function queryTerms(text: string): string[] {
  const terms: string[] = [];
  for (let rest = text; rest !== ""; ) {
    // Keep tag phrases together so that, for example, half turns on some faces do not match "half-turn-only".
    const term = phrases.find((phrase) => rest === phrase || rest.startsWith(`${phrase} `)) ?? rest.split(" ", 1)[0];
    terms.push(term);
    rest = rest.slice(term.length + 1);
  }
  return terms;
}

function contains(field: string, term: string): boolean {
  return /[\p{Script=Hiragana}\p{Script=Han}]/u.test(term)
    ? field.includes(term)
    : ` ${field} `.includes(` ${term} `);
}

/** Keeps catalogue order within a rank, with exact names and codes first. */
export function findTagged<T extends { tags: readonly TagId[] }>(
  records: readonly T[],
  text: string,
  tag: TagFilter | undefined,
  fieldsOf: (record: T) => { exact: readonly string[]; other?: readonly string[] },
): T[] {
  const query = fold(text);
  if (query === "" && text.trim() !== "") return [];

  const ids = typeof tag === "string" ? [tag] : tag;
  const terms = queryTerms(query);
  const ranked: [T[], T[], T[]] = [[], [], []];
  for (const record of records) {
    if (ids !== undefined && !ids.some((id) => record.tags.includes(id))) continue;
    if (query === "") {
      ranked[0].push(record);
      continue;
    }
    const { exact, other = [] } = fieldsOf(record);
    const names = exact.map(fold);
    const descriptions = other.map(fold);
    // A description can mention that only the sides turn a half turn. A tag name still asks for the whole puzzle kind.
    const matchesText = (term: string) =>
      names.some((field) => contains(field, term)) ||
      (!tagTerms.has(term) && descriptions.some((field) => contains(field, term)));
    if (names.includes(query)) ranked[0].push(record);
    else if (terms.every(matchesText)) ranked[1].push(record);
    else {
      const tags = record.tags.flatMap((id) => tagFields.get(id) ?? []);
      if (terms.every((term) => matchesText(term) || tags.some((field) => contains(field, term)))) ranked[2].push(record);
    }
  }
  return ranked.flat();
}
