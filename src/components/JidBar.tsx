import Script from "next/script";
import { createElement } from "react";

/**
 * Shared JasonInData bar. The element is drawn by
 * https://www.jasonindata.com/brand/jid-bar.js (source: the JasonInData repo,
 * public/brand/jid-bar.js); names and links come from jasonindata.com/brand/projects.json.
 */
export default function JidBar({
  project,
  name,
  theme,
  variant,
}: {
  project: string;
  name: string;
  theme: "light" | "dark" | "auto";
  variant?: "bar" | "pill";
}) {
  return (
    <>
      {createElement("jid-bar", {
        project,
        name,
        theme,
        variant,
        style: { display: "block", minHeight: variant === "pill" ? 0 : 26 },
      })}
      <Script src="https://www.jasonindata.com/brand/jid-bar.js" strategy="afterInteractive" />
    </>
  );
}
