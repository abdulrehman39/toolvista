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
  | "Fingerprint";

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
  tagline: "Free Online Tools, Calculators, PDF & Developer Utilities",
  domain: "https://toolvista.app",
  contactEmail: "support@toolvista.app",

  analytics: {
    gtmId: "GTM-P6K2JZ2D",
    gaMeasurementId: "G-GT5QGKB8RN",
  },

  adsense: {
    defaultAdPreview: false,
    enableLiveAds: false,
    publisherId: "ca-pub-0000000000000000",
    slots: {
      headerLeaderboard: "1111111111",
      inContentRectangle: "2222222222",
      footerBanner: "3333333333",
    },
  },
};

export const CATEGORIES: {
  id: "all" | ToolCategory;
  label: string;
  shortLabel: string;
}[] = [
  { id: "all", label: "All Tools", shortLabel: "All" },
  { id: "finance", label: "Calculators & Units", shortLabel: "Calculators" },
  { id: "media", label: "Image, PDF & Media", shortLabel: "Image & PDF" },
  { id: "social", label: "Code & Social Mockups", shortLabel: "Mockups" },
  { id: "design", label: "CSS & Color Tools", shortLabel: "CSS & Color" },
  { id: "text", label: "Text & String Tools", shortLabel: "Text" },
  { id: "developer", label: "Coding & Security", shortLabel: "Coding" },
];

