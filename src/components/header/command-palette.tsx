"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowUpRight, FileText, FolderGit2, User, Code2, Briefcase, Mail } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import projects from "@/data/projects";
import { config } from "@/data/config";

interface CommandItem {
  label: string;
  category: string;
  href: string;
  external?: boolean;
  icon: React.ReactNode;
}

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const router = useRouter();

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

  const items: CommandItem[] = useMemo(
    () => [
      { label: "Home", category: "Navigation", href: "/#hero", icon: <User className="h-4 w-4" /> },
      { label: "About Me", category: "Navigation", href: "/#about", icon: <User className="h-4 w-4" /> },
      { label: "Tech Stack", category: "Navigation", href: "/#skills", icon: <Code2 className="h-4 w-4" /> },
      { label: "Projects", category: "Navigation", href: "/#projects", icon: <FolderGit2 className="h-4 w-4" /> },
      { label: "Contact / Hire Me", category: "Navigation", href: "/#contact", icon: <Mail className="h-4 w-4" /> },
      { label: "View Résumé (PDF)", category: "Pages", href: "/resume", icon: <FileText className="h-4 w-4" /> },
      { label: "Blog", category: "Pages", href: "/blogs", icon: <FileText className="h-4 w-4" /> },
      ...projects.map((p) => ({
        label: p.title,
        category: "Projects",
        href: p.live && p.live !== "#" ? p.live : "/#projects",
        external: Boolean(p.live && p.live !== "#"),
        icon: <FolderGit2 className="h-4 w-4" />,
      })),
      {
        label: "GitHub Profile",
        category: "Social",
        href: config.social.github,
        external: true,
        icon: <ArrowUpRight className="h-4 w-4" />,
      },
      {
        label: "LinkedIn Profile",
        category: "Social",
        href: config.social.linkedin,
        external: true,
        icon: <ArrowUpRight className="h-4 w-4" />,
      },
      {
        label: "LeetCode Profile",
        category: "Social",
        href: config.social.leetcode,
        external: true,
        icon: <ArrowUpRight className="h-4 w-4" />,
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  const handleSelect = (item: CommandItem) => {
    onOpenChange(false);
    setQuery("");
    if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else {
      router.push(item.href);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 overflow-hidden max-w-lg border border-border bg-surface text-foreground">
        <DialogTitle className="sr-only">Search Portfolio</DialogTitle>
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, projects, resume, links..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            autoFocus
          />
          <kbd className="hidden sm:inline-block rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>
        <div className="max-h-72 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No results found.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={`${item.category}-${item.label}`}
                type="button"
                onClick={() => handleSelect(item)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent"
              >
                <span className="flex items-center gap-3">
                  <span className="text-muted-foreground">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {item.category}
                </span>
              </button>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
