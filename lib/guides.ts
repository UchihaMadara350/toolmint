// Guides catalogue — original SEO articles, one per slug.
export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  toolLink?: string;
}

export interface Guide {
  slug: string;
  navTitle: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  intro: string[];
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
  relatedTools: string[];
}

export const guides: Guide[] = [
  {
    slug: "home-loan-emi-india",
    navTitle: "Home Loan EMI Guide",
    title: "Home Loan EMI Calculator India: How EMI Works in 2026",
    description: "Learn how home loan EMI is calculated in India: the formula, a worked ₹50 lakh example, and how tenure, rate and prepayment change your EMI. Free tool inside.",
    keywords: ["home loan emi calculator india", "home loan emi formula", "how to calculate home loan emi", "home loan prepayment india", "home loan tenure vs emi"],
    h1: "How to Calculate Your Home Loan EMI in India",
    intro: ["Buying a home in India almost always means taking a loan, and the first question every borrower asks is simple: how much will I pay every month? That monthly amount is your EMI — equated monthly instalment — and it decides not just your budget for the next 20 years, but how much interest you hand over to the bank in total.", "In this guide we break down the home loan EMI formula in plain language, walk through a realistic worked example of a ₹50 lakh loan at 8.5% for 20 years, and show how changing the tenure, the interest rate, or making a prepayment shifts your EMI and your total cost."],
    sections: [
      {
        heading: "How the home loan EMI formula works",
        paragraphs: ["The EMI formula used by every bank and housing finance company in India is: E = P × r × (1 + r)^n / ((1 + r)^n − 1). Here, P is the loan amount, r is the monthly interest rate (annual rate divided by 12), and n is the number of monthly instalments. Once these three inputs are fixed, the EMI never changes — every rupee you pay each month is simply split between interest and principal differently over time.", "In the early years, most of your EMI goes toward interest because the outstanding principal is large. As the principal shrinks, the interest portion falls and more of each instalment eats into the principal. This is called the amortisation schedule, and it explains why making a part-prepayment early in the loan saves far more interest than the same prepayment made in year 15."],
        toolLink: "emi-calculator",
      },
      {
        heading: "Worked example: ₹50 lakh at 8.5% for 20 years",
        paragraphs: ["Let us plug in real numbers. P = ₹50,00,000, annual rate 8.5%, so r = 0.085 / 12 = 0.007083, and n = 20 × 12 = 240 months. Feeding these into the formula gives an EMI of about ₹43,400 per month (the precise figure is ₹43,391). Over 240 instalments you pay roughly ₹1.04 crore in total, which means the bank collects about ₹54.1 lakh in interest — more than the original loan amount itself.", "Notice what this tells you. A small change in the interest rate ripples across the whole 20 years. If your rate were 9% instead of 8.5%, the EMI would rise to roughly ₹44,986 — about ₹1,600 more every month, or ₹3.8 lakh extra over the loan. That is why borrowers in India fight for even a 0.25% lower rate, and why you should always check the rate type: floating rates can move with the market, while fixed rates lock you in."],
      },
      {
        heading: "How tenure and interest rate change your EMI",
        paragraphs: ["Tenure is the other big lever. Shortening the ₹50 lakh loan from 20 years to 15 years raises the EMI to about ₹49,240 per month — a jump of roughly ₹5,850 — but cuts total interest from ₹54.1 lakh to about ₹38.6 lakh. Stretching the loan to 25 years drops the EMI to around ₹40,270 but pushes total interest to about ₹70.8 lakh. A longer tenure buys a lighter monthly bill at the cost of a much heavier lifetime bill.", "As a rule of thumb for Indian borrowers: choose the shortest tenure whose EMI still fits comfortably within 30 to 40 percent of your monthly income, after keeping an emergency buffer of 6 months of expenses. Banks will happily offer you 25 or 30 years because they earn more interest — an approval letter showing a lower EMI is not the same as a cheaper loan."],
      },
      {
        heading: "How prepayment slashes your total interest",
        paragraphs: ["A part-prepayment of ₹5 lakh in year 3 of the ₹50 lakh loan, kept at the same EMI, wipes out roughly 40 months from the end of the loan and saves several lakhs in interest. Prepaying early matters because interest compounds on the outstanding balance: every rupee of principal repaid in year 3 avoids interest for the remaining 17 years.", "Most Indian banks allow prepayment on floating-rate home loans with zero penalty under RBI guidelines, but always confirm the charges in writing before you commit. A practical strategy many borrowers follow is diverting bonuses, salary hikes, and maturity payouts straight into prepayments — and modelling the effect on the remaining tenure before deciding how much to prepay."],
        toolLink: "emi-calculator",
      },
      {
        heading: "Quick tips before you take a home loan",
        paragraphs: ["One last habit that saves lakhs: re-run the numbers every time something changes — a rate reset, a salary hike, a bonus payout. An EMI calculator turns a vague feeling into an exact figure, so you can decide in minutes whether refinancing, prepaying, or switching banks is worth the paperwork."],
        bullets: ["Compare the total interest, not just the EMI — a longer loan can cost 40 percent more over its life.", "Check whether the rate is floating or fixed, and ask about reset clauses before signing.", "Add stamp duty, registration, and processing fees to your cost sheet; banks lend on the property value, not these charges.", "Keep your credit score above 750 for the best rate slab — even half a percent matters."],
      },
    ],
    faqs: [
      { question: "How is home loan EMI calculated in India?", answer: "Banks use the formula E = P × r × (1 + r)^n / ((1 + r)^n − 1), where P is the loan amount, r is the monthly interest rate, and n is the number of monthly instalments. Each EMI is then split into interest and principal as per the amortisation schedule, with the interest share falling over time." },
      { question: "What is the EMI for a ₹50 lakh home loan at 8.5% for 20 years?", answer: "The EMI works out to about ₹43,391 per month. Over 240 months you would repay roughly ₹1.04 crore in total, of which about ₹54.1 lakh is interest. Even a 0.5% higher rate would add close to ₹3.8 lakh to your total cost." },
      { question: "Does prepaying a home loan reduce EMI or tenure?", answer: "You can usually choose. Reducing the tenure while keeping the same EMI saves the most interest, because the loan ends sooner. Reducing the EMI instead keeps your monthly burden lighter but saves less. Prepaying early in the loan gives the biggest saving either way." },
      { question: "Is it better to take a longer tenure with a lower EMI?", answer: "It depends on your cash flow. A longer tenure lowers the monthly EMI but sharply raises total interest — for a ₹50 lakh loan at 8.5%, going from 20 to 25 years adds roughly ₹16.7 lakh in interest. Pick the shortest tenure whose EMI fits within 30 to 40 percent of your monthly income." },
    ],
    relatedTools: ["emi-calculator", "sip-calculator", "percentage-calculator"],
  },
  {
    slug: "sip-vs-lump-sum",
    navTitle: "SIP vs Lump Sum",
    title: "SIP vs Lump Sum: Which Grows Your Money More in India?",
    description: "SIP vs lump sum explained with a ₹12 lakh comparison over 10 years. Learn how rupee-cost averaging works and which approach suits your income and temperament.",
    keywords: ["sip vs lump sum", "sip vs lumpsum which is better", "rupee cost averaging", "sip investment india", "lump sum mutual fund india"],
    h1: "SIP vs Lump Sum: Which One Grows Your Money More?",
    intro: ["You have ₹12 lakh to invest and two doors in front of you: put the whole amount into a mutual fund today, or drip it in as a monthly SIP. Both roads can build serious wealth, but they behave very differently when markets swing — and the wrong choice for your temperament can cost you more than any fee.", "This guide explains SIP and lump-sum investing in plain terms, compares them with the same ₹12 lakh over the same 10-year period, unpacks rupee-cost averaging, and helps you pick the approach that fits your money situation. All figures are illustrative estimates to build understanding, not financial advice."],
    sections: [
      {
        heading: "What is a SIP?",
        paragraphs: ["SIP, or systematic investment plan, means investing a fixed amount — say ₹10,000 — into a mutual fund every month on a set date. Each instalment buys units at that day's NAV, so you automatically buy more units when markets fall and fewer when they rise. Over years, this smooths your average purchase price and, more importantly, turns investing into a habit that survives market panic.", "The trade-off is pace: your money does not all start compounding on day one. Only the first instalment works for the full period; the last one barely gets started. So in a steadily rising market, a SIP usually trails the same total amount invested as a lump sum from day one."],
        toolLink: "sip-calculator",
      },
      {
        heading: "What is lump-sum investing?",
        paragraphs: ["A lump-sum investment puts the entire amount to work at once — ₹12 lakh into a fund today, compounding from the very first day. If markets rise over your holding period, the lump sum almost always wins because every rupee had maximum time in the market. The logic is simple: time in the market beats timing the market.", "The risk is concentration in time. Invest the full amount just before a 20% correction and you watch your capital bleed for months, with no fresh purchases at lower prices to average it out. Lump sums demand a strong stomach and, ideally, a long horizon of 7 to 10 years to ride out a badly timed entry."],
      },
      {
        heading: "A ₹12 lakh comparison over 10 years",
        paragraphs: ["Assume a 12% annual return, compounded, for 10 years. A ₹12 lakh lump sum grows to roughly ₹37.3 lakh — your money more than triples, with growth of about ₹25.3 lakh. A SIP of ₹10,000 per month (₹12 lakh total, the same capital) grows to about ₹23.2 lakh at the same return, a gain of roughly ₹11.2 lakh. Same total money in, very different outcomes — because the lump sum's rupees worked for the full decade.", "Now flip the scenario: suppose the market crashes 15% in year one. The lump sum falls to about ₹10.2 lakh before recovering, and many investors sell in panic. The SIP investor keeps buying through the crash, picking up cheap units, and ends the decade with a better average cost. This is why the real-world winner is often decided by behaviour, not arithmetic."],
      },
      {
        heading: "Rupee-cost averaging: the SIP's real edge",
        paragraphs: ["Rupee-cost averaging is the quiet engine of a SIP. When the NAV is ₹100, your ₹10,000 buys 100 units; when it drops to ₹80, the same ₹10,000 buys 125 units. Across a volatile decade, your average cost per unit lands below the simple average of prices — and you never needed to predict a single market move. It is discipline outsourcing: the plan decides, not your mood.", "Averaging helps most when markets are choppy and helps least when they rise in a straight line. There is also a hybrid worth knowing: keep a lump sum in a liquid fund and run an STP (systematic transfer plan) into equity — the full amount stays committed while you get averaging too. For Indian investors, SIPs also pair naturally with ELSS funds if you want Section 80C tax saving."],
        toolLink: "sip-calculator",
      },
      {
        heading: "Which one suits you?",
        paragraphs: ["The honest answer is that the best option is the one you will actually stick with. An SIP you continue for 10 years beats a lump sum you redeem in panic in year 2, every single time. Start with what lets you sleep at night, automate it, and review once a year."],
        bullets: ["Choose SIP if: your income is monthly, you have never invested in equity before, or market swings make you anxious.", "Choose lump sum if: you have idle cash, a 7 to 10 year horizon, and can stomach a 20% drawdown without touching it.", "Consider both: invest half now and SIP the rest — or park cash in a liquid fund and STP it in over 6 to 12 months."],
      },
    ],
    faqs: [
      { question: "Which gives higher returns, SIP or lump sum?", answer: "In steadily rising markets the lump sum usually wins, because the full amount compounds from day one. In choppy or falling markets the SIP often wins on behaviour, since you buy through dips and avoid panic selling. The deciding factor is frequently the investor's discipline, not the maths." },
      { question: "What is rupee-cost averaging?", answer: "It is the automatic effect of investing a fixed amount regularly: when prices are low your money buys more units, and when prices are high it buys fewer. Over time your average cost per unit ends up below the average market price, without you having to time anything." },
      { question: "Can I do both SIP and lump sum?", answer: "Yes, and many investors do. A common approach is investing a lump sum into a liquid or arbitrage fund and then using an STP to move it into equity over 6 to 12 months. You can also run a regular SIP alongside while keeping a lump sum invested." },
      { question: "Is a 12% return guaranteed in mutual funds?", answer: "No. Equity mutual fund returns vary with market conditions and are never guaranteed; 12% is only used here as an illustration. Past performance does not predict future returns. These examples are for education only and are not financial advice — consider consulting a registered investment adviser for personal decisions." },
    ],
    relatedTools: ["sip-calculator", "emi-calculator", "percentage-calculator"],
  },
  {
    slug: "compress-images-without-losing-quality",
    navTitle: "Compress Images Guide",
    title: "Compress Images Without Losing Quality: Practical Guide",
    description: "Learn how to compress images without losing quality: the 60-80 quality sweet spot, JPG vs PNG vs WebP, and why resizing matters too. Free tool inside.",
    keywords: ["compress images without losing quality", "reduce image file size", "jpg vs png vs webp", "image quality settings", "resize vs compress image"],
    h1: "How to Compress Images Without Losing Quality",
    intro: ["A phone photo that is 8 MB will not load faster or look better on your website than the same photo at 300 KB — it will just eat bandwidth, slow your page, and burn mobile data. Image compression shrinks file sizes dramatically, and done right, nobody can see the difference.", "This guide explains how lossy and lossless compression work, the quality settings that keep photos sharp, when to pick JPG, PNG, or WebP, and why resizing matters as much as compressing. Everything below works right in your browser — no software to install."],
    sections: [
      {
        heading: "Why compression works without hurting what you see",
        paragraphs: ["Digital photos carry far more data than your eyes can use. Lossy compression (JPEG, WebP) throws away detail your vision barely registers — subtle colour gradients and fine high-frequency noise — and keeps the structure your brain reads as sharp. Lossless compression (PNG) instead repackages the exact same pixels more efficiently, like a zip file. The first gives 5 to 10 times smaller files; the second gives 20 to 50 percent smaller files with zero change.", "The key insight is that there is a cliff, not a slope. Dropping JPEG quality from 100 to 80 typically cuts the file to a quarter of its size with no visible change. Going from 80 to 60 saves a bit more but starts smearing textures. Somewhere between 60 and 80 sits the sweet spot for nearly every photo."],
      },
      {
        heading: "Quality settings: the 60 to 80 sweet spot",
        paragraphs: ["For photographs, start at quality 80 and compare with the original at full zoom on faces, text edges, and skies. If it looks identical — and it usually does — try 70, then 60. Most web images land happily at 70 to 75, shrinking a 6 MB camera photo to 400 to 700 KB. Below 50, banding appears in skies and blocky artefacts creep around sharp edges.", "For screenshots, logos, and anything with crisp text or flat colour, the quality rules change: use PNG (lossless) or WebP lossless instead. JPEG smears sharp edges even at high quality, which is why text in a compressed JPG looks fuzzy while the same image as PNG stays razor sharp."],
        toolLink: "image-compressor",
      },
      {
        heading: "JPG vs PNG vs WebP: pick the right format",
        paragraphs: ["Choosing the format is half the battle, and the wrong format can double your file size for no benefit. Photos compress best as WebP or JPG; graphics with text, logos, or transparency belong in PNG or WebP lossless. Converting an old JPG to PNG does not improve quality — it only inflates the file — because the detail JPEG threw away is gone forever. Always compress from the highest-quality original you have."],
        bullets: ["JPG: best for photographs; small files, but lossy and no transparency.", "PNG: best for graphics, logos, screenshots, and anything needing transparency; exact pixels, bigger files.", "WebP: the modern all-rounder — 25 to 35 percent smaller than JPG at the same visual quality, with transparency and animation support; readable by all modern browsers."],
      },
      {
        heading: "Resizing vs compressing: do both",
        paragraphs: ["Compression is only half the job. A 4000-pixel-wide photo displayed at 800 pixels is carrying far more pixels than the screen shows. Resizing it to 1200 to 1600 pixels wide first, then compressing, routinely beats compressing the full-size original by another 50 to 70 percent. Always resize before compressing, and keep one full-resolution master copy for print or future use.", "For Indian audiences this matters twice over: most visitors browse on mobile data, and Google uses page speed as a ranking signal. A product page with ten 5 MB images loads in agony on a 4G connection in a small town; the same page with ten 150 KB WebP images feels instant. Faster pages rank better and convert better."],
      },
      {
        heading: "A quick compression workflow",
        paragraphs: ["The whole process takes under a minute per image in a browser tool, and batch-processing a folder of photos is barely longer. Your visitors on slow connections will feel the difference immediately — and so will your hosting bill."],
        bullets: ["Start from the original, full-quality file — never recompress an already-compressed copy.", "Resize to the display size you actually need (add a little margin for retina screens, e.g. twice the CSS size).", "Choose the format: WebP for photos, PNG for graphics with text or transparency.", "Set quality around 75, export, and zoom-check faces, text, and gradients.", "If it looks clean, nudge quality down toward 65 and compare again."],
        toolLink: "image-compressor",
      },
    ],
    faqs: [
      { question: "Will compressing an image reduce its quality?", answer: "Not visibly, if you stay in the right range. Photos compressed at quality 60 to 80 (JPEG or WebP) look identical to the original for normal viewing while shrinking to a fraction of the file size. Quality loss only becomes visible when you push quality too low, typically below 50." },
      { question: "Should I use JPG or WebP for my website?", answer: "WebP for photos, in most cases. It produces files 25 to 35 percent smaller than JPG at the same visual quality and supports transparency. All modern browsers read WebP, so compatibility is no longer a concern. Use JPG only if you need to support very old systems." },
      { question: "Can I compress an image without losing transparency?", answer: "Yes. Use PNG (lossless) or WebP in lossless mode — both preserve the alpha channel exactly. Avoid JPEG for transparent graphics because JPEG does not support transparency at all and will flatten your image onto a solid background." },
      { question: "Does resizing an image hurt its quality?", answer: "Downsizing to the size you actually display does not visibly hurt quality — the extra pixels were never shown anyway. Upscaling beyond the original size is what causes blur, so always keep the full-resolution master and only ever shrink copies of it." },
    ],
    relatedTools: ["image-compressor", "qr-code-generator", "unit-converter"],
  },
];
export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
