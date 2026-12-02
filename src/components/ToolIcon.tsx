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
  Receipt,
  CreditCard,
  TrendingUp,
  Briefcase,
  Files,
  UserSquare2,
  Crop,
  AppWindow,
  SearchCheck,
  FileSpreadsheet,
  Regex,
  Keyboard,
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
  Receipt,
  CreditCard,
  TrendingUp,
  Briefcase,
  Files,
  UserSquare2,
  Crop,
  AppWindow,
  SearchCheck,
  FileSpreadsheet,
  Regex,
  Keyboard,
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
