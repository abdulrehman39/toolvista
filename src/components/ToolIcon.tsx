import React from "react";
import {
  Landmark,
  Percent,
  HeartPulse,
  ArrowLeftRight,
  ImageDown,
  FileText,
  QrCode,
  Pipette,
  PlaySquare,
  TerminalSquare,
  MessageSquareQuote,
  Layers,
  Palette,
  AlignLeft,
  GitCompare,
  Link2,
  ShieldCheck,
  Braces,
  Binary,
  KeyRound,
  Fingerprint,
} from "lucide-react";
import type { ToolIconName } from "@/config/site";

const ICON_MAP: Record<ToolIconName, React.ComponentType<{ className?: string }>> = {
  Landmark,
  Percent,
  HeartPulse,
  ArrowLeftRight,
  ImageDown,
  FileText,
  QrCode,
  Pipette,
  PlaySquare,
  TerminalSquare,
  MessageSquareQuote,
  Layers,
  Palette,
  AlignLeft,
  GitCompare,
  Link2,
  ShieldCheck,
  Braces,
  Binary,
  KeyRound,
  Fingerprint,
};

export function ToolIcon({
  name,
  className = "h-4 w-4",
}: {
  name: ToolIconName;
  className?: string;
}) {
  const Icon = ICON_MAP[name] || Landmark;
  return <Icon className={className} />;
}
