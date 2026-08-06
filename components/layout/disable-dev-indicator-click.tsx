"use client";

import { useEffect } from "react";

/**
 * Keeps the Next.js DevTools "N" badge visible, but blocks opening its menu.
 * Development-only.
 */
export function DisableDevIndicatorClick() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    const STYLE_ID = "disable-next-dev-indicator-click";

    const inject = (root: ShadowRoot | Document) => {
      if (root.getElementById?.(STYLE_ID)) return;
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = `
        /* Badge stays visible; clicks and menu are disabled */
        [data-next-mark],
        [data-nextjs-dev-indicator],
        button[aria-haspopup="menu"],
        .dev-tools-indicator-menu {
          pointer-events: none !important;
          cursor: default !important;
        }
        .dev-tools-indicator-menu {
          display: none !important;
          opacity: 0 !important;
          visibility: hidden !important;
        }
      `;
      root.appendChild(style);
    };

    const apply = () => {
      document.querySelectorAll("nextjs-portal").forEach((portal) => {
        const host = portal as HTMLElement & { shadowRoot: ShadowRoot | null };
        if (host.shadowRoot) inject(host.shadowRoot);
      });
    };

    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });

    const blockBadgeClick = (event: Event) => {
      const path = event.composedPath?.() ?? [];
      const hitMenuOrMark = path.some((node) => {
        if (!(node instanceof HTMLElement)) return false;
        return (
          node.matches?.("[data-next-mark], [data-nextjs-dev-indicator], .dev-tools-indicator-menu") ||
          node.classList?.contains("dev-tools-indicator-menu")
        );
      });
      if (!hitMenuOrMark) return;

      // Only block the small floating badge, not full-screen error dialogs
      const badge = path.find((node) => {
        if (!(node instanceof HTMLElement)) return false;
        const r = node.getBoundingClientRect?.();
        return r && r.width > 0 && r.width < 64 && r.height < 64;
      });
      if (badge) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    document.addEventListener("pointerdown", blockBadgeClick, true);
    document.addEventListener("click", blockBadgeClick, true);

    return () => {
      observer.disconnect();
      document.removeEventListener("pointerdown", blockBadgeClick, true);
      document.removeEventListener("click", blockBadgeClick, true);
    };
  }, []);

  return null;
}
