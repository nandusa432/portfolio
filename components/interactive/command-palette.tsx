"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { SITE, NAV_LINKS } from "@/lib/constants";
import { projects } from "@/content/projects";
import { useSound } from "@/components/providers/sound-provider";
import {
  FileText,
  FolderKanban,
  Home,
  Moon,
  Sun,
  Terminal,
} from "lucide-react";

export function CommandPalette({
  open,
  onOpenChange,
  onOpenTerminal,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenTerminal: () => void;
}) {
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();
  const { play } = useSound();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const run = useCallback(
    (fn: () => void) => {
      play();
      onOpenChange(false);
      fn();
    },
    [onOpenChange, play]
  );

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search pages, projects, actions..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigate">
          <CommandItem onSelect={() => run(() => router.push("/"))}>
            <Home className="h-4 w-4" /> Home
          </CommandItem>
          {NAV_LINKS.map((link) => (
            <CommandItem
              key={link.href}
              onSelect={() =>
                run(() => {
                  if (link.href.startsWith("/")) router.push(link.href);
                  else router.push(`/${link.href}`);
                })
              }
            >
              {link.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Projects">
          {projects.map((project) => (
            <CommandItem
              key={project.slug}
              onSelect={() => run(() => router.push(`/projects/${project.slug}`))}
            >
              <FolderKanban className="h-4 w-4" />
              {project.title}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Actions">
          <CommandItem
            onSelect={() =>
              run(() => {
                window.open(SITE.resumePath, "_blank");
              })
            }
          >
            <FileText className="h-4 w-4" /> Download Resume
          </CommandItem>
          <CommandItem
            onSelect={() =>
              run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))
            }
          >
            {resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
            Toggle theme
          </CommandItem>
          <CommandItem onSelect={() => run(onOpenTerminal)}>
            <Terminal className="h-4 w-4" /> Open terminal mode
          </CommandItem>
          <CommandItem
            onSelect={() => run(() => window.open(SITE.github, "_blank"))}
          >
            GitHub
          </CommandItem>
          <CommandItem
            onSelect={() => run(() => window.open(SITE.linkedin, "_blank"))}
          >
            LinkedIn
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

export function useCommandPalette() {
  const [open, setOpen] = useState(false);
  return { open, setOpen };
}
