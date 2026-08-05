"use client";

import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SITE } from "@/lib/constants";

const HELP = `Available commands:
  help      Show this message
  about     Brief bio
  stack     Core technologies
  contact   Contact details
  clear     Clear the screen
  exit      Close terminal`;

export function TerminalMode({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [lines, setLines] = useState<string[]>([
    "Nandu OS v1.0 — interactive developer console",
    'Type "help" to get started.',
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines, open]);

  const run = (cmd: string) => {
    const value = cmd.trim().toLowerCase();
    const next: string[] = [...lines, `❯ ${cmd}`];
    switch (value) {
      case "help":
        next.push(HELP);
        break;
      case "about":
        next.push(
          `${SITE.name} — Full Stack Engineer in ${SITE.location}.`,
          SITE.description
        );
        break;
      case "stack":
        next.push("React · Next.js · TypeScript · Node.js · PostgreSQL · AWS · AI tooling");
        break;
      case "contact":
        next.push(`email: ${SITE.email}`, `phone: ${SITE.phone}`, SITE.github);
        break;
      case "clear":
        setLines([]);
        setInput("");
        return;
      case "exit":
        onOpenChange(false);
        return;
      case "":
        break;
      default:
        next.push(`Command not found: ${cmd}. Try "help".`);
    }
    setLines(next);
    setInput("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl overflow-hidden border-border bg-[#0b0b0f] p-0 text-emerald-400">
        <DialogHeader className="border-b border-white/10 px-4 py-3">
          <DialogTitle className="font-mono text-sm text-emerald-300">
            terminal@nandu — bash
          </DialogTitle>
        </DialogHeader>
        <div className="max-h-[420px] overflow-y-auto px-4 py-3 font-mono text-sm">
          {lines.map((line, i) => (
            <pre key={`${i}-${line.slice(0, 12)}`} className="whitespace-pre-wrap text-emerald-400/90">
              {line}
            </pre>
          ))}
          <form
            className="mt-2 flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              run(input);
            }}
          >
            <span aria-hidden>❯</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full bg-transparent outline-none"
              aria-label="Terminal input"
              autoFocus
            />
          </form>
          <div ref={endRef} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
