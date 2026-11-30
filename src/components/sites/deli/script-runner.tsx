"use client";

import { useEffect } from "react";
import type { Asset } from "@/lib/pages";

// Runs the page's original WordPress/Elementor scripts in document order, once per page load.
export function ScriptRunner({ scripts, bodyClass }: { scripts: Asset[]; bodyClass: string }) {
  useEffect(() => {
    const w = window as Window & { __deliScripts?: boolean };
    if (w.__deliScripts) return;
    w.__deliScripts = true;
    document.body.className = bodyClass;
    (async () => {
      for (const s of scripts) {
        const el = document.createElement("script");
        if (s.src) {
          el.src = s.src;
          await new Promise((done) => { el.onload = el.onerror = done; document.body.appendChild(el); });
        } else {
          el.textContent = s.inline ?? "";
          document.body.appendChild(el);
        }
      }
      // Scripts arrive after the real events fired; replay them (e.g. Elementor page-transition overlay waits for load).
      document.dispatchEvent(new Event("DOMContentLoaded"));
      window.dispatchEvent(new Event("load"));
    })();
  }, [scripts, bodyClass]);
  return null;
}
