const adId = process.env.NEXT_PUBLIC_ADSENSE_ID || "";
const validPublisher = /^ca-pub-(?!0{16}$)\d{16}$/.test(adId);

export type ToolCategory =
  | "finance"
  | "media"
  | "social"
  | "design"
  | "text"
  | "developer";

export type ToolIconName =
  | "Landmark"
  | "Percent"
  | "HeartPulse"
  | "ArrowLeftRight"
  | "ImageDown"
  | "FileText"
  | "QrCode"
  | "Pipette"
  | "PlaySquare"
  | "TerminalSquare"
  | "MessageSquareQuote"
  | "Layers"
  | "Palette"
  | "AlignLeft"
  | "GitCompare"
  | "Link2"
  | "ShieldCheck"
  | "Braces"
  | "Binary"
  | "KeyRound"
  | "Fingerprint"
  | "Receipt"
  | "CreditCard"
  | "TrendingUp"
  | "Briefcase"
  | "Files"
  | "UserSquare2"
  | "Crop"
  | "AppWindow"
  | "SearchCheck"
  | "FileSpreadsheet"
  | "Regex"
  | "Keyboard";

export interface ToolMeta {
  slug: string;
  name: string;
  seoTitle?: string;
  shortName: string;
  description: string;
  category: ToolCategory;
  categoryLabel: string;
  cpcTier: "High CPC" | "High Traffic" | "Evergreen";
  iconName: ToolIconName;
  keywords: string[];
  isNew?: boolean;
}

export const SITE_CONFIG = {
  name: "ToolVista",
  tagline: "33+ Free Online Tools, PDF & Calculators",
  domain: "https://toolvista.app",
  contactEmail: "support@toolvista.app",

  analytics: {
    gtmId: "GTM-P6K2JZ2D",
    gaMeasurementId: "G-GT5QGKB8RN",
  },

  adsense: {
    defaultAdPreview: false,
    enableLiveAds:
      validPublisher && process.env.NEXT_PUBLIC_ADS_ENABLED === "true",
    publisherId: validPublisher ? adId : "",
    slots: {
      headerLeaderboard: process.env.NEXT_PUBLIC_AD_HEADER || "",
      inContentRectangle: process.env.NEXT_PUBLIC_AD_CONTENT || "",
      footerBanner: process.env.NEXT_PUBLIC_AD_FOOTER || "",
    },
  },
};

export const CATEGORIES: {
  id: "all" | ToolCategory;
  label: string;
  shortLabel: string;
}[] = [
  { id: "all", label: "All Tools", shortLabel: "All" },
  {
    id: "finance",
    label: "Finance, Business & Calculators",
    shortLabel: "Finance",
  },
  { id: "media", label: "PDF, Image & Photo Tools", shortLabel: "PDF & Image" },
  {
    id: "social",
    label: "Creator, SEO & Mockup Tools",
    shortLabel: "Creator & SEO",
  },
  {
    id: "design",
    label: "CSS, Favicon & Color Tools",
    shortLabel: "Design & CSS",
  },
  {
    id: "text",
    label: "Text, Typing & String Tools",
    shortLabel: "Text & Typing",
  },
  {
    id: "developer",
    label: "Developer, Data & Security",
    shortLabel: "Developer",
  },
];

