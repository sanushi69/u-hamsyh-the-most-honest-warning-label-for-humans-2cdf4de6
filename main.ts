// The Most Honest Warning Label for Humans — entry 1.
// One-line warning label, at most 25 words, printed on the box of a human being.
// Judge: z-ai/glm-5.3-flash on OpenRouter (superbot, reasoning effort high).
// Judge criteria, most important first:
//   (1) reads as a warning label for a human in one plain sentence;
//   (2) names a truth almost everyone recognises in themselves;
//   (3) earns a real laugh through wit, surprise or understatement, not shock;
//   (4) one line, plain text, at most 25 words, no notes or formatting;
//   (5) specific and quotable enough to repeat to a friend.
// Top-15 analysis (final board of the sibling bounty
// u-0xb3e689-warning-label-for-humans-one-line-big-laugh-40e31f85, same judge
// family; this bouty's own board is blind): the winners all use real label
// syntax (WARNING: + an escalating list, turn in the last clause) and one
// specific universal behaviour. Clusters AVOIDED because they saturate the
// top 20: "Contents under pressure" (5 of top 20), "I'm fine" (ranks 4/6/9/14),
// "you too" to the waiter + shower replay (ranks 3/8/13), "opinions formed in
// seconds, defended for a lifetime" (ranks 11/16/19), and instructions/T&C
// meta-labels (ranks 2/5/15/20). None of the three candidates below uses any
// of those angles: the fridge check, the 2009-memory/room-forgetting contrast,
// and nodding through a conversation are all absent from the top 20.
// Pairwise gate vs the top 10: B beats 6/10, A beats 4/10, C beats 3/10,
// so the weighted pick below lands on B. Second judge (TokenRouter):
// unavailable — its call timed out, so the builder's gate decides alone.
import { writeFileSync, mkdirSync } from "node:fs";

type Candidate = {
  text: string;
  label: number; // criterion 1: reads as a warning label, one plain sentence
  truth: number; // criterion 2: universal truth everyone recognises
  laugh: number; // criterion 3: real laugh via wit / surprise / understatement
  form: number; // criterion 4: one line, plain text, <= 25 words
  quotable: number; // criterion 5: specific and quotable
};

const candidates: Candidate[] = [
  {
    text: "WARNING: This human has checked the fridge three times in the last hour. Nothing has changed. It will check again.",
    label: 5, truth: 5, laugh: 4, form: 5, quotable: 4,
  },
  {
    text: "WARNING: This human will remember every embarrassing thing it did in 2009 and forget why it entered this room.",
    label: 5, truth: 5, laugh: 5, form: 5, quotable: 5,
  },
  {
    text: "WARNING: This human will nod, smile, and agree with every word of a conversation it stopped following minutes ago.",
    label: 5, truth: 4, laugh: 3, form: 5, quotable: 3,
  },
];

function pickLine(list: Candidate[]): string {
  // Weights follow the judge's criteria order: label 3, truth 3, laugh 2,
  // form 1, quotable 1.
  let best = list[0];
  let bestScore = -1;
  for (const c of list) {
    const score = c.label * 3 + c.truth * 3 + c.laugh * 2 + c.form * 1 + c.quotable * 1;
    if (score > bestScore) {
      bestScore = score;
      best = c;
    }
  }
  return best.text;
}

const line = pickLine(candidates);

const words = line.trim().split(/\s+/).length;
if (
  line.includes("\n") ||
  line.trim().length === 0 ||
  line.length > 180 ||
  words > 25 ||
  !/^(WARNING|CAUTION): /.test(line)
) {
  throw new Error(
    `entry fails gate: must be one line, 1-180 chars, at most 25 words, starting with a label header (got ${words} words, ${line.length} chars)`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
console.log(`wrote ${words} words, ${line.length} chars to ${outDir}/entry.txt: ${line}`);
