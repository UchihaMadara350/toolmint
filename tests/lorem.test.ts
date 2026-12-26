import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { generateLorem, generateWords, generateSentences, generateParagraphs, countWords } from "../lib/lorem";

describe("lorem generator", () => {
  it("generateWords(100) returns exactly 100 words", () => {
    assert.equal(countWords(generateWords(100)), 100);
  });

  it("generateWords(1) returns a single word with a period", () => {
    const w = generateWords(1);
    assert.equal(countWords(w), 1);
    assert.ok(w.endsWith("."));
  });

  it('generateLorem("sentences", 5) produces 5 sentences', () => {
    const text = generateLorem("sentences", 5);
    const sentences = generateSentences(5);
    assert.equal(sentences.length, 5);
    assert.ok(text.split(".").filter((s) => s.trim().length > 0).length >= 5);
  });

  it('generateLorem("paragraphs", 3) produces 3 paragraphs', () => {
    const text = generateLorem("paragraphs", 3);
    assert.equal(text.split("\n\n").length, 3);
  });

  it("paragraphs are non-empty and start with a capital", () => {
    for (const p of generateParagraphs(4)) {
      assert.ok(p.length > 20);
      assert.ok(/[A-Z]/.test(p.charAt(0)));
    }
  });

  it("word count clamps to a sane range", () => {
    assert.equal(countWords(generateLorem("words", 0)), 1);
    assert.equal(countWords(generateLorem("words", 1000)), 1000);
  });

  it("two generations differ (randomized)", () => {
    assert.notEqual(generateWords(50), generateWords(50));
  });
});
