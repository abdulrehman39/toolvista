import type { FAQItem } from "@/components/ToolLayout";

export interface ToolDoc {
  seoTitle: string;
  seoDescription: string;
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
    seoTitle: "Free EMI & Loan Calculator Online — Reducing vs Flat Interest Rate",
    seoDescription:
      "Calculate monthly loan EMI online for Home, Car, Bike, and Personal Loans. Compare Reducing-Balance vs Flat Interest Rate with yearly amortization table.",
    guideTitle: "Complete Guide to Reducing-Balance vs. Flat-Rate Loan EMI",
    guideParagraphs: [
      "Whether you are applying for a home mortgage, car financing, bike installment plan, or business credit line, calculating your exact Equated Monthly Installment (EMI) ahead of time prevents monthly budget surprises. ToolVista supports multi-currency calculations (PKR, INR, USD, GBP, EUR, and AED) with instant visual principal-to-interest breakdown.",
      "Most commercial banks calculate home and personal loans using the Monthly Reducing-Balance method, where interest is charged strictly on the remaining unpaid principal each month. By contrast, auto dealerships, appliance financing, and micro-leasing contracts often advertise a Flat Interest Rate calculated against the full initial loan amount throughout the entire tenure.",
      "Using the top toggle to compare Reducing Balance against Flat Rate reveals why a 10% flat rate actually costs nearly double the interest of a 10% reducing-balance bank loan over a 5-year repayment schedule.",
    ],
    formulaBox: {
      title: "Bank Reducing-Balance & Flat-Rate EMI Formulas",
      expression:
        "Reducing: P × r × (1+r)^n / ((1+r)^n − 1)  |  Flat: (P + P × R × Years) ÷ Months",
      caption:
        "Where P = Principal Loan Amount, r = Monthly Rate (Annual ÷ 12 ÷ 100), R = Annual Rate ÷ 100, and n = Total Monthly Installments.",
    },
    steps: [
      "Switch between Reducing Balance (Bank Loan) or Flat Rate (Installment / Leasing).",
      "Choose your currency symbol and enter or slide the Loan Amount (or click quick presets like 5L, 10L, 25L).",
      "Set the Annual Interest Rate (%) and Loan Tenure in Years or Months.",
      "Expand the Annual Repayment Schedule table to inspect year-by-year principal payoff and ending balance.",
    ],
    faqs: [
      {
        question: "Why is Reducing-Balance interest almost half of Flat-Rate interest?",
        answer:
          "In a reducing-balance loan, every EMI payment reduces your principal balance, so subsequent months accrue interest on a smaller balance. In a flat-rate loan, interest is charged on 100% of the original principal for every single year.",
      },
      {
        question: "How can I lower my total loan interest?",
        answer:
          "Selecting a shorter loan tenure, increasing your upfront down payment, or making periodic principal prepayments substantially lowers total compound interest.",
      },
      {
        question: "Does EMI change during a fixed-rate loan?",
        answer:
          "On a fixed-rate loan, the monthly EMI stays constant, though the internal split shifts from higher interest in early years toward higher principal repayment in later years.",
      },
    ],
  },

  "gst-margin-calculator": {
    seoTitle: "Free GST, VAT, Sales Tax & Profit Margin Calculator Online",
    seoDescription:
      "Add exclusive tax or extract reverse inclusive GST/VAT/Sales Tax from gross invoices, plus calculate Gross Profit Margin vs Markup percentage instantly.",
    guideTitle: "How Reverse Inclusive GST/Tax & Profit Margin Formulas Work",
    guideParagraphs: [
      "Business owners, freelancers, Amazon/Daraz/Shopify sellers, and accountants routinely need to either add GST/VAT/Sales Tax on top of a net wholesale price or reverse-extract the exact tax embedded inside a tax-inclusive retail MRP.",
      "A common accounting error is subtracting 18% directly from a tax-inclusive bill. Because the 18% tax was originally calculated on the smaller pre-tax price, you must divide the gross total by 1.18 to recover the true net amount—which our Reverse Inclusive mode computes automatically alongside half-tax (CGST/SGST) splits.",
      "Switch to the Profit Margin & Markup tab whenever pricing products to verify both your Gross Margin (profit divided by selling revenue) and your Markup percentage (profit divided by cost).",
    ],
    formulaBox: {
      title: "Inclusive Tax & Gross Margin Formulas",
      expression:
        "Pre-Tax = Gross ÷ (1 + Rate/100)  |  Margin % = ((Sale − Cost) ÷ Sale) × 100",
      caption: "Markup % = ((Sale − Cost) ÷ Cost) × 100.",
    },
    steps: [
      "Choose between GST / VAT / Sales Tax mode or Profit Margin & Markup mode.",
      "Select Add Tax (Exclusive) or Remove Tax (Inclusive) and pick a preset tax slab (5%, 12%, 15%, 17%, 18%, 28%) or custom rate.",
      "Read your exact Net Pre-Tax Amount, Tax split, and Gross Invoice Total.",
    ],
    faqs: [
      {
        question: "How do I remove 18% GST from a tax-inclusive MRP?",
        answer:
          "Switch to 'Remove Tax (Inclusive)', enter your gross MRP, and select 18%. The tool divides the gross amount by 1.18 to give the exact pre-tax base and embedded GST.",
      },
      {
        question: "What is the difference between 50% Markup and 50% Margin?",
        answer:
          "If an item costs 100 and sells for 150, your profit is 50—which equals a 50% Markup on cost, but a 33.33% Gross Margin on selling price. To earn a 50% Gross Margin on a 100 cost item, you must sell it for 200.",
      },
      {
        question: "Can I enter custom decimal tax rates like 8.25% or 16.5%?",
        answer:
          "Yes—type any custom decimal percentage in the Tax Rate box for regional sales tax, service tax, or VAT slabs.",
      },
    ],
  },

  "age-bmi-calculator": {
    seoTitle: "Exact Age Calculator (Years, Months, Days) & BMI Calculator Online",
    seoDescription:
      "Calculate your exact chronological age from Date of Birth in years, months, days, weeks, and hours, plus check WHO Body Mass Index (BMI) in cm/kg or ft/lbs.",
    guideTitle: "Accurate Chronological Age & WHO Body Mass Index Screening",
    guideParagraphs: [
      "Government exam forms, passport and visa applications, school admissions, and retirement portals frequently ask for your exact chronological age in years, months, and days on a specific cutoff date. Counting manually across 28-, 29-, 30-, and 31-day months often introduces off-by-one errors.",
      "ToolVista's UTC calendar algorithm eliminates timezone and Daylight Saving shifts while accurately handling leap years (February 29) and end-of-month boundaries, giving you exact years, months, days, total weeks, total hours, and a live countdown to your next birthday.",
      "In the second panel, screen your adult Body Mass Index (BMI) in either Metric (cm & kg) or Imperial (feet, inches & pounds) units and view your healthy World Health Organization (WHO) weight range.",
    ],
    formulaBox: {
      title: "WHO Adult BMI Formula",
      expression: "BMI = Weight (kg) ÷ [Height (m)]²",
      caption:
        "WHO Adult Categories: Underweight (< 18.5), Normal (18.5 – 24.9), Overweight (25.0 – 29.9), Obesity (≥ 30.0).",
    },
    steps: [
      "Pick your Date of Birth and optional Target/Cutoff Date to compute exact age.",
      "Select Metric (cm/kg) or Imperial (ft/in & lbs) in the BMI section.",
      "Enter your height and weight to view your BMI score, WHO category, and healthy weight bracket.",
    ],
    faqs: [
      {
        question: "Can I calculate my age as of a future exam cutoff date?",
        answer:
          "Yes! Change the 'Target Date' field to any future or past cutoff date to verify exact eligibility age.",
      },
      {
        question: "Does the calculator count leap years accurately?",
        answer:
          "Yes—every leap year (366-day year) between your birth date and target date is included in both calendar breakdown and total days.",
      },
      {
        question: "What is a healthy BMI range for adults?",
        answer:
          "According to World Health Organization guidelines, a BMI between 18.5 and 24.9 kg/m² falls within the healthy adult weight range.",
      },
    ],
  },

  "unit-converter": {
    seoTitle: "Free Universal Unit Converter — Length, Weight, Temp, Data & Marla/Kanal",
    seoDescription:
      "Convert Length, Weight, Temperature, Digital Storage (MB/GB/TB), Speed, and Land Area (Sq Ft, Acre, Marla, Kanal) across all units simultaneously.",
    guideTitle: "Simultaneous Multi-Unit Conversion for Science, Tech & Real Estate",
    guideParagraphs: [
      "Traditional converters force you to pick one source unit and one destination unit one pair at a time. ToolVista converts your input across every major unit in that category simultaneously so you can compare Metric, Imperial, and regional values at a glance.",
      "In addition to everyday Length (mm, cm, m, km, inches, feet, yards, miles), Weight (mg, g, kg, lbs, oz, metric tons), Temperature (Celsius, Fahrenheit, Kelvin), Speed, and Binary Storage (B, KB, MB, GB, TB), our Area converter includes standard South Asian real-estate units including Square Feet, Square Yards, Marla (272.25 ft²), Kanal, Acres, and Hectares.",
    ],
    steps: [
      "Select a measurement category: Length, Weight, Temperature, Data Storage, Area, or Speed.",
      "Type your value and pick the source unit from the dropdown.",
      "Click any converted unit card in the grid to copy the exact number.",
    ],
    faqs: [
      {
        question: "How many Square Feet are in 1 Marla and 1 Kanal?",
        answer:
          "Under standard land measurement, 1 Marla equals 272.25 square feet (30.25 square yards), and 1 Kanal equals 20 Marlas (5,445 square feet or 605 square yards).",
      },
      {
        question: "Does Data Storage use 1024 binary or 1000 decimal multiples?",
        answer:
          "Our Data Storage converter uses standard binary computing multiples where 1 KB = 1,024 Bytes, 1 MB = 1,024 KB, 1 GB = 1,024 MB, and 1 TB = 1,024 GB.",
      },
      {
        question: "At what temperature do Celsius and Fahrenheit read the same number?",
        answer: "−40°C is exactly equal to −40°F.",
      },
    ],
  },

  "image-compressor": {
    seoTitle: "Free Online Image Compressor & WebP Converter — Reduce Photo Size in KB",
    seoDescription:
      "Compress JPG, PNG, and WebP images up to 85% smaller right in your browser. Resize photo dimensions and reduce image size in KB with zero server uploads.",
    guideTitle: "Shrink Photo File Sizes Locally Without Uploading Personal Images",
    guideParagraphs: [
      "Modern smartphone cameras capture 4 MB to 12 MB photos that slow down website loading speeds and get rejected by online job portals, passport forms, and university admission systems enforcing strict 50 KB, 100 KB, or 200 KB file-size caps.",
      "Unlike cloud-based image compressors that upload your private ID cards, family photos, and client assets to remote servers, ToolVista runs 100% locally inside your browser using hardware-accelerated HTML5 Canvas encoding. Your files never leave your device.",
      "Converting heavy PNG or JPEG graphics into modern WebP format at 78%–82% quality routinely reduces file weight by 70% to 85% with virtually zero noticeable loss in sharpness.",
    ],
    steps: [
      "Click the upload zone or drag and drop any JPG, PNG, or WebP image.",
      "Choose WebP (smallest size), JPEG (universal compatibility), or PNG.",
      "Slide Compression Quality and optionally enter a Max Width in pixels to downscale.",
      "Compare Original vs. Compressed KB size and click Download.",
    ],
    faqs: [
      {
        question: "How do I compress a photo under 50 KB or 100 KB for an online form?",
        answer:
          "Select WebP or JPEG output, set Max Width to 800px or 1000px if the original photo is huge, and slide Quality down until the live Compressed readout sits just below your target KB limit.",
      },
      {
        question: "Are my confidential ID scans or photos uploaded anywhere?",
        answer:
          "Never. Every pixel is decoded, resized, and compressed inside your own browser tab with zero network uploads.",
      },
      {
        question: "What happens to transparent PNG backgrounds when converting to JPEG?",
        answer:
          "Because JPEG does not support alpha transparency, ToolVista automatically fills transparent areas with clean solid white instead of turning them black. Use WebP or PNG to preserve transparency.",
      },
    ],
  },

  "image-to-pdf": {
    seoTitle: "Free Image to PDF Converter Online — Merge Multiple JPG/PNG to PDF",
    seoDescription:
      "Combine multiple JPG, PNG, and WebP images into a single clean A4 or Letter PDF document online for free. No watermarks, no page limits, 100% private.",
    guideTitle: "Combine Multiple Scans, Notes & Receipts Into One Clean PDF",
    guideParagraphs: [
      "Submitting scanned assignments, front-and-back CNIC/passport copies, signed agreements, or expense receipts almost always requires a single ordered PDF file rather than a dozen separate image attachments.",
      "ToolVista's Multi-Image to PDF studio lets you drop multiple JPG, PNG, or WebP photos at once, reorder pages freely with one click, configure A4, US Letter, or exact image-fit page dimensions, and generate a crisp, watermark-free PDF locally on your device.",
    ],
    steps: [
      "Select or drag and drop multiple JPG, PNG, or WebP images.",
      "Use the Up and Down buttons on each thumbnail card to arrange page sequence.",
      "Pick Page Size (A4, US Letter, or Fit Image Dimensions), Orientation, and Margin.",
      "Click Export as PDF to download your merged document immediately.",
    ],
    faqs: [
      {
        question: "Does ToolVista add any watermark to my exported PDF?",
        answer:
          "No—exported PDFs are 100% clean, watermark-free, and ready for official printing or portal upload.",
      },
      {
        question: "Are my private document scans uploaded to a server?",
        answer:
          "No. PDF assembly happens entirely inside your browser memory using client-side JavaScript, keeping confidential IDs and contracts completely private.",
      },
      {
        question: "Which Page Size option prevents white borders around photos?",
        answer:
          "Select 'Fit Image Dimensions' to size each PDF page to the exact width and height of its photo with zero margins.",
      },
    ],
  },

  "qr-code-generator": {
    seoTitle: "Free Custom QR Code Generator Online — URL, Wi-Fi & WhatsApp (PNG & SVG)",
    seoDescription:
      "Create permanent, non-expiring QR codes for URLs, Wi-Fi auto-connect, and WhatsApp links with custom brand colors. Download high-res PNG or vector SVG.",
    guideTitle: "Generate Permanent Static QR Codes That Never Expire",
    guideParagraphs: [
      "Many commercial QR code websites secretly replace your link with a short tracking redirect URL that stops working once a trial ends—ruining printed menus, flyers, and product packaging. ToolVista generates 100% direct static ISO/IEC 18004 QR matrices that encode your exact destination directly into the pattern.",
      "Generate scannable codes for website URLs, guest Wi-Fi auto-join (SSID + WPA password), or pre-filled WhatsApp business chat links, complete with custom colors and both 600×600 PNG and infinite-scale Vector SVG downloads.",
    ],
    steps: [
      "Select URL / Text, Wi-Fi, or WhatsApp mode and enter your details.",
      "Choose foreground and background colors (keep foreground darker for reliable camera scanning).",
      "Pick Error Recovery Level (M for screens, Q or H for printed materials).",
      "Download crisp PNG or infinite-resolution Vector SVG.",
    ],
    faqs: [
      {
        question: "Do QR codes created on ToolVista ever expire or have scan limits?",
        answer:
          "Never. Because data is encoded directly inside the static QR pattern without third-party redirect servers, your QR code works forever with unlimited scans.",
      },
      {
        question: "When should I download SVG instead of PNG?",
        answer:
          "Use Vector SVG whenever placing a QR code in Adobe Illustrator, Figma, Canva, business cards, or large banners so edges stay razor-sharp at any print size.",
      },
      {
        question: "How does a Wi-Fi QR code work?",
        answer:
          "Pointing any modern iPhone or Android camera at a Wi-Fi QR code prompts the user to join your network automatically without typing the password manually.",
      },
    ],
  },

  "image-color-extractor": {
    seoTitle: "Image Color Picker & Palette Extractor Online — Get HEX & RGB From Image",
    seoDescription:
      "Upload any image or screenshot to extract its dominant HEX/RGB color palette automatically, or click any pixel with the interactive eyedropper.",
    guideTitle: "Extract Dominant Brand Palettes & Sample Exact Pixel Colors",
    guideParagraphs: [
      "UI designers, illustrators, and front-end developers frequently need to match an exact HEX color from a client logo, product photo, or UI inspiration screenshot. Uploading any image to ToolVista quantizes its color distribution locally to surface the top 8 dominant swatches.",
      "Need pixel-level precision? Click anywhere directly on the rendered canvas preview to sample that exact coordinate's HEX and RGB values and copy them in one click.",
    ],
    steps: [
      "Click or drag and drop any PNG, JPG, WebP, or SVG image.",
      "Click any of the 8 automatically extracted Dominant Swatches to copy its HEX code.",
      "Click any exact spot on the image preview to sample individual pixel colors.",
    ],
    faqs: [
      {
        question: "Are my design mockups uploaded to an external server?",
        answer:
          "No—color quantization and pixel eyedropper sampling run strictly in your local browser via HTML5 Canvas.",
      },
      {
        question: "Which color formats are displayed?",
        answer:
          "Both uppercase 6-digit HEX (e.g. #2563EB) and CSS rgb(r, g, b) values are displayed for instant copy-pasting.",
      },
    ],
  },

  "youtube-thumbnail-downloader": {
    seoTitle: "Free YouTube Thumbnail Downloader HD — Save 1280x720 MaxRes Covers",
    seoDescription:
      "Preview and download full-HD 1280×720 MaxRes, SD, HQ, and MQ thumbnails from any YouTube video or Shorts URL instantly for free.",
    guideTitle: "Preview & Grab Official High-Resolution YouTube Video Thumbnails",
    guideParagraphs: [
      "Content creators, video editors, and bloggers often need to reference or archive the full-resolution cover image of a YouTube video or YouTube Short—whether recovering their own channel artwork or embedding clean video previews in documentation.",
      "Paste any standard watch link, shortened youtu.be URL, embed link, or Shorts URL to instantly pull all four official CDN resolutions: MaxRes HD (1280×720), Standard Definition (640×480), High Quality (480×360), and Medium Quality (320×180).",
    ],
    steps: [
      "Paste any YouTube video URL, Shorts link, or 11-character Video ID.",
      "Compare all 4 resolution previews automatically.",
      "Click Open Full Image (right-click Save Image As) or Copy Image URL.",
    ],
    faqs: [
      {
        question: "Does this work with YouTube Shorts links?",
        answer:
          "Yes—both youtube.com/shorts/... URLs and mobile share links are parsed automatically.",
      },
      {
        question: "Can I reuse someone else's YouTube thumbnail commercially?",
        answer:
          "Video thumbnails remain the intellectual property of their respective creators. Only reuse thumbnails you own or have permission/fair-use rights to reference.",
      },
    ],
  },

  "code-to-image": {
    seoTitle: "Free Code to Image Converter Online — High-DPI Code Screenshot Studio",
    seoDescription:
      "Turn source code snippets into clean, high-resolution 2x PNG window cards for X/Twitter, LinkedIn, GitHub READMEs, and technical slides.",
    guideTitle: "Turn Raw Source Code Into Crisp Retina Presentation Cards",
    guideParagraphs: [
      "Sharing raw code on social platforms, pitch decks, or documentation blogs often breaks indentation on narrow mobile screens. Our Code-to-Image Snippet Studio wraps your code inside a clean, distraction-free editor window and exports a 2x high-DPI PNG image.",
      "Customize between Obsidian Dark, Graphite, and Clean Paper themes, adjust outer frame padding, toggle macOS-style window dots and line numbers, and label your file tab header before exporting.",
    ],
    steps: [
      "Paste or edit your source code in the bottom editor.",
      "Choose a window theme (Obsidian Dark, Graphite, or Clean Paper) and outer padding.",
      "Set the File Tab Title (e.g. auth.ts) and toggle Dots or Line Numbers.",
      "Click Export 2x PNG to save a Retina-sharp image.",
    ],
    faqs: [
      {
        question: "Why does Export 2x PNG look sharper than taking a manual screenshot?",
        answer:
          "The exporter renders vector text directly onto a 2x scaled HTML5 Canvas, preventing sub-pixel blur when uploaded to X, LinkedIn, or Notion.",
      },
      {
        question: "Is there any watermark on exported code images?",
        answer: "Never—every exported PNG is 100% watermark-free.",
      },
    ],
  },

  "post-mockup-generator": {
    seoTitle: "Social Post & Tweet to Image Mockup Generator Online (Free PNG)",
    seoDescription:
      "Design clean social media post cards with custom name, @handle, verified badge, timestamp, and engagement metrics. Export high-res PNG mockups.",
    guideTitle: "Design Clean Social Post Cards for Slides, Marketing & Tutorials",
    guideParagraphs: [
      "Designers, newsletter writers, and educators frequently showcase customer quotes, launch announcements, or copywriting examples in a familiar social post card layout. Customize author details, body text, theme (Lights Out, Slate Dim, or Clean Light), and engagement counters, then export a crisp 2x PNG card.",
    ],
    steps: [
      "Enter Display Name, @handle, post text, timestamp, and engagement counts.",
      "Choose Lights Out, Slate Dim, or Clean Light theme and toggle the Verified badge.",
      "Click Export PNG Card to download your high-DPI image.",
    ],
    faqs: [
      {
        question: "Can I use multiline paragraphs in the post body?",
        answer:
          "Yes—line breaks and word wrapping are preserved both in the live preview and in the exported 2x PNG image.",
      },
      {
        question: "What is the intended use of social post mockups?",
        answer:
          "Mockups are intended for UI prototyping, educational presentations, and formatting your own quotes—never for impersonating real individuals misleadingly.",
      },
    ],
  },

  "css-shadow-glass": {
    seoTitle: "CSS Box-Shadow & Glassmorphism Generator Online (CSS + Tailwind)",
    seoDescription:
      "Visually design smooth CSS box-shadows, corner radii, and frosted backdrop-blur glass surfaces. Copy clean CSS rules or Tailwind utility classes.",
    guideTitle: "Craft Realistic CSS Elevation & Frosted Backdrop-Blur Surfaces",
    guideParagraphs: [
      "Default harsh drop shadows make web cards look dated. Modern UI design achieves natural elevation by combining higher blur radii (24px–48px) with negative spread values (−4px to −12px) and subtle alpha opacity (0.06–0.18).",
      "Adjust every shadow axis interactively, test against both Light and Dark preview stages, optionally layer CSS backdrop-filter glass blur, and copy either standard CSS or a ready-to-use Tailwind arbitrary class.",
    ],
    steps: [
      "Slide Horizontal/Vertical offsets, Blur Radius, Spread Radius, and Opacity.",
      "Adjust Corner Radius and optional Frosted Backdrop Blur.",
      "Copy either raw CSS declarations or the one-line Tailwind utility class.",
    ],
    faqs: [
      {
        question: "Why use negative spread radius in CSS box-shadow?",
        answer:
          "Negative spread pulls the shadow inward so elevation concentrates realistically beneath the card rather than bleeding equally around the top edge.",
      },
      {
        question: "Does backdrop-filter work in Safari and mobile browsers?",
        answer:
          "Yes—our generated CSS automatically includes both standard backdrop-filter and the -webkit-backdrop-filter prefix for Safari compatibility.",
      },
    ],
  },

  "color-converter-shades": {
    seoTitle: "HEX to RGB & HSL Color Converter, 50-900 Shades & WCAG Contrast Checker",
    seoDescription:
      "Convert HEX, RGB, and HSL colors, generate 10-step Tailwind-style 50–900 tint/shade palettes, and verify WCAG 2.1 AA/AAA text contrast ratios.",
    guideTitle: "Color Space Conversion, Design-System Scales & WCAG Accessibility",
    guideParagraphs: [
      "Building a cohesive UI palette requires more than a single brand HEX code—you need lighter tints for subtle badge backgrounds (50–100), mid-tones for borders and hover states (400–600), and deep shades for dark surfaces and typography (800–900).",
      "Pick any color to convert instantly between HEX, RGB, and HSL, copy a complete 10-step lightness ramp, and test foreground-on-background readability against official W3C WCAG 2.1 Level AA and AAA contrast thresholds.",
    ],
    formulaBox: {
      title: "WCAG 2.1 Relative Luminance Contrast Formula",
      expression: "Contrast Ratio = (L_lighter + 0.05) ÷ (L_darker + 0.05)",
      caption:
        "WCAG AA requires ≥ 4.5:1 for normal text (≥ 3.0:1 large text); AAA requires ≥ 7.0:1.",
    },
    steps: [
      "Pick a color or paste any 3- or 6-digit HEX code.",
      "Click HEX, RGB, HSL, or any 50–900 swatch tile to copy.",
      "Enter a Background HEX in the WCAG checker to verify AA and AAA pass/fail.",
    ],
    faqs: [
      {
        question: "What contrast ratio passes WCAG AA accessibility?",
        answer:
          "Normal body copy requires at least 4.5:1 contrast against its background, while large headings (18pt+ or 14pt bold) require at least 3.0:1.",
      },
      {
        question: "How are the 50–900 shade steps generated?",
        answer:
          "The generator preserves your base color's Hue and Saturation in HSL space while stepping Lightness evenly from 96% (step 50) down to 8% (step 900).",
      },
    ],
  },

  "word-counter": {
    seoTitle: "Free Online Word Counter, Character Counter, Case Converter & SEO Density",
    seoDescription:
      "Count words, characters, sentences, paragraphs, reading time, and top SEO keyword density in real time—plus convert UPPERCASE, lowercase, and Title Case.",
    guideTitle: "Real-Time Writing Metrics, Case Transformation & Keyword Density",
    guideParagraphs: [
      "Whether drafting academic essays, SEO blog articles, YouTube scripts, or social media posts, hitting exact word and character targets matters: Google title tags display ~60 characters, meta descriptions ~155–160 characters, and X posts 280 characters.",
      "As you type or paste text, ToolVista computes live word count, character count (with and without spaces), sentence count, paragraph count, silent reading time (200 WPM), presentation speaking time (130 WPM), and top non-stopword keyword density.",
    ],
    steps: [
      "Type or paste your text into the main editor.",
      "Check live Words, Characters, Sentences, Paragraphs, and Read Time.",
      "Click UPPERCASE, lowercase, Title Case, Sentence case, or Trim Spaces to clean formatting.",
      "Review the Keyword Density chips below to avoid over-repeating terms.",
    ],
    faqs: [
      {
        question: "Is my essay or confidential draft saved anywhere?",
        answer:
          "Never. All text analysis executes locally in your browser's memory and disappears the moment you close or clear the tab.",
      },
      {
        question: "What is a healthy SEO keyword density percentage?",
        answer:
          "Natural, reader-friendly articles typically keep primary terms around 1% to 2.5% density rather than forcing repetitive keyword stuffing.",
      },
    ],
  },

  "text-diff-checker": {
    seoTitle: "Free Online Text Diff Checker — Compare Two Texts or Code Files Line by Line",
    seoDescription:
      "Compare original vs modified text, code snippets, JSON, or config files side by side. Highlight added (+) and removed (−) lines privately in your browser.",
    guideTitle: "Spot Exact Line Additions & Deletions Privately Offline",
    guideParagraphs: [
      "Comparing two versions of an .env configuration file, SQL query, legal clause, or code snippet on server-backed diff websites exposes private data over the internet. ToolVista runs a Longest Common Subsequence (LCS) line-diff engine strictly inside your browser tab.",
      "Paste Original Text (A) on the left and Modified Text (B) on the right to see exact +added and −removed line counts and color-coded unified diff output immediately.",
    ],
    steps: [
      "Paste the original version into Original Text (A).",
      "Paste the updated version into Modified Text (B).",
      "Inspect green (+ added) and red (− removed) lines in the unified diff viewer.",
    ],
    faqs: [
      {
        question: "Is it safe to compare .env files or proprietary code here?",
        answer:
          "Yes—100% of the diff comparison runs locally in browser JavaScript with zero network transmission.",
      },
      {
        question: "Is the diff comparison case-sensitive?",
        answer:
          "Yes—exact character and indentation changes on any line are flagged accurately as a removal plus addition.",
      },
    ],
  },

  "slug-lorem-studio": {
    seoTitle: "URL Slug Generator, Remove Duplicate Lines & Placeholder Text Tool",
    seoDescription:
      "Convert titles into clean SEO URL slugs, deduplicate and sort newline lists alphabetically, or generate clean placeholder paragraphs and sentences.",
    guideTitle: "URL Slugification, List Cleanup & Structured Placeholder Copy",
    guideParagraphs: [
      "Content editors, SEO specialists, and developers constantly switch between three everyday string chores: turning messy punctuated headlines into clean lowercase URL slugs, deduplicating or sorting newline-separated keyword/email lists, and generating clean UI placeholder paragraphs.",
      "Our 3-in-1 string studio strips diacritics and special characters for search-friendly URL slugs, cleans thousands of list rows in milliseconds, and generates readable architectural placeholder text.",
    ],
    steps: [
      "Choose URL Slugify, Line Dedupe & Sort, or Placeholder Copy.",
      "Enter your headline or multiline list and click the desired transformation.",
      "Copy your cleaned slug, sorted list, or placeholder text in one click.",
    ],
    faqs: [
      {
        question: "Should SEO URL slugs use hyphens (-) or underscores (_)?",
        answer:
          "Google officially recommends hyphens (-) because its crawler treats hyphens as word separators, whereas underscores (_) join words into a single token.",
      },
      {
        question: "Does Remove Duplicate Lines preserve original line order?",
        answer:
          "Yes—clicking 'Remove Duplicate Lines' keeps the first occurrence of each unique line in its original order unless you also click Sort A → Z.",
      },
    ],
  },

  "password-generator": {
    seoTitle: "Strong Random Password Generator Online — Cryptographic Web Crypto Entropy",
    seoDescription:
      "Generate unbreakable random passwords locally using your browser's hardware Web Crypto API. Customize length (8–64), character pools, and check bit entropy.",
    guideTitle: "Hardware-Backed Cryptographic Password Generation & Entropy",
    guideParagraphs: [
      "Reusing passwords or relying on human-invented patterns makes accounts vulnerable to automated credential-stuffing and GPU brute-force dictionaries. True password security comes from mathematical randomness (bit entropy) paired with unique credentials per site.",
      "ToolVista generates passwords strictly on your device using window.crypto.getRandomValues()—the same operating-system cryptographic random number source trusted by password managers—with zero network requests.",
    ],
    formulaBox: {
      title: "Information Entropy Formula",
      expression: "Entropy (bits) = Length × log₂(Character Pool Size)",
      caption:
        "18 characters across uppercase, lowercase, digits, and symbols yields ~116 bits of entropy.",
    },
    steps: [
      "Set password length between 8 and 64 characters (16+ recommended).",
      "Toggle Uppercase, Lowercase, Numbers, Symbols, or Exclude Ambiguous characters.",
      "Copy the main password or click any of the 4 bonus generated passwords.",
    ],
    faqs: [
      {
        question: "Can ToolVista see or store the passwords generated on this page?",
        answer:
          "Impossible. Generation uses local browser Web Crypto APIs offline in RAM; nothing is ever logged or sent over the network.",
      },
      {
        question: "When should I enable 'Exclude ambiguous (0/O, 1/l)'?",
        answer:
          "Enable it when generating Wi-Fi, TV, or server console passwords that you will need to read off a screen and type by hand.",
      },
    ],
  },

  "json-formatter": {
    seoTitle: "Free Online JSON Formatter, Validator, Key Sorter & Minifier",
    seoDescription:
      "Beautify, validate, minify, and alphabetically sort JSON payloads online with exact syntax error messages—100% locally in your browser.",
    guideTitle: "Format, Validate, Sort & Minify API JSON Payloads Safely",
    guideParagraphs: [
      "Inspecting single-line REST API responses, webhook logs, or complex configuration files is error-prone without clean indentation. Even worse, pasting production JSON containing customer PII or API keys into server-logged formatters creates avoidable data-leak risks.",
      "ToolVista validates strict RFC 8259 JSON syntax, formats nested trees with 2- or 4-space indentation, recursively sorts object keys A–Z for clean Git diffs, and minifies payloads 100% locally in your browser.",
    ],
    steps: [
      "Paste raw or minified JSON into the editor.",
      "Click Format to pretty-print and validate syntax, Minify to compact, or Sort Keys.",
      "Click Copy to copy the formatted output.",
    ],
    faqs: [
      {
        question: "Why does valid JavaScript object syntax sometimes fail JSON validation?",
        answer:
          "Strict RFC 8259 JSON requires double quotes around both keys and string values, and forbids trailing commas, comments, and undefined values.",
      },
      {
        question: "What is 'Sort Keys' useful for?",
        answer:
          "Sorting keys recursively puts two JSON responses into canonical alphabetical key order so line-diff tools only highlight real value changes.",
      },
    ],
  },

  "base64-url-codec": {
    seoTitle: "Base64 Encoder & Decoder (UTF-8), URL Encoder & HTML Entity Escaper",
    seoDescription:
      "Encode and decode UTF-8 Base64 strings, URL query components, and HTML entities (&lt;, &gt;, &amp;) instantly in your browser.",
    guideTitle: "Unicode-Safe Base64, URL Query & HTML Entity Encoding",
    guideParagraphs: [
      "Native browser btoa() throws a DOMException whenever a string contains non-ASCII UTF-8 characters such as accented letters, emojis, or Urdu/Arabic/Devanagari script. ToolVista converts strings through UTF-8 TextEncoder/TextDecoder byte arrays first so every Unicode character encodes and decodes cleanly.",
      "Switch tabs anytime to URL-encode query string parameters (encodeURIComponent) or escape raw HTML tags into safe character entities.",
    ],
    steps: [
      "Select Base64 (UTF-8), URL Component, or HTML Entities.",
      "Choose Encode or Decode (or click Swap to reverse input and output).",
      "Copy your converted string in one click.",
    ],
    faqs: [
      {
        question: "Does Base64 encoding encrypt or hide sensitive data?",
        answer:
          "No—Base64 is a public reversible encoding for transporting binary/UTF-8 data safely across text protocols, not encryption.",
      },
      {
        question: "What is the difference between encodeURI and encodeURIComponent?",
        answer:
          "Our URL Component mode uses encodeURIComponent, which safely encodes reserved query characters (&, =, +, ?, #) inside individual URL parameter values.",
      },
    ],
  },

  "jwt-decoder": {
    seoTitle: "Free Online JWT Decoder & Inspector — Decode JSON Web Tokens Offline",
    seoDescription:
      "Decode JWT Header and Payload claims, check exp/iat expiration timestamps, and inspect Bearer tokens 100% locally in your browser without leaking secrets.",
    guideTitle: "Inspect OAuth & Session JSON Web Tokens Without Server Leaks",
    guideParagraphs: [
      "Developers debugging authentication flows constantly inspect JWT headers (alg, kid) and payload claims (sub, role, iat, exp). Never paste live Bearer tokens into server-side tools—anyone logging that request could replay an active session token.",
      "ToolVista decodes Base64URL segments strictly inside your local browser tab, strips optional 'Bearer ' prefixes automatically, and converts Unix exp and iat numbers into human-readable ISO timestamps with live ACTIVE / EXPIRED status badges.",
    ],
    steps: [
      "Paste your encoded three-part JWT string (header.payload.signature).",
      "Check the algorithm badge and live ACTIVE / EXPIRED timestamp indicator.",
      "Inspect the pretty-printed Header and Payload JSON panels.",
    ],
    faqs: [
      {
        question: "Are my JWT tokens sent to any backend server?",
        answer:
          "Never. Base64URL decoding runs exclusively inside your local browser JavaScript engine.",
      },
      {
        question: "Can someone read JWT payload data without the secret key?",
        answer:
          "Yes! Standard JWS tokens are signed (to prevent tampering), not encrypted—anyone holding the token can Base64URL-decode its payload, which is why sensitive passwords should never be stored in JWT claims.",
      },
    ],
  },

  "uuid-hash-timestamp": {
    seoTitle: "UUID v4 Generator, SHA-256 / SHA-512 Hash Calculator & Unix Timestamp Converter",
    seoDescription:
      "Generate bulk cryptographic v4 UUIDs, compute SHA-1, SHA-256, SHA-384, and SHA-512 hex hashes, and convert Unix epoch timestamps to UTC & local dates.",
    guideTitle: "Three Essential Backend Utilities: UUID v4, SHA Digests & Epoch Time",
    guideParagraphs: [
      "Backend and database engineers reach for UUIDs, cryptographic checksums, and epoch timestamp conversions dozens of times a week. ToolVista combines all three in a fast, zero-latency browser workspace.",
      "Generate up to 50 RFC 4122 version-4 UUIDs at once (with optional uppercase or hyphen-free formatting), compute hardware-accelerated SHA-1, SHA-256, SHA-384, and SHA-512 digests via Web Crypto SubtleCrypto, or convert 10-digit Unix seconds and 13-digit milliseconds into ISO 8601 UTC and local timezone strings.",
    ],
    steps: [
      "Switch between UUID v4 Generator, SHA-256 / 512 Hash, or Unix Timestamp.",
      "Adjust options or enter your input string / epoch number.",
      "Click any output row to copy immediately.",
    ],
    faqs: [
      {
        question: "Can two generated UUID v4 identifiers ever collide?",
        answer:
          "UUID v4 contains 122 cryptographically random bits (5.3 × 10³⁶ possibilities), making accidental collision practically impossible across astronomical scales.",
      },
      {
        question: "Does the Epoch converter support both seconds and milliseconds?",
        answer:
          "Yes—10-digit Unix timestamps (seconds) and 13-digit JavaScript timestamps (milliseconds) are detected and converted automatically.",
      },
    ],
  },
};
