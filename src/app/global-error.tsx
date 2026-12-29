"use client";

/** Last resort when even the main layout fails, so it uses no shared code. Colours are the brand tokens. */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Inter, sans-serif", padding: 32, color: "#3B4658" }}>
        <title>Something went wrong | 9N Global Recruitment</title>
        <h1 style={{ color: "#0B1F44" }}>Something went wrong</h1>
        <p>Please try again. If it keeps happening, call +880 1631-333326.</p>
        <button type="button" onClick={() => retry()} style={{ background: "#0F3F96", color: "#FFFFFF", border: 0, borderRadius: 999, padding: "14px 26px", fontWeight: 700 }}>Try again</button>
      </body>
    </html>
  );
}
