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

export function ToolRenderer({ slug }: { slug: string }) {
  switch (slug) {
    case "emi-calculator":
      return <EmiCalculatorClient />;
    case "gst-margin-calculator":
      return <GstMarginClient />;
    case "age-bmi-calculator":
      return <AgeBmiClient />;
    case "unit-converter":
      return <UnitConverterClient />;
    case "image-compressor":
      return <ImageCompressorClient />;
    case "image-to-pdf":
      return <ImageToPdfClient />;
    case "qr-code-generator":
      return <QrGeneratorClient />;
    case "image-color-extractor":
      return <ImageColorExtractorClient />;
    case "youtube-thumbnail-downloader":
      return <YoutubeThumbnailClient />;
    case "code-to-image":
      return <CodeToImageClient />;
    case "post-mockup-generator":
      return <PostMockupClient />;
    case "css-shadow-glass":
      return <CssShadowGlassClient />;
    case "color-converter-shades":
      return <ColorConverterShadesClient />;
    case "word-counter":
      return <WordCounterClient />;
    case "text-diff-checker":
      return <TextDiffClient />;
    case "slug-lorem-studio":
      return <SlugLoremClient />;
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
