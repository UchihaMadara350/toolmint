import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { discount, fdMaturity, ppfProjection, hraExemption } from "../lib/finance-extra";
import { dateDiff, addToDate, parseISODate, toISODate } from "../lib/date-tools";
import { slugify, numberToWordsIndian, whatsappLink, diffLines } from "../lib/text-tools";
import { randomInts, shuffled, pickRandom, formatStopwatch } from "../lib/random-tools";
import { sanitizeHtml } from "../lib/markdown-sanitize";

describe("discount", () => {
  it("40% off 1999", () => {
    const r = discount(1999, 40);
    assert.ok(Math.abs(r.finalPrice - 1199.4) < 1e-9);
    assert.ok(Math.abs(r.effectivePct - 40) < 1e-9);
  });
  it("stacked 40% + 10% = 46% effective, not 50%", () => {
    const r = discount(1000, 40, 10);
    assert.equal(r.finalPrice, 540);
    assert.ok(Math.abs(r.effectivePct - 46) < 1e-9);
  });
  it("100% off is free", () => {
    assert.equal(discount(500, 100).finalPrice, 0);
  });
});

describe("fdMaturity", () => {
  it("quarterly compounding beats yearly at same rate", () => {
    assert.ok(fdMaturity(100000, 7, 5, 4).maturity > fdMaturity(100000, 7, 5, 1).maturity);
  });
  it("zero rate returns principal", () => {
    assert.equal(fdMaturity(50000, 0, 3).maturity, 50000);
  });
  it("known value: 1L at 7% quarterly 5y ≈ 141,478", () => {
    assert.ok(Math.abs(fdMaturity(100000, 7, 5, 4).maturity - 141478) < 5);
  });
});

describe("ppfProjection", () => {
  it("1.5L/yr at 7.1% for 15y deposits 22.5L, maturity ≈ 40.68L", () => {
    const r = ppfProjection(150000, 7.1, 15);
    assert.equal(r.totalDeposited, 2250000);
    assert.ok(Math.abs(r.maturity - 4068209) < 2000, `got ${r.maturity}`);
    assert.equal(r.yearly.length, 15);
  });
  it("zero rate: maturity equals deposits", () => {
    assert.equal(ppfProjection(100000, 0, 15).maturity, 1500000);
  });
});

describe("hraExemption", () => {
  it("rent-minus-10% limit binds", () => {
    const r = hraExemption(600000, 300000, 240000, true);
    assert.equal(r.exemption, 180000);
    assert.equal(r.taxableHra, 120000);
  });
  it("non-metro 40% limit binds when rent is high", () => {
    const r = hraExemption(600000, 300000, 480000, false);
    assert.equal(r.exemption, 240000);
  });
  it("no rent paid means no exemption", () => {
    assert.equal(hraExemption(600000, 300000, 0, true).exemption, 0);
  });
});

describe("date tools", () => {
  it("diff counts total and business days", () => {
    // Mon 2026-01-05 to Mon 2026-01-12: 7 days, 5 business days after start
    const d = dateDiff(parseISODate("2026-01-05")!, parseISODate("2026-01-12")!);
    assert.equal(d.totalDays, 7);
    assert.equal(d.businessDays, 5);
    assert.equal(d.reversed, false);
  });
  it("reversed dates flagged, same magnitude", () => {
    const d = dateDiff(parseISODate("2026-01-12")!, parseISODate("2026-01-05")!);
    assert.equal(d.totalDays, 7);
    assert.equal(d.reversed, true);
  });
  it("calendar breakdown across year boundary", () => {
    const d = dateDiff(parseISODate("2024-02-29")!, parseISODate("2025-03-01")!);
    assert.deepEqual([d.years, d.months, d.days], [1, 0, 1]);
  });
  it("adding a month clamps to Feb 28/29", () => {
    assert.equal(toISODate(addToDate(parseISODate("2026-01-31")!, 1, "months")), "2026-02-28");
    assert.equal(toISODate(addToDate(parseISODate("2024-01-31")!, 1, "months")), "2024-02-29");
  });
  it("add/subtract days and weeks", () => {
    assert.equal(toISODate(addToDate(parseISODate("2026-12-26")!, 90, "days")), "2027-03-26");
    assert.equal(toISODate(addToDate(parseISODate("2026-12-26")!, -2, "weeks")), "2026-12-12");
  });
  it("rejects impossible dates", () => {
    assert.equal(parseISODate("2026-02-30"), null);
    assert.equal(parseISODate("26-12-2026"), null);
  });
});

