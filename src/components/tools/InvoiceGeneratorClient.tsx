"use client";

import React, { useMemo, useRef, useState } from "react";
import { Plus, Trash2, FileDown, Upload } from "lucide-react";

interface LineItem {
  id: string;
  description: string;
  qty: number;
  rate: number;
}

const CURRENCIES = ["$", "£", "€", "Rs ", "₹", "AED "];

export function InvoiceGeneratorClient() {
  const logoInputRef = useRef<HTMLInputElement>(null);
  React.useEffect(() => {
    const now = new Date();
    const date = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");
    setIssueDate(date);
    now.setDate(now.getDate() + 14);
    setDueDate(
      [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
      ].join("-"),
    );
  }, []);

  const [currency, setCurrency] = useState("$");
  const [invoiceNo, setInvoiceNo] = useState("INV-2026-001");
  const [issueDate, setIssueDate] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [logoDataUrl, setLogoDataUrl] = useState<string>("");

  const [fromDetails, setFromDetails] = useState(
    "Apex Studio LLC\nbilling@apexstudio.example\nLahore / New York",
  );
  const [toDetails, setToDetails] = useState(
    "BrightWave Commerce Inc.\naccounts@brightwave.example\nAustin, TX 78701",
  );

  const [items, setItems] = useState<LineItem[]>([
    {
      id: "1",
      description: "UI/UX & Next.js Web Application Build",
      qty: 1,
      rate: 1200,
    },
    {
      id: "2",
      description: "Technical SEO & Performance Audit",
      qty: 2,
      rate: 250,
    },
  ]);

  const [discountPct, setDiscountPct] = useState("0");
  const [taxPct, setTaxPct] = useState("0");
  const [notes, setNotes] = useState(
    "Payment due within 14 days via Wire Transfer, Wise, or Stripe. Thank you for your business!",
  );

  const totals = useMemo(() => {
    const subtotal = items.reduce(
      (sum, it) => sum + (Number(it.qty) || 0) * (Number(it.rate) || 0),
      0,
    );
    const discRate = Math.max(0, Number(discountPct) || 0);
    const taxRate = Math.max(0, Number(taxPct) || 0);
    const discountAmt = (subtotal * discRate) / 100;
    const afterDiscount = Math.max(0, subtotal - discountAmt);
    const taxAmt = (afterDiscount * taxRate) / 100;
    const grandTotal = afterDiscount + taxAmt;
    return { subtotal, discountAmt, taxAmt, grandTotal, discRate, taxRate };
  }, [items, discountPct, taxPct]);

  const fmt = (n: number) =>
    currency +
    n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const handleLogoUpload = (file?: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => setLogoDataUrl(String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        description: "Additional Service / Deliverable",
        qty: 1,
        rate: 100,
      },
    ]);
  };

  const updateItem = (
    id: string,
    field: keyof LineItem,
    val: string | number,
  ) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, [field]: val } : it)),
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) =>
      prev.length > 1 ? prev.filter((i) => i.id !== id) : prev,
    );
  };

  const downloadPdf = async () => {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const pageW = 210;
    let y = 20;

    if (logoDataUrl) {
      try {
        doc.addImage(logoDataUrl, "PNG", 15, 15, 28, 16);
      } catch {
        // Ignore unsupported image subtype
      }
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(15, 23, 42);
    doc.text("INVOICE", pageW - 15, 22, { align: "right" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(71, 85, 105);
    doc.text(`Invoice #: ${invoiceNo}`, pageW - 15, 29, { align: "right" });
    doc.text(`Issue Date: ${issueDate}`, pageW - 15, 34, { align: "right" });
    doc.text(`Due Date: ${dueDate}`, pageW - 15, 39, { align: "right" });

    y = 50;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(37, 99, 235);
    doc.text("FROM", 15, y);
    doc.text("BILL TO", 110, y);

    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    const fromLines = doc.splitTextToSize(fromDetails, 85);
    const toLines = doc.splitTextToSize(toDetails, 85);
    doc.text(fromLines, 15, y);
    doc.text(toLines, 110, y);

    y += Math.max(fromLines.length, toLines.length) * 5 + 10;

    function ensureSpace(height: number) {
      if (y + height > 282) {
        doc.addPage();
        y = 20;
      }
    }
    ensureSpace(18);
    // Table Header
    doc.setFillColor(241, 245, 249);
    doc.rect(15, y - 5, pageW - 30, 9, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);
    doc.text("Description", 18, y + 1);
    doc.text("Qty", 125, y + 1, { align: "right" });
    doc.text("Rate", 156, y + 1, { align: "right" });
    doc.text("Amount", pageW - 18, y + 1, { align: "right" });

    y += 10;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(15, 23, 42);

    items.forEach((it) => {
      const amt = (Number(it.qty) || 0) * (Number(it.rate) || 0);
      const descWrapped = doc.splitTextToSize(it.description || "Item", 96);
      ensureSpace(Math.min(260, descWrapped.length * 5 + 2));
      doc.text(String(it.qty), 125, y, { align: "right" });
      doc.text(fmt(Number(it.rate) || 0), 156, y, { align: "right" });
      doc.text(fmt(amt), pageW - 18, y, { align: "right" });
      for (const line of descWrapped) {
        ensureSpace(5);
        doc.text(line, 18, y);
        y += 5;
      }
      y += 2;
      doc.setDrawColor(226, 232, 240);
      doc.line(15, y - 3, pageW - 15, y - 3);
    });

    ensureSpace(32);
    y += 5;
    doc.setFontSize(9.5);
    doc.setTextColor(71, 85, 105);
    doc.text("Subtotal:", 145, y, { align: "right" });
    doc.text(fmt(totals.subtotal), pageW - 18, y, { align: "right" });

    if (totals.discRate > 0) {
      y += 6;
      doc.text(`Discount (${totals.discRate}%):`, 145, y, { align: "right" });
      doc.text(`-${fmt(totals.discountAmt)}`, pageW - 18, y, {
        align: "right",
      });
    }

    if (totals.taxRate > 0) {
      y += 6;
      doc.text(`Tax (${totals.taxRate}%):`, 145, y, { align: "right" });
      doc.text(fmt(totals.taxAmt), pageW - 18, y, { align: "right" });
    }

    y += 9;
    doc.setFillColor(37, 99, 235);
    doc.rect(120, y - 6, 75, 10, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(255, 255, 255);
    doc.text("Total Due:", 148, y + 0.5, { align: "right" });
    doc.text(fmt(totals.grandTotal), pageW - 18, y + 0.5, { align: "right" });

    if (notes.trim()) {
      ensureSpace(30);
      y += 20;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text("NOTES / PAYMENT DETAILS", 15, y);
      y += 5;
      doc.setFont("helvetica", "normal");
      doc.setTextColor(51, 65, 85);
      for (const line of doc.splitTextToSize(notes, pageW - 30)) {
        ensureSpace(5);
        doc.text(line, 15, y);
        y += 5;
      }
    }

    doc.save(`${invoiceNo.replace(/[^a-zA-Z0-9_-]/g, "_") || "invoice"}.pdf`);
  };

  return (
    <div className="space-y-6">
      {/* Top Meta Bar */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label
            htmlFor="InvoiceGeneratorClient0"
            className="mb-1 block text-xs font-medium text-slate-500"
          >
            Invoice #
          </label>
          <input
            id="InvoiceGeneratorClient0"
            type="text"
            value={invoiceNo}
            onChange={(e) => setInvoiceNo(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs font-semibold text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <div>
          <label
            htmlFor="InvoiceGeneratorClient1"
            className="mb-1 block text-xs font-medium text-slate-500"
          >
            Currency
          </label>
          <select
            id="InvoiceGeneratorClient1"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c.trim()}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="InvoiceGeneratorClient2"
            className="mb-1 block text-xs font-medium text-slate-500"
          >
            Issue Date
          </label>
          <input
            id="InvoiceGeneratorClient2"
            type="date"
            value={issueDate}
            onChange={(e) => setIssueDate(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <div>
          <label
            htmlFor="InvoiceGeneratorClient3"
            className="mb-1 block text-xs font-medium text-slate-500"
          >
            Due Date
          </label>
          <input
            id="InvoiceGeneratorClient3"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <div className="flex items-end">
          <input
            ref={logoInputRef}
            type="file"
            accept="image/png,image/jpeg"
            className="hidden"
            onChange={(e) => handleLogoUpload(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => logoInputRef.current?.click()}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <Upload className="h-3.5 w-3.5 text-blue-600" />
            {logoDataUrl ? "Change Logo" : "Add Logo"}
          </button>
        </div>
      </div>

      {/* From / Bill To */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label
            htmlFor="InvoiceGeneratorClient4"
            className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400"
          >
            From (Your Business / Name &amp; Address)
          </label>
          <textarea
            id="InvoiceGeneratorClient4"
            rows={3}
            value={fromDetails}
            onChange={(e) => setFromDetails(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <div>
          <label
            htmlFor="InvoiceGeneratorClient5"
            className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400"
          >
            Bill To (Client Name &amp; Address)
          </label>
          <textarea
            id="InvoiceGeneratorClient5"
            rows={3}
            value={toDetails}
            onChange={(e) => setToDetails(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-900 outline-none focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Line Items */}
      <div className="space-y-2.5">
        <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Line Items
        </div>
        {items.map((it) => (
          <div
            key={it.id}
            className="grid grid-cols-12 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/60 p-2.5 dark:border-slate-800 dark:bg-slate-950/60"
          >
            <input
              aria-label="Item description"
              type="text"
              value={it.description}
              onChange={(e) => updateItem(it.id, "description", e.target.value)}
              placeholder="Item / service description"
              className="col-span-12 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 outline-none sm:col-span-6 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
            <input
              aria-label="Quantity"
              type="number"
              min={0}
              step="any"
              value={it.qty}
              onChange={(e) => updateItem(it.id, "qty", Number(e.target.value))}
              placeholder="Qty"
              className="col-span-3 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-right font-mono text-xs text-slate-900 outline-none sm:col-span-2 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
            <input
              aria-label="Unit rate"
              type="number"
              min={0}
              step="any"
              value={it.rate}
              onChange={(e) =>
                updateItem(it.id, "rate", Number(e.target.value))
              }
              placeholder="Rate"
              className="col-span-4 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-right font-mono text-xs text-slate-900 outline-none sm:col-span-2 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
            <div className="col-span-4 text-right font-mono text-xs font-semibold text-slate-900 sm:col-span-1 dark:text-slate-100">
              {fmt((Number(it.qty) || 0) * (Number(it.rate) || 0))}
            </div>
            <button
              type="button"
              aria-label={`Remove line item ${items.indexOf(it) + 1}`}
              onClick={() => removeItem(it.id)}
              className="col-span-1 flex justify-end text-slate-400 hover:text-rose-500"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-600 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-blue-400"
        >
          <Plus className="h-3.5 w-3.5" /> Add Line Item
        </button>
      </div>

      {/* Bottom Notes + Totals + Export */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="InvoiceGeneratorClient6"
                className="mb-1 block text-xs font-medium text-slate-500"
              >
                Discount (%)
              </label>
              <input
                id="InvoiceGeneratorClient6"
                type="number"
                min={0}
                max={100}
                step="any"
                value={discountPct}
                onChange={(e) =>
                  setDiscountPct(
                    Number(e.target.value) > 100 ? "100" : e.target.value,
                  )
                }
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
            <div>
              <label
                htmlFor="InvoiceGeneratorClient7"
                className="mb-1 block text-xs font-medium text-slate-500"
              >
                GST / VAT / Tax (%)
              </label>
              <input
                id="InvoiceGeneratorClient7"
                type="number"
                min={0}
                max={100}
                step="any"
                value={taxPct}
                onChange={(e) => setTaxPct(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="InvoiceGeneratorClient8"
              className="mb-1 block text-xs font-medium text-slate-500"
            >
              Payment Instructions / Bank / IBAN Notes
            </label>
            <textarea
              id="InvoiceGeneratorClient8"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/80 p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Subtotal</span>
              <span className="font-mono font-semibold">
                {fmt(totals.subtotal)}
              </span>
            </div>
            {totals.discRate > 0 && (
              <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                <span>Discount ({totals.discRate}%)</span>
                <span className="font-mono">−{fmt(totals.discountAmt)}</span>
              </div>
            )}
            {totals.taxRate > 0 && (
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Tax ({totals.taxRate}%)</span>
                <span className="font-mono">{fmt(totals.taxAmt)}</span>
              </div>
            )}
            <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-sm font-bold text-slate-900 dark:border-slate-800 dark:text-white">
              <span>Total Due</span>
              <span className="font-mono text-lg text-blue-600 dark:text-blue-400">
                {fmt(totals.grandTotal)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={downloadPdf}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-xs font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            <FileDown className="h-4 w-4" />
            Download Clean A4 PDF Invoice
          </button>
        </div>
      </div>
    </div>
  );
}
