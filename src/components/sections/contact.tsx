"use client";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-7xl px-4 py-28 md:px-8"
    >
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-muted-foreground">
          AVAILABLE FOR PROJECTS
        </p>
        <h2 className="mt-4 font-sans text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl md:text-7xl">
          Let&apos;s work
        </h2>
        <div className="mt-2 flex items-center justify-center gap-6">
          <span className="hidden h-px max-w-[140px] flex-1 bg-border sm:block" />
          <span className="font-sans text-5xl font-extrabold tracking-tight text-muted-foreground sm:text-6xl md:text-7xl">
            together
          </span>
          <span className="hidden h-px max-w-[140px] flex-1 bg-border sm:block" />
        </div>
        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            aria-label="Go to contact page"
            className="flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-background transition-transform hover:scale-105"
          >
            <ArrowUpRight className="h-6 w-6" />
          </Link>
        </div>
      </div>
    </section>
  );
};
export default ContactSection;
