import type { ToolCategory } from "@/config/site";

export const CATEGORY_ACCENTS: Record<
  ToolCategory,
  {
    iconBox: string;
    iconBoxHover: string;
    label: string;
    dot: string;
  }
> = {
  finance: {
    iconBox:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400",
    iconBoxHover:
      "group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white dark:group-hover:border-emerald-500 dark:group-hover:bg-emerald-500 dark:group-hover:text-white",
    label: "text-emerald-600 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  media: {
    iconBox:
      "border-blue-500/20 bg-blue-500/10 text-blue-600 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400",
    iconBoxHover:
      "group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white dark:group-hover:border-blue-500 dark:group-hover:bg-blue-500 dark:group-hover:text-white",
    label: "text-blue-600 dark:text-blue-400",
    dot: "bg-blue-500",
  },
  social: {
    iconBox:
      "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-400",
    iconBoxHover:
      "group-hover:border-violet-600 group-hover:bg-violet-600 group-hover:text-white dark:group-hover:border-violet-500 dark:group-hover:bg-violet-500 dark:group-hover:text-white",
    label: "text-violet-600 dark:text-violet-400",
    dot: "bg-violet-500",
  },
  design: {
    iconBox:
      "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400",
    iconBoxHover:
      "group-hover:border-amber-600 group-hover:bg-amber-600 group-hover:text-white dark:group-hover:border-amber-500 dark:group-hover:bg-amber-500 dark:group-hover:text-white",
    label: "text-amber-600 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  text: {
    iconBox:
      "border-sky-500/20 bg-sky-500/10 text-sky-600 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-400",
    iconBoxHover:
      "group-hover:border-sky-600 group-hover:bg-sky-600 group-hover:text-white dark:group-hover:border-sky-500 dark:group-hover:bg-sky-500 dark:group-hover:text-white",
    label: "text-sky-600 dark:text-sky-400",
    dot: "bg-sky-500",
  },
  developer: {
    iconBox:
      "border-rose-500/20 bg-rose-500/10 text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400",
    iconBoxHover:
      "group-hover:border-rose-600 group-hover:bg-rose-600 group-hover:text-white dark:group-hover:border-rose-500 dark:group-hover:bg-rose-500 dark:group-hover:text-white",
    label: "text-rose-600 dark:text-rose-400",
    dot: "bg-rose-500",
  },
};
