"use client";

import React, { useMemo, useState } from "react";

function toBase64Url(obj: Record<string, unknown>) {
  return btoa(JSON.stringify(obj))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function createDemoJwt() {
  const header = { alg: "HS256", typ: "JWT" };
  const payload = {
    sub: "demo_user_101",
    name: "Sample Developer",
    role: "viewer",
    iat: 1764460800,
    exp: 1893456000,
  };
  return `${toBase64Url(header)}.${toBase64Url(payload)}.example_demo_signature_placeholder`;
}

function decodeBase64Url(segment: string) {
  let b64 = segment.replace(/-/g, "+").replace(/_/g, "/");
  while (b64.length % 4 !== 0) b64 += "=";
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

export function JwtDecoderClient() {
  const [token, setToken] = useState(() => createDemoJwt());

  const parsed = useMemo(() => {
    const clean = token.trim().replace(/^Bearer\s+/i, "");
    if (!clean) return { error: "Paste a JWT token above." };
    const parts = clean.split(".");
    if (parts.length !== 3) {
      return {
        error: `Expected 3 dot-separated segments (header.payload.signature), found ${parts.length}.`,
      };
    }
    try {
      const header = decodeBase64Url(parts[0]);
      const payload = decodeBase64Url(parts[1]);
      const nowSec = Math.floor(Date.now() / 1000);
      const exp = typeof payload.exp === "number" ? payload.exp : null;
      const iat = typeof payload.iat === "number" ? payload.iat : null;
      return {
        header,
        payload,
        signature: parts[2],
        exp,
        iat,
        isExpired: exp !== null ? exp < nowSec : null,
        error: null,
      };
    } catch (e) {
      return { error: `Failed to decode Base64URL JSON: ${(e as Error).message}` };
    }
  }, [token]);

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="JwtDecoderClient0" className="mb-1.5 block text-xs font-medium text-zinc-500">
          Encoded JWT (Bearer prefix stripped automatically)
        </label>
        <textarea id="JwtDecoderClient0"
          rows={4}
          spellCheck={false}
          value={token}
          onChange={(e) => setToken(e.target.value)}
          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 font-mono text-xs leading-relaxed text-zinc-900 outline-none focus:border-blue-600 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
        />
      </div>

      {parsed.error ? (
        <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 font-mono text-xs text-red-600 dark:text-red-400">
          {parsed.error}
        </div>
      ) : (
        <>
          {/* Token Metadata Badges */}
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono dark:border-zinc-800 dark:bg-zinc-900">
              alg: {String(parsed.header?.alg || "none")}
            </span>
            {parsed.exp !== null && (
              <span
                className={`rounded-md border px-2.5 py-1 font-mono ${
                  parsed.isExpired
                    ? "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400"
                    : "border-blue-600 bg-blue-600 text-white "
                }`}
              >
                {parsed.isExpired ? "EXPIRED" : "ACTIVE"} — exp:{" "}
                {new Date(parsed.exp! * 1000).toISOString()}
              </span>
            )}
            {parsed.iat !== null && (
              <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                iat: {new Date(parsed.iat! * 1000).toISOString()}
              </span>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
              <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                Decoded Header
              </div>
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-zinc-900 dark:text-zinc-100">
                {JSON.stringify(parsed.header, null, 2)}
              </pre>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
              <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                Decoded Payload Claims
              </div>
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-zinc-900 dark:text-zinc-100">
                {JSON.stringify(parsed.payload, null, 2)}
              </pre>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
