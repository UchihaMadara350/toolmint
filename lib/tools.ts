export interface ToolDef {
  slug: string;
  name: string;
  shortDescription: string;
  keywords: string[];
}

export const tools: ToolDef[] = [
  {
    slug: "emi-calculator",
    name: "EMI Calculator",
    shortDescription:
      "Calculate your monthly loan EMI, total interest and total payment for home, car or personal loans.",
    keywords: ["emi calculator", "loan emi calculator", "home loan emi", "car loan emi"],
  },
  {
    slug: "sip-calculator",
    name: "SIP Calculator",
    shortDescription:
      "Estimate how your monthly mutual fund SIP can grow — invested amount, gains and total value.",
    keywords: ["sip calculator", "mutual fund sip returns", "sip investment calculator"],
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    shortDescription:
      "Find your exact age in years, months and days from your date of birth — or at any date.",
    keywords: ["age calculator", "calculate age from date of birth", "how old am i"],
  },
  {
    slug: "word-counter",
    name: "Word Counter",
    shortDescription:
      "Count words, characters, sentences and paragraphs instantly, plus estimated reading time.",
    keywords: ["word counter", "character counter", "count words online"],
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    shortDescription:
      "Find X% of Y, what percent one number is of another, and percentage increase or decrease.",
    keywords: ["percentage calculator", "percent of", "percentage increase calculator"],
  },
  {
    slug: "bmi-calculator",
    name: "BMI Calculator",
    shortDescription:
      "Calculate your Body Mass Index from height and weight and see which category you fall in.",
    keywords: ["bmi calculator", "body mass index", "calculate bmi"],
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    shortDescription:
      "Create strong, random passwords with custom length, symbols and numbers — generated in your browser.",
    keywords: ["password generator", "strong password generator", "random password"],
  },
  {
    slug: "case-converter",
    name: "Case Converter",
    shortDescription:
      "Convert text to UPPERCASE, lowercase, Title Case or Sentence case with one click.",
    keywords: ["case converter", "uppercase to lowercase", "title case converter"],
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    shortDescription:
      "Turn any text or URL into a scannable QR code image and download it as PNG.",
    keywords: ["qr code generator", "free qr code", "create qr code online", "qr code maker"],
  },
  {
    slug: "image-compressor",
    name: "Image Compressor",
    shortDescription:
      "Shrink JPG, PNG and WebP photos right in your browser — adjust quality and download.",
    keywords: ["image compressor", "compress image online", "reduce photo size", "compress jpg"],
  },
  {
    slug: "json-formatter",
    name: "JSON Formatter",
    shortDescription:
      "Validate, pretty-print and minify JSON, with exact line numbers for syntax errors.",
    keywords: ["json formatter", "json validator", "format json online", "json minifier"],
  },
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    shortDescription:
      "Generate one or bulk-generate up to 50 random version-4 UUIDs with one click.",
    keywords: ["uuid generator", "guid generator", "generate uuid online", "random uuid v4"],
  },
  {
    slug: "unit-converter",
    name: "Unit Converter",
    shortDescription:
      "Convert length, weight, temperature and data storage units instantly — metric and imperial.",
    keywords: ["unit converter", "km to miles", "kg to pounds", "celsius to fahrenheit"],
  },
  {
    slug: "base64-encoder",
    name: "Base64 Encoder",
    shortDescription:
      "Encode text to Base64 and decode it back, with full Unicode support — live as you type.",
    keywords: ["base64 encoder", "base64 decoder", "encode base64 online", "decode base64"],
  },
  {
    slug: "color-converter",
    name: "Color Converter",
    shortDescription:
      "Convert between HEX, RGB and HSL with a live preview, plus WCAG contrast checking.",
    keywords: ["color converter", "hex to rgb", "rgb to hsl", "contrast ratio checker"],
  },
  {
    slug: "markdown-preview",
    name: "Markdown Preview",
    shortDescription:
      "Live Markdown editor — type on the left, see rendered output on the right, copy the HTML.",
    keywords: ["markdown preview", "markdown editor online", "live markdown", "markdown to html"],
  },
  {
    slug: "gst-calculator",
    name: "GST Calculator",
    shortDescription:
      "India GST calculator: add or extract 5/12/18/28% GST and see the CGST + SGST split instantly.",
    keywords: ["gst calculator", "gst calculator india", "calculate gst", "cgst sgst calculator", "gst inclusive exclusive"],
  },
  {
    slug: "compound-interest-calculator",
    name: "Compound Interest Calculator",
    shortDescription:
      "See how your money grows with compounding — final value, interest earned and a year-by-year table.",
    keywords: ["compound interest calculator", "compound interest", "fd calculator", "compound growth calculator"],
  },
  {
    slug: "bmr-tdee-calculator",
    name: "BMR & TDEE Calculator",
    shortDescription:
      "Calculate your BMR (Mifflin-St Jeor), daily calorie burn and targets for losing or gaining weight.",
    keywords: ["bmr calculator", "tdee calculator", "calorie calculator", "mifflin st jeor", "daily calorie needs"],
  },
  {
    slug: "typing-speed-test",
    name: "Typing Speed Test",
    shortDescription:
      "Timed typing test with live WPM and accuracy scoring — 30, 60 or 120 seconds.",
    keywords: ["typing speed test", "typing test", "wpm test", "typing accuracy test", "online typing test"],
  },
  {
    slug: "pomodoro-timer",
    name: "Pomodoro Timer",
    shortDescription:
      "Configurable Pomodoro focus timer with breaks, session counter and a gentle chime.",
    keywords: ["pomodoro timer", "pomodoro technique timer", "focus timer", "study timer", "25 minute timer"],
  },
  {
    slug: "hash-generator",
    name: "Hash Generator",
    shortDescription:
      "Generate SHA-256 and MD5 hashes of any text instantly — right in your browser, nothing uploaded.",
    keywords: ["hash generator", "sha256 generator", "md5 generator", "sha256 online", "md5 hash online"],
  },
  {
    slug: "url-encoder-decoder",
    name: "URL Encoder / Decoder",
    shortDescription:
      "Percent-encode or decode URLs and components — handles Unicode, spaces and special characters.",
    keywords: ["url encoder", "url decoder", "percent encoding", "encode url online", "decode url"],
  },
  {
    slug: "jwt-decoder",
    name: "JWT Decoder",
    shortDescription:
      "Decode any JWT to inspect its header and payload claims. Signature is never verified.",
    keywords: ["jwt decoder", "decode jwt", "jwt debugger", "jwt token decoder", "jwt.io alternative"],
  },
  {
    slug: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    shortDescription:
      "Generate placeholder text by paragraphs, sentences or exact word count — one-click copy.",
    keywords: ["lorem ipsum generator", "placeholder text generator", "dummy text generator", "lorem ipsum"],
  },
  {
    slug: "regex-tester",
    name: "Regex Tester",
    shortDescription:
      "Test regular expressions live: match highlighting, flags, capture groups and match details.",
    keywords: ["regex tester", "regular expression tester", "regex debugger", "test regex online", "regex101 alternative"],
  },
  {
    slug: "discount-calculator",
    name: "Discount Calculator",
    shortDescription:
      "Work out the final price after % off — including stacked coupon offers — and how much you really save.",
    keywords: ["discount calculator", "percent off calculator", "sale price calculator", "discount percentage"],
  },
  {
    slug: "fd-calculator",
    name: "FD Calculator",
    shortDescription:
      "Fixed deposit maturity calculator for Indian banks: deposit, rate and tenure in — maturity amount and interest out.",
    keywords: ["fd calculator", "fixed deposit calculator", "fd maturity calculator", "fd interest calculator india"],
  },
  {
    slug: "ppf-calculator",
    name: "PPF Calculator",
    shortDescription:
      "Project your Public Provident Fund: yearly deposit up to ₹1.5 lakh, tax-free interest and maturity value with a year table.",
    keywords: ["ppf calculator", "ppf maturity calculator", "public provident fund calculator", "ppf interest calculator"],
  },
  {
    slug: "hra-calculator",
    name: "HRA Calculator",
    shortDescription:
      "Calculate your HRA tax exemption under the old regime — metro and non-metro — from basic, HRA and rent paid.",
    keywords: ["hra calculator", "hra exemption calculator", "hra tax exemption", "house rent allowance calculator"],
  },
  {
    slug: "date-calculator",
    name: "Date Calculator",
    shortDescription:
      "Days between two dates (with business days), or add and subtract days, weeks, months and years from any date.",
    keywords: ["date calculator", "days between dates", "add days to date", "business days calculator"],
  },
  {
    slug: "diff-checker",
    name: "Diff Checker",
    shortDescription:
      "Compare two texts line by line and see exactly what was added, removed or left unchanged — highlighted instantly.",
    keywords: ["diff checker", "text compare", "compare two texts online", "diff tool online"],
  },
  {
    slug: "stopwatch-timer",
    name: "Stopwatch & Timer",
    shortDescription:
      "Online stopwatch with lap times plus a countdown timer with presets and a beep when time is up.",
    keywords: ["stopwatch online", "online timer", "countdown timer", "stopwatch with laps"],
  },
  {
    slug: "random-number-generator",
    name: "Random Number Generator",
    shortDescription:
      "Generate truly random numbers in any range — one or up to 1,000, with a no-repeats mode for draws.",
    keywords: ["random number generator", "random number picker", "number generator", "lottery number generator"],
  },
  {
    slug: "name-picker",
    name: "Random Name Picker",
    shortDescription:
      "Paste a list of names and pick a fair random winner — with a no-repeat-winners mode and list shuffling.",
    keywords: ["random name picker", "name picker wheel", "pick a name random", "random winner picker"],
  },
  {
    slug: "number-to-words",
    name: "Number to Words",
    shortDescription:
      "Convert numbers to words in the Indian system (lakh, crore) — with ready-to-copy cheque format.",
    keywords: ["number to words", "number in words", "amount in words cheque", "lakh crore in words"],
  },
  {
    slug: "whatsapp-link-generator",
    name: "WhatsApp Link Generator",
    shortDescription:
      "Create a wa.me click-to-chat link with a pre-filled message for your shop, bio or website — no number saving needed.",
    keywords: ["whatsapp link generator", "wa.me link generator", "whatsapp chat link", "click to chat whatsapp"],
  },
  {
    slug: "slug-generator",
    name: "Slug Generator",
    shortDescription:
      "Turn titles into clean SEO-friendly URL slugs — hyphen or underscore, single or bulk, one-click copy.",
    keywords: ["slug generator", "url slug generator", "seo slug", "permalink generator"],
  },
];


export function getTool(slug: string): ToolDef | undefined {
  return tools.find((t) => t.slug === slug);
}
