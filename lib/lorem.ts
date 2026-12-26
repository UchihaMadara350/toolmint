/** Lorem ipsum text generation — paragraphs, sentences, or exact word counts. */

const LOREM_WORDS = (
  "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et " +
  "dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea " +
  "commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur " +
  "excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum " +
  "perspiciatis unde omnis iste natus error voluptatem accusantium doloremque laudantium totam rem aperiam " +
  "eaque ab illo inventore veritatis quasi architecto beatae vitae dicta explicabo nemo enim ipsam quia " +
  "voluptas sit aspernatur aut odit fugit consequuntur magni dolores eos ratione sequi nesciunt neque porro " +
  "quisquam dolorem numquam eius modi tempora incidunt magnam quaerat"
).split(" ");

export type LoremMode = "paragraphs" | "sentences" | "words";

function randInt(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function makeSentence(): string {
  const wordCount = randInt(6, 14);
  const words: string[] = [];
  for (let i = 0; i < wordCount; i++) {
    words.push(LOREM_WORDS[randInt(0, LOREM_WORDS.length - 1)]);
  }
  const sentence = words.join(" ");
  return sentence.charAt(0).toUpperCase() + sentence.slice(1) + ".";
}

export function generateSentences(count: number): string[] {
  const out: string[] = [];
  for (let i = 0; i < count; i++) out.push(makeSentence());
  return out;
}

export function generateParagraphs(count: number): string[] {
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const sentences = randInt(4, 7);
    out.push(generateSentences(sentences).join(" "));
  }
  return out;
}

export function generateWords(count: number): string {
  const words: string[] = [];
  for (let i = 0; i < count; i++) {
    words.push(LOREM_WORDS[randInt(0, LOREM_WORDS.length - 1)]);
  }
  const text = words.join(" ");
  return text.charAt(0).toUpperCase() + text.slice(1) + ".";
}

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function generateLorem(mode: LoremMode, count: number): string {
  const n = Math.max(1, Math.min(count, 1000));
  if (mode === "words") return generateWords(n);
  if (mode === "sentences") return generateSentences(n).join(" ");
  return generateParagraphs(n).join("\n\n");
}
