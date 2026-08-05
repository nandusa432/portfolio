"use client";

import { useCallback, useState } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CommonSiteBackground } from "@/components/layout/common-site-background";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { MouseSpotlight } from "@/components/motion/mouse-spotlight";
import { CommandPalette } from "@/components/interactive/command-palette";
import { TerminalMode } from "@/components/interactive/terminal-mode";
import { KeyboardShortcutsHelp } from "@/components/interactive/keyboard-shortcuts";
import { useKonami } from "@/hooks/use-konami";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [eggOpen, setEggOpen] = useState(false);

  const unlock = useCallback(() => {
    setEggOpen(true);
    setTerminalOpen(true);
  }, []);

  useKonami(unlock);

  return (
    <>
      <CommonSiteBackground />
      <ScrollProgress />
      <MouseSpotlight />
      <SiteHeader onOpenCommand={() => setCommandOpen(true)} />
      <main id="main" className="relative z-0">
        {children}
      </main>
      <div className="relative z-0">
        <SiteFooter />
      </div>
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
      <TerminalMode open={terminalOpen} onOpenChange={setTerminalOpen} />
      <KeyboardShortcutsHelp />
      <Dialog open={eggOpen} onOpenChange={setEggOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Konami unlocked</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            You found the easter egg. Terminal mode is ready — type{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">help</code>.
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}
