import React from "react";
import { EmiCalculatorClient } from "@/components/tools/EmiCalculatorClient";
import { GstMarginClient } from "@/components/tools/GstMarginClient";
import { AgeBmiClient } from "@/components/tools/AgeBmiClient";
import { UnitConverterClient } from "@/components/tools/UnitConverterClient";
import { ImageCompressorClient } from "@/components/tools/ImageCompressorClient";
import { ImageToPdfClient } from "@/components/tools/ImageToPdfClient";
import { QrGeneratorClient } from "@/components/tools/QrGeneratorClient";
import { ImageColorExtractorClient } from "@/components/tools/ImageColorExtractorClient";
import { YoutubeThumbnailClient } from "@/components/tools/YoutubeThumbnailClient";
import { CodeToImageClient } from "@/components/tools/CodeToImageClient";
import { PostMockupClient } from "@/components/tools/PostMockupClient";
import { CssShadowGlassClient } from "@/components/tools/CssShadowGlassClient";
import { ColorConverterShadesClient } from "@/components/tools/ColorConverterShadesClient";
import { WordCounterClient } from "@/components/tools/WordCounterClient";
import { TextDiffClient } from "@/components/tools/TextDiffClient";
import { SlugLoremClient } from "@/components/tools/SlugLoremClient";
import { PasswordGeneratorClient } from "@/components/tools/PasswordGeneratorClient";
import { JsonFormatterClient } from "@/components/tools/JsonFormatterClient";
import { Base64UrlCodecClient } from "@/components/tools/Base64UrlCodecClient";
import { JwtDecoderClient } from "@/components/tools/JwtDecoderClient";
import { UuidHashTimestampClient } from "@/components/tools/UuidHashTimestampClient";
import { InvoiceGeneratorClient } from "@/components/tools/InvoiceGeneratorClient";
import { PaymentFeeClient } from "@/components/tools/PaymentFeeClient";
import { CompoundInterestClient } from "@/components/tools/CompoundInterestClient";
import { SalaryRoasClient } from "@/components/tools/SalaryRoasClient";
import { PdfMergerSplitterClient } from "@/components/tools/PdfMergerSplitterClient";
import { PassportPhotoClient } from "@/components/tools/PassportPhotoClient";
import { ImageCropperExifClient } from "@/components/tools/ImageCropperExifClient";
import { FaviconGeneratorClient } from "@/components/tools/FaviconGeneratorClient";
import { SeoSerpPreviewClient } from "@/components/tools/SeoSerpPreviewClient";
import { JsonToCsvClient } from "@/components/tools/JsonToCsvClient";
import { RegexTesterClient } from "@/components/tools/RegexTesterClient";
import { TypingSpeedTestClient } from "@/components/tools/TypingSpeedTestClient";

export function ToolRenderer({ slug }: { slug: string }) {
  switch (slug) {
    case "invoice-generator":
      return <InvoiceGeneratorClient />;
    case "emi-calculator":
      return <EmiCalculatorClient />;
    case "payment-fee-calculator":
      return <PaymentFeeClient />;
    case "compound-interest-calculator":
      return <CompoundInterestClient />;
    case "salary-roas-calculator":
      return <SalaryRoasClient />;
    case "gst-margin-calculator":
      return <GstMarginClient />;
    case "age-bmi-calculator":
      return <AgeBmiClient />;
    case "unit-converter":
      return <UnitConverterClient />;
    case "pdf-merger-splitter":
      return <PdfMergerSplitterClient />;
    case "passport-photo-maker":
      return <PassportPhotoClient />;
    case "image-compressor":
      return <ImageCompressorClient />;
    case "image-to-pdf":
      return <ImageToPdfClient />;
    case "image-cropper-exif":
      return <ImageCropperExifClient />;
    case "qr-code-generator":
      return <QrGeneratorClient />;
    case "image-color-extractor":
      return <ImageColorExtractorClient />;
    case "seo-serp-preview":
      return <SeoSerpPreviewClient />;
    case "youtube-thumbnail-downloader":
      return <YoutubeThumbnailClient />;
    case "code-to-image":
      return <CodeToImageClient />;
    case "post-mockup-generator":
      return <PostMockupClient />;
    case "favicon-generator":
      return <FaviconGeneratorClient />;
    case "css-shadow-glass":
      return <CssShadowGlassClient />;
    case "color-converter-shades":
      return <ColorConverterShadesClient />;
    case "typing-speed-test":
      return <TypingSpeedTestClient />;
    case "word-counter":
      return <WordCounterClient />;
    case "text-diff-checker":
      return <TextDiffClient />;
    case "slug-lorem-studio":
      return <SlugLoremClient />;
    case "json-to-csv":
      return <JsonToCsvClient />;
    case "regex-tester":
      return <RegexTesterClient />;
    case "password-generator":
      return <PasswordGeneratorClient />;
    case "json-formatter":
      return <JsonFormatterClient />;
    case "base64-url-codec":
      return <Base64UrlCodecClient />;
    case "jwt-decoder":
      return <JwtDecoderClient />;
    case "uuid-hash-timestamp":
      return <UuidHashTimestampClient />;
    default:
      return null;
  }
}
