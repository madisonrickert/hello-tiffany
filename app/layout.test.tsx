import { describe, it, expect, vi } from "vitest";
import { renderToString } from "react-dom/server";

vi.mock("next/font/google", () => ({
  Playfair_Display: () => ({
    variable: "--font-playfair",
    className: "font-playfair",
    style: { fontFamily: "Playfair Display" },
  }),
}));

import RootLayout, { metadata } from "./layout";

describe("RootLayout security meta tags", () => {
  const html = renderToString(
    <RootLayout>
      <p>child</p>
    </RootLayout>,
  );

  // React's renderToString HTML-encodes apostrophes to &#x27;, so we decode
  // before asserting on the CSP value to keep tests readable.
  const decoded = html.replace(/&#x27;/g, "'");

  it("emits a Content-Security-Policy via http-equiv (the only form GH Pages can ship)", () => {
    expect(decoded).toMatch(
      /<meta\s+http-equiv="Content-Security-Policy"[^>]*content="[^"]*default-src 'self'[^"]*"/,
    );
  });

  it("CSP forbids unsafe-eval (no dev-only relaxations leak into the static build)", () => {
    expect(decoded).not.toMatch(/Content-Security-Policy[^>]*unsafe-eval/);
  });

  it("CSP allows the Google Fonts CDN we actually load", () => {
    expect(decoded).toMatch(
      /Content-Security-Policy[^>]*font-src[^"]*https:\/\/fonts\.gstatic\.com/,
    );
  });

  it("declares a strict referrer policy via Next metadata", () => {
    expect(metadata.referrer).toBe("strict-origin-when-cross-origin");
  });
});
