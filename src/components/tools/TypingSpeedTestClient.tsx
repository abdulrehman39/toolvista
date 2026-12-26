"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw, Award, Shuffle } from "lucide-react";

const PASSAGES = [
  "Building fast software starts with removing unnecessary layers between user input and visual feedback. Clean typography, predictable keyboard shortcuts, and instant local computation make everyday web utilities feel effortless.",
  "Compound growth rewards consistency far more than occasional bursts of intensity. Small daily improvements in code quality, search optimization, and user experience accumulate into durable competitive advantages over time.",
  "Modern browsers ship with remarkably capable native engines for graphics, cryptography, and document generation. Processing files directly on the client protects user privacy while delivering sub-millisecond responsiveness.",
  "Clear technical writing turns complex engineering concepts into practical steps anyone can follow. Strong headings, concise sentences, and concrete examples help readers solve problems without friction or guesswork.",
];

export function TypingSpeedTestClient() {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [duration, setDuration] = useState<15 | 30 | 60>(30);
  const [passageIdx, setPassageIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [finished, setFinished] = useState(false);

  const targetText = PASSAGES[passageIdx];

  useEffect(() => {
    if (!startedAt || finished) return;
    const id = window.setInterval(() => {
      const elapsed = (Date.now() - startedAt) / 1000;
      const remaining = Math.max(0, Math.ceil(duration - elapsed));
      setTimeLeft(remaining);
      if (elapsed >= duration) {
        setFinished(true);
        window.clearInterval(id);
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [startedAt, duration, finished]);

  const stats = useMemo(() => {
    let correctChars = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === targetText[i]) correctChars++;
    }
    const totalTyped = typed.length;
    const accuracy =
      totalTyped === 0 ? 100 : Math.round((correctChars / totalTyped) * 100);

    const elapsedSeconds = finished
      ? duration
      : startedAt
        ? Math.max(1, duration - timeLeft)
        : 0;
    const minutes = elapsedSeconds / 60;

    const netWpm = minutes > 0 ? Math.round(correctChars / 5 / minutes) : 0;
    const rawWpm = minutes > 0 ? Math.round(totalTyped / 5 / minutes) : 0;
    const cpm = minutes > 0 ? Math.round(correctChars / minutes) : 0;

    return { correctChars, totalTyped, accuracy, netWpm, rawWpm, cpm };
  }, [typed, targetText, finished, duration, startedAt, timeLeft]);

  const resetTest = (nextDuration = duration, nextPassage = passageIdx) => {
    setDuration(nextDuration);
    setPassageIdx(nextPassage);
    setTyped("");
    setStartedAt(null);
    setTimeLeft(nextDuration);
    setFinished(false);
    setTimeout(() => inputRef.current?.focus(), 20);
  };

  const handleChange = (val: string) => {
    if (finished) return;
    if (!startedAt && val.length > 0) {
      setStartedAt(Date.now());
    }
    if (val.length >= targetText.length) {
      setTyped(val.slice(0, targetText.length));
      setFinished(true);
      return;
    }
    setTyped(val);
  };

  const downloadCertificate = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background
    const grad = ctx.createLinearGradient(0, 0, 1200, 630);
    grad.addColorStop(0, "#0b0f19");
    grad.addColorStop(1, "#1e293b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 630);

    // Border frame
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, 1128, 558);

    // Header badge
    ctx.fillStyle = "#60a5fa";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText("TOOLVISTA TYPING SPEED CERTIFICATE", 84, 110);

    // Main WPM
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 128px sans-serif";
    ctx.fillText(`${stats.netWpm} WPM`, 84, 270);

    // Metrics row
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 32px sans-serif";
    ctx.fillText(
      `Accuracy: ${stats.accuracy}%   •   CPM: ${stats.cpm}   •   Raw: ${stats.rawWpm} WPM   •   Mode: ${duration}s`,
      84,
      360
    );

    // Date & Brand stamp
    const dateStr = new Date().toISOString().slice(0, 10);
    ctx.fillStyle = "#94a3b8";
    ctx.font = "500 24px sans-serif";
    ctx.fillText(`Verified on ${dateStr}  |  Test yours free at toolvista.app`, 84, 520);

    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `toolvista-typing-${stats.netWpm}wpm.png`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Top Mode & Live Scoreboard */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Timer:</span>
          {([15, 30, 60] as const).map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => resetTest(sec, passageIdx)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-bold ${
                duration === sec
                  ? "bg-blue-600 text-white"
                  : "bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {sec}s
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => resetTest(duration, (passageIdx + 1) % PASSAGES.length)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          >
            <Shuffle className="h-3.5 w-3.5" />
            New Passage
          </button>
          <button
            type="button"
            onClick={() => resetTest(duration, passageIdx)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restart
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium text-slate-500">Time Remaining</div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {timeLeft}s
          </div>
        </div>
        <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
          <div className="text-xs font-semibold text-blue-700 dark:text-blue-300">
            Net Speed (WPM)
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-blue-700 dark:text-blue-300">
            {stats.netWpm}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium text-slate-500">Accuracy</div>
          <div className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {stats.accuracy}%
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium text-slate-500">Characters / Min</div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {stats.cpm}
          </div>
        </div>
      </div>

      {/* Interactive Passage Display */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="cursor-text rounded-2xl border border-slate-200 bg-white p-5 font-mono text-base leading-relaxed tracking-wide shadow-sm dark:border-slate-800 dark:bg-slate-950"
      >
        {targetText.split("").map((ch, idx) => {
          let cls = "text-slate-400 dark:text-slate-600";
          if (idx < typed.length) {
            cls =
              typed[idx] === ch
                ? "text-slate-900 dark:text-slate-100"
                : "rounded bg-rose-500/20 text-rose-600 underline dark:text-rose-400";
          } else if (idx === typed.length && !finished) {
            cls =
              "border-l-2 border-blue-600 bg-blue-500/10 text-slate-700 dark:text-slate-300";
          }
          return (
            <span key={idx} className={cls}>
              {ch}
            </span>
          );
        })}
      </div>

      {/* Typing Input Area */}
      <div>
        <textarea aria-label="Type the passage"
          ref={inputRef}
          rows={3}
          value={typed}
          disabled={finished}
          onChange={(e) => handleChange(e.target.value)}
          onPaste={(e) => e.preventDefault()}
          placeholder={
            finished
              ? "Test complete! Click Restart or Download Certificate below."
              : "Start typing the passage above — timer begins on your first keystroke..."
          }
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm text-slate-900 outline-none focus:border-blue-600 disabled:opacity-60 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        />
      </div>

      {/* Completion Banner & PNG Certificate */}
      {(finished || stats.totalTyped >= 20) && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              {finished ? "Typing Test Complete!" : "Share Your Live Score"} —{" "}
              {stats.netWpm} WPM at {stats.accuracy}% Accuracy
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Export a 1200×630 HD PNG typing speed certificate card for LinkedIn, X, or resumes.
            </p>
          </div>
          <button
            type="button"
            onClick={downloadCertificate}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            <Award className="h-4 w-4" />
            Download Score Certificate PNG
          </button>
        </div>
      )}
    </div>
  );
}