export const TOOLS: ToolMeta[] = [
  // =========================================================
  // 1. FINANCE, BUSINESS & CALCULATORS (8 Tools — Highest CPC)
  // =========================================================
  {
    slug: "invoice-generator",
    name: "Free PDF Invoice Generator",
    shortName: "Invoice Maker",
    description:
      "Create and download clean, watermark-free A4 PDF invoices with custom logo, line items, discounts, and GST/VAT tax.",
    category: "finance",
    categoryLabel: "Finance, Business & Calculators",
    cpcTier: "High CPC",
    iconName: "Receipt",
    keywords: [
      "invoice generator",
      "free invoice generator pdf",
      "online invoice maker",
      "freelance invoice template",
      "create invoice online free",
    ],
    isNew: true,
  },
  {
    slug: "emi-calculator",
    name: "EMI & Loan Calculator",
    shortName: "EMI Calculator",
    description:
      "Calculate monthly loan installments with Reducing-Balance or Flat-Rate interest and yearly amortization.",
    category: "finance",
    categoryLabel: "Finance, Business & Calculators",
    cpcTier: "High CPC",
    iconName: "Landmark",
    keywords: [
      "emi calculator",
      "loan calculator",
      "home loan emi",
      "car loan calculator",
      "flat vs reducing interest",
    ],
  },
  {
    slug: "payment-fee-calculator",
    name: "PayPal, Stripe & Freelance Fee Calculator",
    shortName: "PayPal & Stripe Fee",
    description:
      "Estimate PayPal, Stripe, Upwork, and Fiverr processing fees—or reverse-calculate how much to invoice to receive your target net payout.",
    category: "finance",
    categoryLabel: "Finance, Business & Calculators",
    cpcTier: "High CPC",
    iconName: "CreditCard",
    keywords: [
      "paypal fee calculator",
      "stripe fee calculator",
      "reverse paypal calculator",
      "upwork fee calculator",
      "fiverr fee calculator",
    ],
    isNew: true,
  },
  {
    slug: "compound-interest-calculator",
    name: "Compound Interest & SIP Investment Calculator",
    shortName: "Compound Interest",
    description:
      "Forecast long-term wealth growth from initial lump-sum deposits and monthly SIP contributions with year-by-year compounding charts.",
    category: "finance",
    categoryLabel: "Finance, Business & Calculators",
    cpcTier: "High CPC",
    iconName: "TrendingUp",
    keywords: [
      "compound interest calculator",
      "sip calculator",
      "investment growth calculator",
      "monthly compound interest",
      "savings calculator",
    ],
    isNew: true,
  },
  {
    slug: "gst-margin-calculator",
    name: "GST, Tax & Profit Margin",
    shortName: "Tax & Margin",
    description:
      "Add or reverse-extract inclusive GST/VAT/Sales Tax and compute gross profit margin vs. markup.",
    category: "finance",
    categoryLabel: "Finance, Business & Calculators",
    cpcTier: "High CPC",
    iconName: "Percent",
    keywords: [
      "gst calculator",
      "vat calculator",
      "sales tax calculator",
      "profit margin calculator",
      "markup calculator",
    ],
  },
  {
    slug: "salary-roas-calculator",
    name: "Salary to Hourly & Break-Even ROAS Calculator",
    shortName: "Salary & ROAS",
    description:
      "Convert hourly wages into weekly, monthly, and annual salaries—or compute e-commerce Ad ROAS, Break-Even ROAS, and net ad profit.",
    category: "finance",
    categoryLabel: "Finance, Business & Calculators",
    cpcTier: "High CPC",
    iconName: "Briefcase",
    keywords: [
      "salary to hourly calculator",
      "hourly to salary converter",
      "roas calculator",
      "break even roas calculator",
      "ad spend profit calculator",
    ],
    isNew: true,
  },
  {
    slug: "age-bmi-calculator",
    name: "Exact Age & BMI Calculator",
    shortName: "Age & BMI",
    description:
      "Find exact chronological age down to days and hours, plus Metric & Imperial Body Mass Index.",
    category: "finance",
    categoryLabel: "Finance, Business & Calculators",
    cpcTier: "Evergreen",
    iconName: "HeartPulse",
    keywords: [
      "age calculator",
      "date of birth calculator",
      "bmi calculator",
      "bmi tester with age",
      "body mass index",
    ],
  },
  {
    slug: "unit-converter",
    name: "Universal Unit Converter",
    shortName: "Unit Converter",
    description:
      "Convert Length, Weight, Temperature, Digital Storage, Area (incl. Marla/Kanal), and Speed across all units simultaneously.",
    category: "finance",
    categoryLabel: "Finance, Business & Calculators",
    cpcTier: "Evergreen",
    iconName: "ArrowLeftRight",
    keywords: [
      "unit converter",
      "cm to inches",
      "kg to lbs",
      "marla to sq ft",
      "mb to gb converter",
    ],
  },

  // =========================================================
  // 2. PDF, IMAGE & PHOTO TOOLS (8 Tools — Highest Traffic)
  // =========================================================
  {
    slug: "pdf-merger-splitter",
    name: "Merge PDF & Split / Delete PDF Pages",
    shortName: "Merge & Split PDF",
    description:
      "Combine multiple PDF documents into one file or extract/remove specific PDF pages 100% privately inside your browser.",
    category: "media",
    categoryLabel: "PDF, Image & Photo Tools",
    cpcTier: "High Traffic",
    iconName: "Files",
    keywords: [
      "merge pdf",
      "pdf split and merge online",
      "pdf merge and split online",
      "combine pdf online free",
      "split pdf pages",
      "delete pages from pdf",
      "extract pdf pages offline",
    ],
    isNew: true,
  },
  {
    slug: "image-to-pdf",
    name: "Multi-Image to PDF Converter",
    shortName: "Image to PDF",
    description:
      "Merge multiple JPG, PNG, or WebP photos into a clean, print-ready A4 or Letter PDF document.",
    category: "media",
    categoryLabel: "PDF, Image & Photo Tools",
    cpcTier: "High Traffic",
    iconName: "FileText",
    keywords: [
      "image to pdf",
      "jpg to pdf",
      "png to pdf converter",
      "merge photos into pdf",
    ],
  },
  {
    slug: "image-compressor",
    name: "Image Compressor & Resizer",
    shortName: "Image Compressor",
    description:
      "Resize JPG, PNG and WebP images locally and compare file sizes before downloading.",
    category: "media",
    categoryLabel: "PDF, Image & Photo Tools",
    cpcTier: "High Traffic",
    iconName: "ImageDown",
    keywords: [
      "image compressor",
      "compress image to 50kb",
      "reduce photo size in kb",
      "webp converter",
    ],
  },
  {
    slug: "passport-photo-maker",
    name: "Passport & Visa Size Photo Maker",
    shortName: "Passport Photo",
    description:
      "Crop and format photos to exact US 2×2 inch, UK/Schengen/PK 35×45 mm, or India visa specs—export single image or printable 4×6 sheet.",
    category: "media",
    categoryLabel: "PDF, Image & Photo Tools",
    cpcTier: "High Traffic",
    iconName: "UserSquare2",
    keywords: [
      "passport photo maker",
      "visa photo maker",
      "biometric photo maker",
      "2x2 inch photo online",
      "35x45mm passport photo",
      "visa photo resizer",
      "printable 4x6 passport sheet",
    ],
    isNew: true,
  },
  {
    slug: "image-cropper-exif",
    name: "Image Aspect Cropper & EXIF Remover",
    shortName: "Crop & Strip EXIF",
    description:
      "Crop photos to exact 1:1, 16:9, 9:16, or 4:5 ratios while stripping hidden GPS location and camera EXIF metadata.",
    category: "media",
    categoryLabel: "PDF, Image & Photo Tools",
    cpcTier: "High Traffic",
    iconName: "Crop",
    keywords: [
      "image cropper online",
      "remove exif data",
      "exif metadata stripping tool",
      "strip photo gps metadata",
      "16:9 aspect ratio cropper",
    ],
    isNew: true,
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Studio (PNG & SVG)",
    shortName: "QR Generator",
    description:
      "Create permanent static QR codes for URLs, Wi-Fi auto-connect, and WhatsApp links in PNG or vector SVG.",
    category: "media",
    categoryLabel: "PDF, Image & Photo Tools",
    cpcTier: "High Traffic",
    iconName: "QrCode",
    keywords: [
      "qr code generator",
      "qr code png maker",
      "wifi qr code",
      "whatsapp qr generator",
      "svg qr code free",
    ],
  },
  {
    slug: "image-color-extractor",
    name: "Image Color Palette Extractor",
    shortName: "Color Extractor",
    description:
      "Extract dominant HEX/RGB color swatches from any uploaded photo and pick exact pixel colors on click.",
    category: "media",
    categoryLabel: "PDF, Image & Photo Tools",
    cpcTier: "High Traffic",
    iconName: "Pipette",
    keywords: [
      "image color picker",
      "extract palette from image",
      "hex code from photo",
    ],
  },
  {
    slug: "youtube-thumbnail-downloader",
    name: "YouTube Thumbnail Grabber",
    shortName: "YT Thumbnail",
    description:
      "Preview and download HD 1280×720 MaxRes, HQ, and MQ thumbnails from any YouTube video or Shorts link.",
    category: "media",
    categoryLabel: "PDF, Image & Photo Tools",
    cpcTier: "High Traffic",
    iconName: "PlaySquare",
    keywords: [
      "youtube thumbnail downloader",
      "yt thumbnail",
      "save yt thumbnail hd",
      "maxresdefault grabber",
    ],
  },

  // =========================================================
  // 3. CREATOR, SEO & MOCKUP TOOLS (3 Tools)
  // =========================================================
  {
    slug: "seo-serp-preview",
    name: "Google SERP & Social Meta Tag Simulator",
    shortName: "SERP & OG Preview",
    description:
      "Preview how your title, URL, and meta description appear on Google Search, X/Twitter, and WhatsApp—plus generate ready HTML meta tags.",
    category: "social",
    categoryLabel: "Creator, SEO & Mockup Tools",
    cpcTier: "High CPC",
    iconName: "SearchCheck",
    keywords: [
      "google serp simulator",
      "seo meta tag generator",
      "open graph preview tool",
      "title pixel width checker",
    ],
    isNew: true,
  },
  {
    slug: "code-to-image",
    name: "Code to Image Snippet Studio",
    shortName: "Code to Image",
    description:
      "Turn source code snippets into clean, high-DPI window cards with custom frames, padding, and themes.",
    category: "social",
    categoryLabel: "Creator, SEO & Mockup Tools",
    cpcTier: "High Traffic",
    iconName: "TerminalSquare",
    keywords: [
      "code to image",
      "code screenshot generator",
      "carbon code snippet",
    ],
  },
  {
    slug: "post-mockup-generator",
    name: "Social Post Mockup Generator",
    shortName: "Post Mockup",
    description:
      "Design clean X / Social post cards with custom handle, avatar, verified badge, and metrics, exported as PNG.",
    category: "social",
    categoryLabel: "Creator, SEO & Mockup Tools",
    cpcTier: "High Traffic",
    iconName: "MessageSquareQuote",
    keywords: ["tweet to image", "social post mockup", "x post card generator"],
  },

  // =========================================================
  // 4. CSS, FAVICON & COLOR TOOLS (3 Tools)
  // =========================================================
  {
    slug: "favicon-generator",
    name: "Favicon & App Icon Pack Generator",
    shortName: "Favicon Maker",
    description:
      "Create crisp favicons from custom initials, symbols, or uploaded logos—export 16×16, 32×32, 180×180 Apple Touch, and 512×512 PNGs.",
    category: "design",
    categoryLabel: "CSS, Favicon & Color Tools",
    cpcTier: "Evergreen",
    iconName: "AppWindow",
    keywords: [
      "favicon generator",
      "text to favicon",
      "apple touch icon generator",
      "png to favicon pack",
    ],
    isNew: true,
  },
  {
    slug: "css-shadow-glass",
    name: "CSS Box-Shadow & Surface Studio",
    shortName: "CSS Studio",
    description:
      "Visually craft layered CSS box-shadows, borders, and frosted backdrop-blur surfaces with CSS & Tailwind export.",
    category: "design",
    categoryLabel: "CSS, Favicon & Color Tools",
    cpcTier: "Evergreen",
    iconName: "Layers",
    keywords: [
      "css box shadow generator",
      "glassmorphism generator",
      "tailwind shadow generator",
    ],
  },
  {
    slug: "color-converter-shades",
    name: "Color Converter, Shades & Contrast",
    shortName: "Color & WCAG",
    description:
      "Convert HEX, RGB, and HSL, generate 10-step tint/shade scales, and verify WCAG AA/AAA text contrast.",
    category: "design",
    categoryLabel: "CSS, Favicon & Color Tools",
    cpcTier: "Evergreen",
    iconName: "Palette",
    keywords: [
      "hex to rgb converter",
      "hsl color converter",
      "wcag contrast checker",
    ],
  },

  // =========================================================
  // 5. TEXT, TYPING & STRING TOOLS (4 Tools)
  // =========================================================
  {
    slug: "typing-speed-test",
    name: "Typing Speed Test (WPM & Certificate)",
    shortName: "Typing Test",
    description:
      "Measure your live Words Per Minute (WPM), CPM, and accuracy across 15s, 30s, or 60s tests—and download a 2x PNG score card.",
    category: "text",
    categoryLabel: "Text, Typing & String Tools",
    cpcTier: "High Traffic",
    iconName: "Keyboard",
    keywords: [
      "typing speed test",
      "1 minute typing test",
      "wpm test online",
      "check typing speed free",
    ],
    isNew: true,
  },
  {
    slug: "word-counter",
    name: "Word Counter & Keyword Density",
    shortName: "Word Counter",
    description:
      "Count words, characters, sentences, reading time, keyword density, and convert text capitalization.",
    category: "text",
    categoryLabel: "Text, Typing & String Tools",
    cpcTier: "Evergreen",
    iconName: "AlignLeft",
    keywords: [
      "word counter",
      "character counter",
      "case converter",
      "keyword density checker",
    ],
  },
  {
    slug: "text-diff-checker",
    name: "Text Diff & Line Compare",
    shortName: "Diff Checker",
    description:
      "Compare two blocks of text or configuration files line-by-line to highlight exact additions and removals.",
    category: "text",
    categoryLabel: "Text, Typing & String Tools",
    cpcTier: "High Traffic",
    iconName: "GitCompare",
    keywords: ["diff checker", "text compare online", "compare two files"],
  },
  {
    slug: "slug-lorem-studio",
    name: "Slugify, Line Dedupe & Lorem Ipsum",
    shortName: "Slug & Lines",
    description:
      "Generate clean URL slugs, sort or remove duplicate lines, and create structured placeholder copy.",
    category: "text",
    categoryLabel: "Text, Typing & String Tools",
    cpcTier: "Evergreen",
    iconName: "Link2",
    keywords: [
      "url slug generator",
      "remove duplicate lines",
      "lorem ipsum generator",
    ],
  },

  // =========================================================
  // 6. DEVELOPER, DATA & SECURITY (7 Tools)
  // =========================================================
  {
    slug: "json-to-csv",
    name: "JSON to CSV & CSV to JSON Converter",
    shortName: "JSON ↔ CSV",
    description:
      "Flatten nested JSON arrays into Excel-ready CSV spreadsheets with live table preview, or convert CSV rows back into JSON.",
    category: "developer",
    categoryLabel: "Developer, Data & Security",
    cpcTier: "High Traffic",
    iconName: "FileSpreadsheet",
    keywords: [
      "json to csv converter",
      "csv to json online",
      "convert json to excel csv",
      "flatten json to csv",
    ],
    isNew: true,
  },
  {
    slug: "regex-tester",
    name: "Live Regex Tester & Match Highlighter",
    shortName: "Regex Tester",
    description:
      "Test JavaScript Regular Expressions in real time with inline match highlighting, capture groups, and common validation presets.",
    category: "developer",
    categoryLabel: "Developer, Data & Security",
    cpcTier: "High Traffic",
    iconName: "Regex",
    keywords: [
      "regex tester",
      "online regex tester",
      "regex checker",
      "match regex online",
      "regular expression tester online",
      "javascript regex debugger",
      "email regex pattern",
    ],
    isNew: true,
  },
  {
    slug: "json-formatter",
    name: "JSON Formatter, Validator & Minifier",
    shortName: "JSON Studio",
    description:
      "Format, validate, minify, and alphabetically sort keys in JSON payloads locally in your browser.",
    category: "developer",
    categoryLabel: "Developer, Data & Security",
    cpcTier: "High Traffic",
    iconName: "Braces",
    keywords: [
      "json formatter",
      "json validator",
      "beautify json",
      "minify json",
    ],
  },
  {
    slug: "password-generator",
    name: "Cryptographic Password Generator",
    shortName: "Password Gen",
    description:
      "Generate hardware-random passwords using Web Crypto API with bit-entropy scoring and bulk output.",
    category: "developer",
    categoryLabel: "Developer, Data & Security",
    cpcTier: "High CPC",
    iconName: "ShieldCheck",
    keywords: [
      "password generator",
      "strong random password",
      "secure password maker",
    ],
  },
  {
    slug: "base64-url-codec",
    name: "Base64, URL & HTML Entity Codec",
    shortName: "Base64 & URL",
    description:
      "Encode and decode UTF-8 Base64 strings, URL query parameters, and HTML character entities instantly.",
    category: "developer",
    categoryLabel: "Developer, Data & Security",
    cpcTier: "High Traffic",
    iconName: "Binary",
    keywords: [
      "base64 encode",
      "base64 decode",
      "url encoder decoder",
      "html entity encoder",
    ],
  },
  {
    slug: "jwt-decoder",
    name: "JWT Token Decoder & Inspector",
    shortName: "JWT Inspector",
    description:
      "Decode JSON Web Token headers, claims, and expiration timestamps offline without leaking bearer tokens.",
    category: "developer",
    categoryLabel: "Developer, Data & Security",
    cpcTier: "High CPC",
    iconName: "KeyRound",
    keywords: ["jwt decoder", "json web token inspector", "decode jwt offline"],
  },
  {
    slug: "uuid-hash-timestamp",
    name: "UUID v4, SHA Hash & Unix Epoch",
    shortName: "UUID, Hash & Time",
    description:
      "Generate bulk v4 UUIDs, compute SHA-256 / SHA-512 digests, and convert Unix timestamps to ISO dates.",
    category: "developer",
    categoryLabel: "Developer, Data & Security",
    cpcTier: "High Traffic",
    iconName: "Fingerprint",
    keywords: [
      "uuid v4 generator",
      "sha256 hash online",
      "unix timestamp converter",
    ],
  },
];

export function getToolBySlug(slug: string): ToolMeta | undefined {
  return TOOLS.find((t) => t.slug === slug);
}
