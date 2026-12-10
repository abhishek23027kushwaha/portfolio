"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";

function CopyrightYear() {
  const year = new Date().getFullYear();
  return <>{year}</>;
}

const FOOTER_LINKS = [
  { label: "ABOUT", href: "/#about" },
  { label: "PROJECTS", href: "/#projects" },
  { label: "SKILLS", href: "/#skills" },
  { label: "CONTACT", href: "/#contact" },
];

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-transparent px-4 py-12 md:px-8">
      {/* Giant Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none text-center font-display text-[13vw] font-black uppercase leading-none tracking-tighter text-foreground/[0.03]"
      >
        FULL-STACK &amp; AI
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Top Row */}
        <div className="flex flex-col items-center justify-between gap-6 pb-8 md:flex-row">
          <Link
            href="/"
            className="font-mono text-sm font-bold tracking-tight text-foreground"
          >
            [abhishek.dev]
          </Link>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-6"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-mono text-xs tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <SocialMediaButtons />
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <div>
            <p className="font-medium text-foreground">
              Designed &amp; Engineered by {config.author}
            </p>
            <p className="mt-0.5">{config.location}</p>
          </div>

          <div className="flex items-center gap-4">
            <span>
              ©{" "}
              <Suspense fallback={null}>
                <CopyrightYear />
              </Suspense>{" "}
              abhishek.dev
            </span>
            <Link
              href="/#hero"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-foreground/40"
            >
              BACK TO START
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
