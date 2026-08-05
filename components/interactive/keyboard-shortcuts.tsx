"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function KeyboardShortcutsHelp() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "?" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
        </DialogHeader>
        <ul className="space-y-3 text-sm text-muted-foreground">
          <li className="flex justify-between gap-4">
            <span>Command palette</span>
            <kbd className="rounded bg-muted px-2 py-0.5 font-mono text-xs text-foreground">
              Ctrl / ⌘ K
            </kbd>
          </li>
          <li className="flex justify-between gap-4">
            <span>Shortcuts help</span>
            <kbd className="rounded bg-muted px-2 py-0.5 font-mono text-xs text-foreground">
              ?
            </kbd>
          </li>
          <li className="flex justify-between gap-4">
            <span>Konami easter egg</span>
            <kbd className="rounded bg-muted px-2 py-0.5 font-mono text-xs text-foreground">
              ↑↑↓↓←→←→BA
            </kbd>
          </li>
        </ul>
      </DialogContent>
    </Dialog>
  );
}
