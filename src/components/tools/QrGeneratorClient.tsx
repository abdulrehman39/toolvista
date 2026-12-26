"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download } from "lucide-react";

export function QrGeneratorClient() {
  const [mode, setMode] = useState<"url" | "wifi" | "whatsapp">("url");
  const [text, setText] = useState("https://toolvista.app");
  const [ssid, setSsid] = useState("Office_WiFi_5G");
  const [wifiPass, setWifiPass] = useState("Welcome2026!");
  const [wifiEnc, setWifiEnc] = useState<"WPA" | "WEP" | "nopass">("WPA");
  const [waPhone, setWaPhone] = useState("923001234567");
  const [waMsg, setWaMsg] = useState("Hello! I scanned your QR code.");

  const [fgColor, setFgColor] = useState("#09090b");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [ecc, setEcc] = useState<"L" | "M" | "Q" | "H">("M");

  const [pngUrl, setPngUrl] = useState("");
  const [svgMarkup, setSvgMarkup] = useState("");

  const payload = (() => {
    if (mode === "wifi") {
      const esc = (s: string) => s.replace(/([\\;,:"])/g, "\\$1");
      return `WIFI:T:${wifiEnc};S:${esc(ssid || "WiFi")};P:${esc(wifiPass)};;`;
    }
    if (mode === "whatsapp") {
      const digits = waPhone.replace(/\D/g, "");
      return `https://wa.me/${digits}?text=${encodeURIComponent(waMsg)}`;
    }
    return text.trim() || "https://toolvista.app";
  })();

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(payload, {
      width: 600,
      margin: 2,
      errorCorrectionLevel: ecc,
      color: { dark: fgColor, light: bgColor },
    })
      .then((url) => {
        if (active) setPngUrl(url);
      })
      .catch(() => {});

    QRCode.toString(payload, {
      type: "svg",
      margin: 2,
      errorCorrectionLevel: ecc,
      color: { dark: fgColor, light: bgColor },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [payload, fgColor, bgColor, ecc]);

  const downloadSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "qrcode.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-7">
        <div className="inline-flex flex-wrap gap-1 rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-800 dark:bg-zinc-950">
          {[
            { id: "url", label: "URL / Text" },
            { id: "wifi", label: "Wi-Fi" },
            { id: "whatsapp", label: "WhatsApp" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id as "url" | "wifi" | "whatsapp")}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition ${
                mode === item.id
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {mode === "url" && (
          <div>
            <label htmlFor="QrGeneratorClient0" className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
              Destination URL or Text
            </label>
            <textarea id="QrGeneratorClient0"
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="https://example.com"
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-900 outline-none focus:border-blue-600 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-400"
            />
          </div>
        )}

        {mode === "wifi" && (
          <div className="space-y-3">
            <div>
              <label htmlFor="QrGeneratorClient1" className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                Network Name (SSID)
              </label>
              <input id="QrGeneratorClient1"
                type="text"
                value={ssid}
                onChange={(e) => setSsid(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="QrGeneratorClient2" className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Password
                </label>
                <input id="QrGeneratorClient2"
                  type="text"
                  value={wifiPass}
                  onChange={(e) => setWifiPass(e.target.value)}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                />
              </div>
              <div>
                <label htmlFor="QrGeneratorClient3" className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Encryption
                </label>
                <select id="QrGeneratorClient3"
                  value={wifiEnc}
                  onChange={(e) =>
                    setWifiEnc(e.target.value as "WPA" | "WEP" | "nopass")
                  }
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                >
                  <option value="WPA">WPA / WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">Open</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {mode === "whatsapp" && (
          <div className="space-y-3">
            <div>
              <label htmlFor="QrGeneratorClient4" className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                Phone Number (Country code, digits only)
              </label>
              <input id="QrGeneratorClient4"
                type="text"
                value={waPhone}
                onChange={(e) => setWaPhone(e.target.value)}
                placeholder="923001234567"
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>
            <div>
              <label htmlFor="QrGeneratorClient5" className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                Pre-filled Message
              </label>
              <input id="QrGeneratorClient5"
                type="text"
                value={waMsg}
                onChange={(e) => setWaMsg(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-3 gap-3 pt-1">
          <div>
            <label htmlFor="QrGeneratorClient6" className="mb-1 block text-xs font-medium text-zinc-500">
              Foreground
            </label>
            <input id="QrGeneratorClient6"
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="h-10 w-full cursor-pointer rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-950"
            />
          </div>
          <div>
            <label htmlFor="QrGeneratorClient7" className="mb-1 block text-xs font-medium text-zinc-500">
              Background
            </label>
            <input id="QrGeneratorClient7"
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-10 w-full cursor-pointer rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-950"
            />
          </div>
          <div>
            <label htmlFor="QrGeneratorClient8" className="mb-1 block text-xs font-medium text-zinc-500">
              Error Level
            </label>
            <select id="QrGeneratorClient8"
              value={ecc}
              onChange={(e) => setEcc(e.target.value as "L" | "M" | "Q" | "H")}
              className="h-10 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-900 outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            >
              <option value="L">L (7%)</option>
              <option value="M">M (15%)</option>
              <option value="Q">Q (25%)</option>
              <option value="H">H (30%)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50/70 p-6 lg:col-span-5 dark:border-zinc-800 dark:bg-zinc-950/60">
        {pngUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={pngUrl}
            alt="QR Code"
            className="h-52 w-52 rounded-lg border border-zinc-200 bg-white p-2"
          />
        )}
        <p className="mt-3 text-[11px] text-zinc-400">
          Direct static QR — never expires
        </p>

        <div className="mt-4 grid w-full grid-cols-2 gap-2.5">
          <a
            href={pngUrl}
            download="qrcode.png"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2.5 text-xs font-medium text-white hover:bg-blue-700 transition hover:bg-zinc-800 "
          >
            <Download className="h-3.5 w-3.5" />
            PNG
          </a>
          <button
            type="button"
            onClick={downloadSvg}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-xs font-medium text-zinc-900 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            <Download className="h-3.5 w-3.5" />
            SVG
          </button>
        </div>
      </div>
    </div>
  );
}
