"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Check } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

interface AppContextValue {
  darkMode: boolean;
  toggleDarkMode: () => void;
  showAdPreview: boolean;
  toggleAdPreview: () => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  pinnedSlugs: string[];
  togglePin: (slug: string, toolName?: string) => void;
  recentSlugs: string[];
  recordVisit: (slug: string) => void;
  notify: (message: string) => void;
}

const AppContext = createContext<AppContextValue>({
  darkMode: false,
  toggleDarkMode: () => {},
  showAdPreview: SITE_CONFIG.adsense.defaultAdPreview,
  toggleAdPreview: () => {},
  commandOpen: false,
  setCommandOpen: () => {},
  pinnedSlugs: [],
  togglePin: () => {},
  recentSlugs: [],
  recordVisit: () => {},
  notify: () => {},
});

function readPreference(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function savePreference(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* Session-only preferences */ }
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);
  const [showAdPreview, setShowAdPreview] = useState<boolean>(
    SITE_CONFIG.adsense.defaultAdPreview
  );
  const [commandOpen, setCommandOpen] = useState(false);
  const [pinnedSlugs, setPinnedSlugs] = useState<string[]>([]);
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const savedTheme = readPreference("tv_theme_v2");
    const isDark = savedTheme === "dark";
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);

    const savedAds = readPreference("tv_pro_ad_preview");
    if (savedAds !== null) {
      setShowAdPreview(savedAds === "true");
    }

    try {
      const savedPins = JSON.parse(
        readPreference("tv_pinned_tools") || "[]"
      );
      if (Array.isArray(savedPins)) setPinnedSlugs(savedPins);
      const savedRecents = JSON.parse(
        readPreference("tv_recent_tools") || "[]"
      );
      if (Array.isArray(savedRecents)) setRecentSlugs(savedRecents);
    } catch {
      // Ignore malformed storage
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const notify = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2000);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      savePreference("tv_theme_v2", next ? "dark" : "light");
      return next;
    });
  }, []);

  const toggleAdPreview = useCallback(() => {
    setShowAdPreview((prev) => {
      const next = !prev;
      savePreference("tv_pro_ad_preview", String(next));
      return next;
    });
  }, []);

  const togglePin = useCallback((slug: string, toolName?: string) => {
    setPinnedSlugs((prev) => {
      const removing = prev.includes(slug);
      const next = removing
        ? prev.filter((s) => s !== slug)
        : [slug, ...prev];
      savePreference("tv_pinned_tools", JSON.stringify(next));
      setToastMessage(
        removing
          ? `Removed ${toolName || "tool"} from pinned`
          : `Pinned ${toolName || "tool"} to top`
      );
      return next;
    });
  }, []);

  const recordVisit = useCallback((slug: string) => {
    setRecentSlugs((prev) => {
      const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, 6);
      savePreference("tv_recent_tools", JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        darkMode,
        toggleDarkMode,
        showAdPreview,
        toggleAdPreview,
        commandOpen,
        setCommandOpen,
        pinnedSlugs,
        togglePin,
        recentSlugs,
        recordVisit,
        notify,
      }}
    >
      {children}

      {/* Crisp Tactile Bottom-Right Toast */}
      {toastMessage && (
        <div role="status" className="animate-fade-up fixed bottom-5 right-5 z-[90] flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/20">
          <Check className="h-3.5 w-3.5 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useAppPreferences() {
  return useContext(AppContext);
}