describe("slugify", () => {
  it("basic title", () => {
    assert.equal(slugify("10 Best Street Foods in Delhi! (2026 Guide)"), "10-best-street-foods-in-delhi-2026-guide");
  });
  it("strips accents and apostrophes", () => {
    assert.equal(slugify("Café Owner's Guide"), "cafe-owners-guide");
  });
  it("underscore separator", () => {
    assert.equal(slugify("Hello World", "_"), "hello_world");
  });
});

describe("numberToWordsIndian", () => {
  it("lakh and crore", () => {
    assert.equal(numberToWordsIndian(100000), "One Lakh");
    assert.equal(numberToWordsIndian(10000000), "One Crore");
    assert.equal(
      numberToWordsIndian(1234567),
      "Twelve Lakh Thirty Four Thousand Five Hundred Sixty Seven"
    );
  });
  it("paise and zero", () => {
    assert.equal(numberToWordsIndian(1250.5), "One Thousand Two Hundred Fifty and Fifty Paise");
    assert.equal(numberToWordsIndian(0), "Zero");
  });
  it("thousands of crores recurse", () => {
    assert.equal(numberToWordsIndian(123400000000), "Twelve Thousand Three Hundred Forty Crore");
  });
});

describe("whatsappLink", () => {
  it("10-digit Indian number gets +91", () => {
    assert.equal(whatsappLink("98765 43210", ""), "https://wa.me/919876543210");
  });
  it("message is encoded", () => {
    assert.equal(
      whatsappLink("+91 98765 43210", "Hi there!"),
      "https://wa.me/919876543210?text=Hi%20there!"
    );
  });
  it("leading zero handled, junk rejected", () => {
    assert.equal(whatsappLink("09876543210", ""), "https://wa.me/919876543210");
    assert.equal(whatsappLink("12345", ""), null);
    assert.equal(whatsappLink("", ""), null);
  });
});

describe("diffLines", () => {
  it("identical texts are all same", () => {
    const d = diffLines("a\nb", "a\nb")!;
    assert.ok(d.every((l) => l.type === "same"));
  });
  it("added and removed detected", () => {
    const d = diffLines("a\nb\nc", "a\nx\nc\nd")!;
    assert.deepEqual(
      d.map((l) => `${l.type}:${l.text}`),
      ["same:a", "removed:b", "added:x", "same:c", "added:d"]
    );
  });
  it("empty original means everything added", () => {
    const d = diffLines("", "a\nb")!;
    assert.ok(d.every((l) => l.type === "added"));
  });
  it("over the line limit returns null", () => {
    assert.equal(diffLines("x\n".repeat(2000), "x"), null);
  });
});

describe("random tools", () => {
  it("randomInts stays in range", () => {
    const rs = randomInts(5, 10, 200, false);
    assert.equal(rs.length, 200);
    assert.ok(rs.every((r) => r >= 5 && r <= 10));
  });
  it("unique mode has no repeats and caps at range size", () => {
    const rs = randomInts(1, 6, 6, true);
    assert.equal(new Set(rs).size, 6);
    assert.equal(randomInts(1, 3, 99, true).length, 3);
  });
  it("shuffled is a permutation; pickRandom returns a member", () => {
    const items = [1, 2, 3, 4, 5];
    assert.deepEqual([...shuffled(items)].sort(), items);
    assert.ok(items.includes(pickRandom(items)!));
    assert.equal(pickRandom([]), null);
  });
  it("formatStopwatch", () => {
    assert.equal(formatStopwatch(0), "00:00.00");
    assert.equal(formatStopwatch(75456), "01:15.45");
    assert.equal(formatStopwatch(3661000), "1:01:01.00");
  });
});

describe("sanitizeHtml", () => {
  it("strips script tags and event handlers", () => {
    const out = sanitizeHtml('<p onclick="evil()">hi</p><script>alert(1)</script>');
    assert.ok(!out.includes("script"));
    assert.ok(!out.includes("onclick"));
    assert.ok(out.includes("hi"));
  });
  it("neutralises javascript: links, keeps normal links", () => {
    assert.ok(!sanitizeHtml('<a href="javascript:alert(1)">x</a>').includes("javascript:"));
    assert.ok(sanitizeHtml('<a href="https://example.com">x</a>').includes("https://example.com"));
  });
  it("strips iframes and inline styles", () => {
    const out = sanitizeHtml('<iframe src="https://evil.example"></iframe><p style="color:red">y</p>');
    assert.ok(!out.includes("iframe"));
    assert.ok(!out.includes("style="));
  });
});
