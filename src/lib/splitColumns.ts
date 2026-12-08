/* Split rich text into two columns without breaking a sentence across them.
   CSS columns cut wherever the first column fills, often mid-sentence; this
   cuts at the paragraph end or sentence end nearest half the text instead,
   splitting a paragraph's span there when the best cut falls inside one.
   Columns are the same width, so character count stands in for height. */
import type { RichText } from "./types";

type Span = { _type: string; _key: string; text?: string; marks?: string[] };
type Block = { _type: string; _key: string; children?: Span[]; [k: string]: unknown };

/* A sentence ends at . ! ? or … (a closing quote or bracket may follow),
   then a space, and the next one opens with a capital, digit or quote (so
   "etc. la" isn't a cut). */
const SENTENCE_END = /[.!?…][»”’")\]]*\s+(?=[\p{Lu}\d«“"(])/gu;

export function splitColumns(value: RichText): [RichText, RichText] {
  const blocks = value as Block[];
  const textOf = (b: Block) => (b.children ?? []).map((c) => c.text ?? "").join("");
  const total = blocks.reduce((n, b) => n + textOf(b).length, 0);
  if (!total) return [value, []];

  // Every place a cut may go: after a whole block, or inside a span after a
  // sentence end (block index, span index, offset in that span's text).
  type Cut = { at: number; block: number; span?: number; offset?: number };
  const cuts: Cut[] = [];
  let at = 0;
  blocks.forEach((b, bi) => {
    (b.children ?? []).forEach((c, si) => {
      const text = c.text ?? "";
      for (const m of text.matchAll(SENTENCE_END)) {
        const offset = m.index! + m[0].length;
        if (offset < text.length) cuts.push({ at: at + offset, block: bi, span: si, offset });
      }
      at += text.length;
    });
    if (bi < blocks.length - 1) cuts.push({ at, block: bi });
  });
  if (!cuts.length) return [value, []];

  // Nearest half; on a tie keep the longer half on the left.
  const best = cuts.reduce((a, c) => {
    const da = Math.abs(a.at - total / 2);
    const dc = Math.abs(c.at - total / 2);
    return dc < da || (dc === da && c.at > a.at) ? c : a;
  });

  if (best.span === undefined)
    return [blocks.slice(0, best.block + 1), blocks.slice(best.block + 1)] as [RichText, RichText];

  // Cut inside a paragraph: it ends the left column and resumes as a new
  // paragraph at the top of the right one.
  const b = blocks[best.block];
  const kids = b.children ?? [];
  const span = kids[best.span];
  const text = span.text ?? "";
  const head: Block = {
    ...b,
    children: [...kids.slice(0, best.span), { ...span, text: text.slice(0, best.offset).trimEnd() }],
  };
  const tail: Block = {
    ...b,
    _key: `${b._key}-2`,
    children: [{ ...span, _key: `${span._key}-2`, text: text.slice(best.offset) }, ...kids.slice(best.span + 1)],
  };
  return [
    [...blocks.slice(0, best.block), head],
    [tail, ...blocks.slice(best.block + 1)],
  ] as [RichText, RichText];
}