export const TOOLS: ToolMeta[] = [
  // 1. Calculators & Units
  {
    slug: "emi-calculator",
    name: "EMI & Loan Calculator",
    shortName: "EMI Calculator",
    description:
      "Calculate monthly loan installments with Reducing-Balance or Flat-Rate interest and yearly amortization.",
    category: "finance",
    categoryLabel: "Calculators & Units",
    cpcTier: "High CPC",
    iconName: "Landmark",
    keywords: ["emi", "loan", "mortgage", "installment", "amortization", "flat rate"],
  },
  {
    slug: "gst-margin-calculator",
    name: "GST, Tax & Profit Margin",
    shortName: "Tax & Margin",
    description:
      "Add or reverse-extract inclusive GST/VAT/Sales Tax and compute gross profit margin vs. markup.",
    category: "finance",
    categoryLabel: "Calculators & Units",
    cpcTier: "High CPC",
    iconName: "Percent",
    keywords: ["gst", "vat", "sales tax", "profit margin", "markup"],
  },
  {
    slug: "age-bmi-calculator",
    name: "Exact Age & BMI Calculator",
    shortName: "Age & BMI",
    description:
      "Find exact chronological age down to days and hours, plus Metric & Imperial Body Mass Index.",
    category: "finance",
    categoryLabel: "Calculators & Units",
    cpcTier: "Evergreen",
    iconName: "HeartPulse",
    keywords: ["age", "birthday", "dob", "bmi", "body mass index"],
  },
  {
    slug: "unit-converter",
    name: "Universal Unit Converter",
    shortName: "Unit Converter",
    description:
      "Convert Length, Weight, Temperature, Digital Storage, Area, and Speed across all standard units simultaneously.",
    category: "finance",
    categoryLabel: "Calculators & Units",
    cpcTier: "Evergreen",
    iconName: "ArrowLeftRight",
    keywords: ["unit converter", "cm to inches", "kg to lbs", "celsius fahrenheit", "mb to gb"],
    isNew: true,
  },

  // 2. Image, PDF & Media
  {
    slug: "image-compressor",
    name: "Image Compressor & Resizer",
    shortName: "Image Compressor",
    description:
      "Compress JPG, PNG, and WebP images up to 85% smaller and resize pixel dimensions locally.",
    category: "media",
    categoryLabel: "Image, PDF & Media",
    cpcTier: "High Traffic",
    iconName: "ImageDown",
    keywords: ["image compressor", "webp converter", "shrink photo", "resize image"],
  },
  {
    slug: "image-to-pdf",
    name: "Multi-Image to PDF",
    shortName: "Image to PDF",
    description:
      "Merge multiple JPG, PNG, or WebP photos into a clean, print-ready A4 or Letter PDF document.",
    category: "media",
    categoryLabel: "Image, PDF & Media",
    cpcTier: "High Traffic",
    iconName: "FileText",
    keywords: ["image to pdf", "jpg to pdf", "merge photos pdf", "png to pdf"],
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Studio (PNG & SVG)",
    shortName: "QR Generator",
    description:
      "Create permanent static QR codes for URLs, Wi-Fi auto-connect, and WhatsApp links in PNG or vector SVG.",
    category: "media",
    categoryLabel: "Image, PDF & Media",
    cpcTier: "High Traffic",
    iconName: "QrCode",
    keywords: ["qr code", "wifi qr", "whatsapp qr", "svg qr"],
  },
  {
    slug: "image-color-extractor",
    name: "Image Color Palette Extractor",
    shortName: "Color Extractor",
    description:
      "Extract dominant HEX/RGB color swatches from any uploaded photo and pick exact pixel colors on click.",
    category: "media",
    categoryLabel: "Image, PDF & Media",
    cpcTier: "High Traffic",
    iconName: "Pipette",
    keywords: ["color picker from image", "palette extractor", "eyedropper", "hex from image"],
    isNew: true,
  },
  {
    slug: "youtube-thumbnail-downloader",
    name: "YouTube Thumbnail Grabber",
    shortName: "YT Thumbnail",
    description:
      "Preview and download HD 1280×720 MaxRes, HQ, and MQ thumbnails from any YouTube video or Shorts link.",
    category: "media",
    categoryLabel: "Image, PDF & Media",
    cpcTier: "High Traffic",
    iconName: "PlaySquare",
    keywords: ["youtube thumbnail", "yt thumbnail downloader", "maxresdefault", "video cover"],
    isNew: true,
  },

  // 3. Social & Code Mockups (10015.io Classics)
  {
    slug: "code-to-image",
    name: "Code to Image Snippet Studio",
    shortName: "Code to Image",
    description:
      "Turn source code snippets into clean, high-DPI window cards with custom frames, padding, and themes.",
    category: "social",
    categoryLabel: "Code & Social Mockups",
    cpcTier: "High Traffic",
    iconName: "TerminalSquare",
    keywords: ["code to image", "carbon", "rayso", "code screenshot", "snippet card"],
    isNew: true,
  },
  {
    slug: "post-mockup-generator",
    name: "Social Post Mockup Generator",
    shortName: "Post Mockup",
    description:
      "Design clean X / Social post cards with custom handle, avatar, verified badge, and metrics, exported as PNG.",
    category: "social",
    categoryLabel: "Code & Social Mockups",
    cpcTier: "High Traffic",
    iconName: "MessageSquareQuote",
    keywords: ["tweet to image", "post mockup", "fake tweet generator", "social card"],
    isNew: true,
  },

  // 4. Design & CSS Tools
  {
    slug: "css-shadow-glass",
    name: "CSS Box-Shadow & Surface Studio",
    shortName: "CSS Studio",
    description:
      "Visually craft layered CSS box-shadows, borders, and frosted backdrop-blur surfaces with CSS & Tailwind export.",
    category: "design",
    categoryLabel: "CSS & Color Tools",
    cpcTier: "Evergreen",
    iconName: "Layers",
    keywords: ["box shadow generator", "glassmorphism css", "tailwind shadow", "css generator"],
    isNew: true,
  },
  {
    slug: "color-converter-shades",
    name: "Color Converter, Shades & Contrast",
    shortName: "Color & WCAG",
    description:
      "Convert HEX, RGB, and HSL, generate 10-step tint/shade scales, and verify WCAG AA/AAA text contrast.",
    category: "design",
    categoryLabel: "CSS & Color Tools",
    cpcTier: "Evergreen",
    iconName: "Palette",
    keywords: ["hex to rgb", "hsl converter", "color shades", "wcag contrast checker"],
    isNew: true,
  },

  // 5. Text & String Tools
  {
    slug: "word-counter",
    name: "Word Counter & Keyword Density",
    shortName: "Word Counter",
    description:
      "Count words, characters, sentences, reading time, keyword density, and convert text capitalization.",
    category: "text",
    categoryLabel: "Text & String Tools",
    cpcTier: "Evergreen",
    iconName: "AlignLeft",
    keywords: ["word counter", "character count", "case converter", "keyword density"],
  },
  {
    slug: "text-diff-checker",
    name: "Text Diff & Line Compare",
    shortName: "Diff Checker",
    description:
      "Compare two blocks of text or configuration files line-by-line to highlight exact additions and removals.",
    category: "text",
    categoryLabel: "Text & String Tools",
    cpcTier: "High Traffic",
    iconName: "GitCompare",
    keywords: ["diff checker", "text compare", "compare two texts", "line diff"],
    isNew: true,
  },
  {
    slug: "slug-lorem-studio",
    name: "Slugify, Line Dedupe & Lorem Ipsum",
    shortName: "Slug & Lines",
    description:
      "Generate clean URL slugs, sort or remove duplicate lines, and create structured placeholder copy.",
    category: "text",
    categoryLabel: "Text & String Tools",
    cpcTier: "Evergreen",
    iconName: "Link2",
    keywords: ["slug generator", "remove duplicate lines", "sort lines", "lorem ipsum"],
    isNew: true,
  },

  // 6. Coding & Security Tools (OnlineTools.com Classics)
  {
    slug: "password-generator",
    name: "Cryptographic Password Generator",
    shortName: "Password Gen",
    description:
      "Generate hardware-random passwords using Web Crypto API with bit-entropy scoring and bulk output.",
    category: "developer",
    categoryLabel: "Coding & Security",
    cpcTier: "High CPC",
    iconName: "ShieldCheck",
    keywords: ["password generator", "random password", "entropy", "security"],
  },
  {
    slug: "json-formatter",
    name: "JSON Formatter, Validator & Minifier",
    shortName: "JSON Studio",
    description:
      "Format, validate, minify, and alphabetically sort keys in JSON payloads locally in your browser.",
    category: "developer",
    categoryLabel: "Coding & Security",
    cpcTier: "High Traffic",
    iconName: "Braces",
    keywords: ["json formatter", "json validator", "minify json", "pretty print json"],
  },
  {
    slug: "base64-url-codec",
    name: "Base64, URL & HTML Entity Codec",
    shortName: "Base64 & URL",
    description:
      "Encode and decode UTF-8 Base64 strings, URL query parameters, and HTML character entities instantly.",
    category: "developer",
    categoryLabel: "Coding & Security",
    cpcTier: "High Traffic",
    iconName: "Binary",
    keywords: ["base64 encode", "base64 decode", "url encoder", "html entities"],
    isNew: true,
  },
  {
    slug: "jwt-decoder",
    name: "JWT Token Decoder & Inspector",
    shortName: "JWT Inspector",
    description:
      "Decode JSON Web Token headers, claims, and expiration timestamps offline without leaking bearer tokens.",
    category: "developer",
    categoryLabel: "Coding & Security",
    cpcTier: "High CPC",
    iconName: "KeyRound",
    keywords: ["jwt decoder", "json web token", "inspect jwt", "jwt exp"],
    isNew: true,
  },
  {
    slug: "uuid-hash-timestamp",
    name: "UUID v4, SHA Hash & Unix Epoch",
    shortName: "UUID, Hash & Time",
    description:
      "Generate bulk v4 UUIDs, compute SHA-256 / SHA-512 digests, and convert Unix timestamps to ISO dates.",
    category: "developer",
    categoryLabel: "Coding & Security",
    cpcTier: "High Traffic",
    iconName: "Fingerprint",
    keywords: ["uuid generator", "sha256 hash", "unix timestamp converter", "epoch time"],
    isNew: true,
  },
];

export function getToolBySlug(slug: string): ToolMeta | undefined {
  return TOOLS.find((t) => t.slug === slug);
}
