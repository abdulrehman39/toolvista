import type { FAQItem } from "@/components/ToolLayout";

export interface ToolDoc {
  guideTitle: string;
  guideParagraphs: string[];
  formulaBox?: {
    title: string;
    expression: string;
    caption: string;
  };
  steps: string[];
  faqs: FAQItem[];
}

export const TOOL_DOCS: Record<string, ToolDoc> = {
  "emi-calculator": {
    guideTitle: "Reducing-Balance vs. Flat-Rate Loan EMI Explained",
    guideParagraphs: [
      "Commercial mortgages, bank auto loans, and personal credit lines typically use the monthly reducing-balance formula, where interest is charged only on the remaining unpaid principal each month. By contrast, dealership installment plans and equipment leasing frequently quote a flat annual rate calculated against the full initial loan amount.",
      "Switching between Reducing Balance and Flat Rate at the top of this calculator lets you compare the true total interest cost of any financing quote before signing.",
    ],
    formulaBox: {
      title: "EMI Formulas",
      expression:
        "Reducing: P × r × (1+r)^n / ((1+r)^n − 1)  |  Flat: (P + P × R × Years) ÷ Months",
      caption:
        "Where P = Principal, r = Monthly Rate (Annual ÷ 12 ÷ 100), R = Annual Rate ÷ 100, and n = Total Months.",
    },
    steps: [
      "Select Reducing Balance (Bank Loan) or Flat Rate (Installment / Leasing).",
      "Pick your currency and enter Loan Amount, Annual Interest Rate, and Tenure.",
      "Review exact Monthly EMI, Principal vs. Interest breakdown, and Yearly Repayment Table.",
    ],
    faqs: [
      {
        question: "Why is Reducing-Balance interest roughly half of Flat-Rate interest?",
        answer:
          "Because every monthly payment lowers your outstanding principal balance, so interest in later months is calculated on a steadily shrinking amount rather than the original principal.",
      },
      {
        question: "Does early principal prepayment lower my total interest?",
        answer:
          "Yes—on reducing-balance bank loans, any extra principal payment directly cuts future interest charges and shortens your loan tenure.",
      },
    ],
  },

  "gst-margin-calculator": {
    guideTitle: "Reverse Inclusive Tax & Retail Profit Margin Formulas",
    guideParagraphs: [
      "Extracting GST, VAT, or Sales Tax from a tax-inclusive MRP invoice requires dividing by (1 + TaxRate/100) rather than subtracting the percentage directly. Our calculator handles both exclusive tax addition and inclusive tax extraction accurately.",
      "Switch to the Profit Margin tab anytime to compare Gross Margin (profit as a share of selling revenue) against Markup (profit as a share of cost price).",
    ],
    formulaBox: {
      title: "Core Tax & Pricing Formulas",
      expression:
        "Pre-Tax = Gross ÷ (1 + Rate/100)  |  Margin % = ((Sale − Cost) ÷ Sale) × 100",
      caption: "Markup % = ((Sale − Cost) ÷ Cost) × 100.",
    },
    steps: [
      "Select GST / Sales Tax or Profit Margin & Markup.",
      "Choose Add Tax (Exclusive) or Remove Tax (Inclusive) and pick a tax slab.",
      "Read your instant Net Amount, half-split tax (CGST/SGST), and Gross Invoice Total.",
    ],
    faqs: [
      {
        question: "What is the difference between Margin and Markup?",
        answer:
          "Buying an item for 100 and selling for 150 yields 50 profit—which is a 50% Markup on cost, but a 33.33% Gross Margin on revenue.",
      },
    ],
  },

  "age-bmi-calculator": {
    guideTitle: "UTC-Accurate Chronological Age & WHO Body Mass Index",
    guideParagraphs: [
      "Official job portals, visa applications, and school admissions often ask for exact chronological age as of a specific cutoff date. Our UTC calendar math handles leap years and 28/29/30/31-day month boundaries cleanly without daylight-saving drift.",
      "Below the age section, check your Body Mass Index (BMI) in Metric or Imperial units alongside the World Health Organization healthy weight range for your height.",
    ],
    formulaBox: {
      title: "WHO Adult BMI Formula",
      expression: "BMI = Weight (kg) ÷ [Height (m)]²",
      caption: "Normal adult range: 18.5 – 24.9 kg/m².",
    },
    steps: [
      "Select Date of Birth and optional Target Date to compute years, months, days, and birthday countdown.",
      "Choose Metric (cm/kg) or Imperial (ft/lbs) in the BMI calculator.",
      "Enter height and weight to view your BMI score and healthy weight bracket.",
    ],
    faqs: [
      {
        question: "How are leap-year birthdays (Feb 29) handled?",
        answer:
          "Every leap year between your birth date and target date is counted accurately in both calendar breakdown and total days.",
      },
    ],
  },

  "unit-converter": {
    guideTitle: "Instant Multi-Unit Conversion Across Engineering & Regional Standards",
    guideParagraphs: [
      "Instead of converting one pair of units at a time, this converter computes every standard unit in the selected category simultaneously—covering Metric, Imperial, Binary Storage (1024-base), and South Asian land units (Marla & Kanal).",
    ],
    steps: [
      "Choose Length, Weight, Temperature, Data Storage, Area, or Speed.",
      "Enter your numeric value and select the source unit.",
      "Click any result card in the grid to copy the converted figure to your clipboard.",
    ],
    faqs: [
      {
        question: "How many square feet are in 1 Marla and 1 Kanal?",
        answer:
          "Under the standard revenue measurement, 1 Marla equals 272.25 sq ft (30.25 sq yd), and 1 Kanal equals 20 Marlas (5,445 sq ft).",
      },
    ],
  },

  "image-compressor": {
    guideTitle: "Private Browser-Side Image Compression & Format Conversion",
    guideParagraphs: [
      "Compressing large smartphone photos into lightweight WebP or JPEG files speeds up page load scores and satisfies strict portal upload limits (such as 50 KB or 200 KB) without sending personal documents to external servers.",
    ],
    steps: [
      "Drop a JPG, PNG, or WebP file into the upload area.",
      "Select WebP or JPEG and tune the Quality slider (75%–82% is ideal for web).",
      "Optionally enter a Max Width to downscale high-resolution images and download immediately.",
    ],
    faqs: [
      {
        question: "Are uploaded images sent to any backend server?",
        answer:
          "No. Encoding runs locally via your browser's HTML5 Canvas API.",
      },
    ],
  },

  "image-to-pdf": {
    guideTitle: "Merge Scans, Receipts & Photos Into One Clean PDF",
    guideParagraphs: [
      "Combine multiple JPG, PNG, or WebP photos into a single ordered PDF document locally in your browser—complete with A4, US Letter, or exact image-fit sizing and zero watermarks.",
    ],
    steps: [
      "Select or drag multiple images into the dropzone.",
      "Reorder pages using the Up and Down buttons on each card.",
      "Choose Page Size, Orientation, and Margin, then click Export as PDF.",
    ],
    faqs: [
      {
        question: "Is there any file count limit or watermark?",
        answer:
          "No watermarks and no artificial page limits—processing depends only on your device's available browser memory.",
      },
    ],
  },

  "qr-code-generator": {
    guideTitle: "Permanent Static QR Codes in High-Res PNG & Vector SVG",
    guideParagraphs: [
      "Static QR codes encode your destination URL, Wi-Fi network credentials, or WhatsApp chat link directly inside the graphic modules—meaning they never expire and never rely on third-party redirect trackers.",
    ],
    steps: [
      "Choose URL/Text, Wi-Fi, or WhatsApp mode and enter your details.",
      "Customize foreground/background colors and error-correction level.",
      "Download PNG for digital sharing or Vector SVG for print design.",
    ],
    faqs: [
      {
        question: "Which error recovery level is best for printed flyers?",
        answer:
          "Select Q (25%) or H (30%) so cameras can still scan the code even if paper gets slightly creased or smudged.",
      },
    ],
  },

  "image-color-extractor": {
    guideTitle: "Extract Dominant Palettes & Sample Exact Pixels Locally",
    guideParagraphs: [
      "Designers and front-end developers often need to pull exact brand HEX codes or natural color palettes from reference screenshots and photographs. Upload any image to quantize its top 8 dominant swatches or click anywhere on the canvas to inspect individual pixels.",
    ],
    steps: [
      "Drop any PNG, JPG, or WebP image into the extractor.",
      "Click any generated Dominant Swatch to copy its HEX code.",
      "Click directly on any point of the image preview to sample a specific pixel.",
    ],
    faqs: [
      {
        question: "Does color extraction work offline?",
        answer:
          "Yes—pixel sampling uses local Canvas getImageData() inside your browser tab.",
      },
    ],
  },

  "youtube-thumbnail-downloader": {
    guideTitle: "Inspect & Download Full-Resolution YouTube Thumbnails",
    guideParagraphs: [
      "Paste any YouTube watch URL, youtu.be short link, or Shorts link to preview all four official thumbnail resolutions (1280×720 MaxRes HD, 640×480 SD, 480×360 HQ, and 320×180 MQ) for research, archiving, or design reference.",
    ],
    steps: [
      "Paste any YouTube video or Shorts URL into the input field.",
      "Preview MaxRes HD, SD, HQ, and MQ resolutions side by side.",
      "Click Copy Image URL or Open Full Image to save the file.",
    ],
    faqs: [
      {
        question: "Why do some older videos lack a 1280×720 MaxRes image?",
        answer:
          "Videos originally uploaded in low definition without a custom HD cover only generate HQ (480×360) and MQ thumbnails on YouTube's CDN.",
      },
    ],
  },

  "code-to-image": {
    guideTitle: "Share Crisp High-DPI Code Cards on Docs, Slides & Social Media",
    guideParagraphs: [
      "Plain-text code blocks often wrap poorly on mobile feeds or presentation decks. Our Code-to-Image studio renders source snippets inside a clean, minimalist window frame and exports a sharp 2x Retina PNG directly from HTML5 Canvas.",
    ],
    steps: [
      "Paste your code snippet into the source editor.",
      "Select Obsidian Dark, Graphite, or Clean Paper theme and set padding.",
      "Toggle window dots, filename tab, or line numbers, then click Export 2x PNG.",
    ],
    faqs: [
      {
        question: "Why export at 2x scale?",
        answer:
          "2x pixel density keeps monospace fonts razor-sharp on high-DPI Retina laptops, smartphones, and social media compression pipelines.",
      },
    ],
  },

  "post-mockup-generator": {
    guideTitle: "Create Clean Social Post Mockups for Presentations & Tutorials",
    guideParagraphs: [
      "Product marketers, educators, and UI designers use social card mockups to illustrate announcements, testimonials, and copywriting examples cleanly in pitch decks and blog posts.",
    ],
    steps: [
      "Customize Display Name, @handle, Verified badge, post body, and engagement metrics.",
      "Switch between Lights Out, Slate Dim, or Clean Light card themes.",
      "Click Export PNG Card to download a crisp 2x image.",
    ],
    faqs: [
      {
        question: "Are exported mockup images watermark-free?",
        answer: "Yes—every exported PNG card is completely clean.",
      },
    ],
  },

  "css-shadow-glass": {
    guideTitle: "Design Layered CSS Box-Shadows & Frosted Backdrop Surfaces",
    guideParagraphs: [
      "Subtle elevation comes from pairing soft blur radii with negative spread values and low-opacity alpha channels—avoiding harsh dark borders. Adjust offsets, blur, spread, and optional backdrop-filter blur visually, then copy clean CSS or Tailwind arbitrary utility classes.",
    ],
    steps: [
      "Tune X/Y offset, blur radius, spread radius, and shadow opacity.",
      "Toggle Dark Preview Stage or Frosted Backdrop Blur to test contrast.",
      "Copy either standard CSS properties or the ready-to-paste Tailwind class.",
    ],
    faqs: [
      {
        question: "What does negative spread radius do?",
        answer:
          "Negative spread tucks the shadow inward beneath the bottom edge of a card, creating realistic directional depth instead of an even glow on all four sides.",
      },
    ],
  },

  "color-converter-shades": {
    guideTitle: "Convert Color Spaces, Build 50–900 Scales & Check WCAG Contrast",
    guideParagraphs: [
      "Design systems rely on consistent lightness ramps (50 through 900) and accessible foreground-to-background contrast ratios. Pick any HEX color to get instant RGB and HSL equivalents, a 10-step tint/shade scale, and live WCAG 2.1 AA/AAA compliance scores.",
    ],
    formulaBox: {
      title: "WCAG 2.1 Contrast Ratio Formula",
      expression: "Contrast = (L₁ + 0.05) ÷ (L₂ + 0.05)",
      caption:
        "AA requires ≥ 4.5:1 for normal body text; AAA requires ≥ 7.0:1.",
    },
    steps: [
      "Pick or type a base HEX color.",
      "Click HEX, RGB, HSL, or any 50–900 swatch card to copy its value.",
      "Test your text color against any background HEX in the WCAG Contrast panel.",
    ],
    faqs: [
      {
        question: "What contrast ratio is required for accessible web body text?",
        answer:
          "WCAG 2.1 Level AA requires at least 4.5:1 for standard body text and 3.0:1 for large headings (18pt+ or 14pt bold).",
      },
    ],
  },

  "word-counter": {
    guideTitle: "Real-Time Word Count, Reading Time & Keyword Density Analysis",
    guideParagraphs: [
      "Monitor words, characters, sentences, paragraphs, silent reading time, and presentation speaking duration as you write—plus transform capitalization and inspect recurring SEO keywords.",
    ],
    steps: [
      "Paste or type your draft into the text editor.",
      "Use UPPERCASE, lowercase, Title Case, Sentence case, or Trim Spaces buttons.",
      "Review top keyword frequency below the editor.",
    ],
    faqs: [
      {
        question: "Do decimal numbers like 3.14 count as multiple sentences?",
        answer:
          "No—sentence detection checks for punctuation followed by whitespace or line end so decimal numbers are counted accurately.",
      },
    ],
  },

  "text-diff-checker": {
    guideTitle: "Compare Code Configs & Draft Revisions Line by Line",
    guideParagraphs: [
      "Quickly spot what changed between two versions of an environment file, JSON payload, SQL query, or article draft using our local Longest Common Subsequence (LCS) line diff engine.",
    ],
    steps: [
      "Paste your original text in column A and modified text in column B.",
      "Inspect added (+) and removed (−) lines highlighted below in real time.",
    ],
    faqs: [
      {
        question: "Is confidential code safe to compare here?",
        answer:
          "Yes—diff computation runs entirely in browser memory with zero network calls.",
      },
    ],
  },

  "slug-lorem-studio": {
    guideTitle: "Clean SEO URL Slugs, Deduplicate Lists & Generate Copy",
    guideParagraphs: [
      "Convert accented or punctuated article titles into clean lowercase URL slugs, clean up messy newline-separated lists (remove duplicates, strip blank lines, sort alphabetically), or generate structured placeholder paragraphs.",
    ],
    steps: [
      "Switch between URL Slugify, Line Dedupe & Sort, or Placeholder Copy.",
      "Apply one-click transformations and copy the cleaned output.",
    ],
    faqs: [
      {
        question: "Why use hyphens instead of underscores in URL slugs?",
        answer:
          "Search engines like Google treat hyphens (-) as word separators in URLs, whereas underscores (_) are treated as word joiners.",
      },
    ],
  },

  "password-generator": {
    guideTitle: "Cryptographic Browser Password Generation & Bit Entropy",
    guideParagraphs: [
      "Generate unpredictable passwords backed by your operating system's hardware random number generator (window.crypto.getRandomValues) with accurate character-pool bit entropy scoring.",
    ],
    formulaBox: {
      title: "Shannon Entropy Formula",
      expression: "Bits = Length × log₂(Pool Size)",
      caption: "Aim for 80+ bits for standard logins and 100+ bits for banking and root admin accounts.",
    },
    steps: [
      "Adjust password length and character sets.",
      "Enable Exclude Ambiguous if you need to read and type the password manually.",
      "Copy the primary password or any of the 4 quick alternatives.",
    ],
    faqs: [
      {
        question: "Are generated passwords ever stored or transmitted?",
        answer: "Never—generation happens 100% offline in your browser.",
      },
    ],
  },

  "json-formatter": {
    guideTitle: "Validate, Pretty-Print, Sort & Minify RFC 8259 JSON",
    guideParagraphs: [
      "Format deeply nested API payloads, pinpoint syntax errors, sort object keys recursively for clean Git diffs, or minify JSON strings locally without exposing sensitive tokens.",
    ],
    steps: [
      "Paste raw JSON into the editor.",
      "Click Format, Minify, or Sort Keys and copy the result.",
    ],
    faqs: [
      {
        question: "Why does JSON reject single quotes and trailing commas?",
        answer:
          "Strict RFC 8259 JSON requires double-quoted keys and strings and disallows trailing commas so parsers behave identically across every programming language.",
      },
    ],
  },

  "base64-url-codec": {
    guideTitle: "UTF-8 Safe Base64, URL Component & HTML Entity Encoding",
    guideParagraphs: [
      "Standard JavaScript btoa() crashes on multi-byte Unicode text. Our codec encodes and decodes UTF-8 byte streams properly alongside URL query encoding and HTML character entity escaping.",
    ],
    steps: [
      "Select Base64 (UTF-8), URL Component, or HTML Entities.",
      "Toggle Encode or Decode (or click Swap to reverse the pipeline).",
      "Copy the transformed output in one click.",
    ],
    faqs: [
      {
        question: "Is Base64 encryption?",
        answer:
          "No—Base64 is a binary-to-text encoding scheme, not encryption. Never use Base64 alone to hide secrets.",
      },
    ],
  },

  "jwt-decoder": {
    guideTitle: "Inspect JSON Web Token Headers, Claims & Expiration Locally",
    guideParagraphs: [
      "Pasting production OAuth or session Bearer tokens into server-backed debugging sites risks leaking active credentials. Our JWT inspector decodes Base64URL headers and payload claims strictly inside your browser and checks exp/iat timestamps automatically.",
    ],
    steps: [
      "Paste your encoded JWT (with or without the 'Bearer ' prefix).",
      "Check the algorithm badge and ACTIVE / EXPIRED timestamp banner.",
      "Inspect formatted Header and Payload JSON side by side.",
    ],
    faqs: [
      {
        question: "Does decoding a JWT verify its cryptographic signature?",
        answer:
          "Decoding reveals the readable Base64URL header and payload claims; cryptographic signature verification requires the issuer's secret or public key on your backend.",
      },
    ],
  },

  "uuid-hash-timestamp": {
    guideTitle: "Bulk UUID v4, Web Crypto SHA Hashing & Unix Epoch Converter",
    guideParagraphs: [
      "Three everyday backend utilities in one tab: generate RFC 4122 version-4 UUIDs in bulk, compute native SHA-1 / SHA-256 / SHA-384 / SHA-512 hex digests via Web Crypto, and convert Unix epoch seconds or milliseconds to ISO 8601 UTC and local dates.",
    ],
    steps: [
      "Pick UUID v4 Generator, SHA-256/512 Hash, or Unix Timestamp.",
      "Configure options or paste your input value.",
      "Click any output row to copy immediately.",
    ],
    faqs: [
      {
        question: "How does the timestamp converter distinguish seconds from milliseconds?",
        answer:
          "10-digit values (around 1.7 billion) represent Unix seconds, while 13-digit values represent milliseconds since January 1, 1970 UTC—both are detected automatically.",
      },
    ],
  },
};
