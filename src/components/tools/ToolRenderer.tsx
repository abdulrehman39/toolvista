"use client";
import dynamic from "next/dynamic";
import React from "react";
const EmiCalculatorClient = dynamic(() => import("@/components/tools/EmiCalculatorClient").then(m => m.EmiCalculatorClient));
const GstMarginClient = dynamic(() => import("@/components/tools/GstMarginClient").then(m => m.GstMarginClient));
const AgeBmiClient = dynamic(() => import("@/components/tools/AgeBmiClient").then(m => m.AgeBmiClient));
const UnitConverterClient = dynamic(() => import("@/components/tools/UnitConverterClient").then(m => m.UnitConverterClient));
const ImageCompressorClient = dynamic(() => import("@/components/tools/ImageCompressorClient").then(m => m.ImageCompressorClient));
const ImageToPdfClient = dynamic(() => import("@/components/tools/ImageToPdfClient").then(m => m.ImageToPdfClient));
const QrGeneratorClient = dynamic(() => import("@/components/tools/QrGeneratorClient").then(m => m.QrGeneratorClient));
const ImageColorExtractorClient = dynamic(() => import("@/components/tools/ImageColorExtractorClient").then(m => m.ImageColorExtractorClient));
const YoutubeThumbnailClient = dynamic(() => import("@/components/tools/YoutubeThumbnailClient").then(m => m.YoutubeThumbnailClient));
const CodeToImageClient = dynamic(() => import("@/components/tools/CodeToImageClient").then(m => m.CodeToImageClient));
const PostMockupClient = dynamic(() => import("@/components/tools/PostMockupClient").then(m => m.PostMockupClient));
const CssShadowGlassClient = dynamic(() => import("@/components/tools/CssShadowGlassClient").then(m => m.CssShadowGlassClient));
const ColorConverterShadesClient = dynamic(() => import("@/components/tools/ColorConverterShadesClient").then(m => m.ColorConverterShadesClient));
const WordCounterClient = dynamic(() => import("@/components/tools/WordCounterClient").then(m => m.WordCounterClient));
const TextDiffClient = dynamic(() => import("@/components/tools/TextDiffClient").then(m => m.TextDiffClient));
const SlugLoremClient = dynamic(() => import("@/components/tools/SlugLoremClient").then(m => m.SlugLoremClient));
const PasswordGeneratorClient = dynamic(() => import("@/components/tools/PasswordGeneratorClient").then(m => m.PasswordGeneratorClient));
const JsonFormatterClient = dynamic(() => import("@/components/tools/JsonFormatterClient").then(m => m.JsonFormatterClient));
const Base64UrlCodecClient = dynamic(() => import("@/components/tools/Base64UrlCodecClient").then(m => m.Base64UrlCodecClient));
const JwtDecoderClient = dynamic(() => import("@/components/tools/JwtDecoderClient").then(m => m.JwtDecoderClient));
const UuidHashTimestampClient = dynamic(() => import("@/components/tools/UuidHashTimestampClient").then(m => m.UuidHashTimestampClient));
const InvoiceGeneratorClient = dynamic(() => import("@/components/tools/InvoiceGeneratorClient").then(m => m.InvoiceGeneratorClient));
const PaymentFeeClient = dynamic(() => import("@/components/tools/PaymentFeeClient").then(m => m.PaymentFeeClient));
const CompoundInterestClient = dynamic(() => import("@/components/tools/CompoundInterestClient").then(m => m.CompoundInterestClient));
const SalaryRoasClient = dynamic(() => import("@/components/tools/SalaryRoasClient").then(m => m.SalaryRoasClient));
const PdfMergerSplitterClient = dynamic(() => import("@/components/tools/PdfMergerSplitterClient").then(m => m.PdfMergerSplitterClient));
const PassportPhotoClient = dynamic(() => import("@/components/tools/PassportPhotoClient").then(m => m.PassportPhotoClient));
const ImageCropperExifClient = dynamic(() => import("@/components/tools/ImageCropperExifClient").then(m => m.ImageCropperExifClient));
const FaviconGeneratorClient = dynamic(() => import("@/components/tools/FaviconGeneratorClient").then(m => m.FaviconGeneratorClient));
const SeoSerpPreviewClient = dynamic(() => import("@/components/tools/SeoSerpPreviewClient").then(m => m.SeoSerpPreviewClient));
const JsonToCsvClient = dynamic(() => import("@/components/tools/JsonToCsvClient").then(m => m.JsonToCsvClient));
const RegexTesterClient = dynamic(() => import("@/components/tools/RegexTesterClient").then(m => m.RegexTesterClient));
const TypingSpeedTestClient = dynamic(() => import("@/components/tools/TypingSpeedTestClient").then(m => m.TypingSpeedTestClient));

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
