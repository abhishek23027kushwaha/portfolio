"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const CAPABILITIES = [
  {
    index: "01",
    title: "Full-Stack Web Engineering",
    desc: "Architecting and shipping end-to-end production web applications with Next.js, React, Node.js, and TypeScript. Designed for high throughput, type safety, and clean scalable codebases.",
    cta: "BUILD YOUR APP",
    image: "/assets/capabilities/cap-1.png",
  },
  {
    index: "02",
    title: "AI & Intelligent Systems",
    desc: "Integrating advanced AI capabilities into modern applications. Designing RAG knowledge bases, autonomous agents, vector embeddings, and LLM-powered business automation workflows.",
    cta: "INTEGRATE AI",
    image: "/assets/capabilities/cap-2.png",
  },
  {
    index: "03",
    title: "High-Performance UI/UX & Motion",
    desc: "Crafting fluid, visually captivating digital experiences with micro-interactions, Lenis physics smooth-scrolling, Framer Motion, and design systems built for accessibility and responsiveness.",
    cta: "ELEVATE INTERFACE",
    image: "/assets/capabilities/cap-3.png",
  },
  {
    index: "04",
    title: "Cloud Architecture & Scalability",
    desc: "Engineering robust distributed systems with MongoDB, PostgreSQL, Redis caching, Docker containerization, and automated CI/CD pipelines deployed to high-availability edge networks.",
    cta: "SCALE INFRASTRUCTURE",
    image: "/assets/capabilities/cap-4.png",
  },
];

const CapabilitiesSection = () => {
  return (
    <section
      id="capabilities"
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 md:px-8"
    >
      <div style={{ marginBottom: "48px" }}>
        <p className="font-mono text-xs uppercase tracking-[0.26em] text-muted-foreground">
          // CAPABILITIES
        </p>
        <h2
          style={{ fontSize: "clamp(2.4rem, 4.4vw, 3.6rem)", lineHeight: 1.04 }}
          className="mt-3 font-sans font-extrabold tracking-tight text-foreground"
        >
          What I Can Do For You.
        </h2>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
          From technical architecture to pixel-perfect delivery — scalable
          solutions tailored to turn ambitious ideas into reality.
        </p>
      </div>

      {/* Sticky Scroll-Stacking Cards */}
      <div
        style={{ maxWidth: "860px", marginLeft: "auto", marginRight: "auto", gap: "80px" }}
        className="relative flex w-full flex-col pb-16"
      >
        {CAPABILITIES.map((cap, idx) => (
          <motion.div
            key={cap.index}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            style={{
              position: "sticky",
              top: `${96 + idx * 36}px`,
              zIndex: idx + 1,
              backgroundColor: "#121212",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: "16px",
            }}
            className="overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
          >
            {/* macOS Window Header */}
            <div
              style={{ padding: "18px 28px" }}
              className="flex items-center justify-between border-b border-white/10"
            >
              <span
                style={{
                  fontFamily:
                    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                  lineHeight: 1.4,
                }}
                className="block text-[11px] tracking-[0.22em] text-neutral-400"
              >
                {cap.index} // CAPABILITY
              </span>
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
              </div>
            </div>

            {/* 2-Column Content */}
            <div className="flex flex-col gap-8 p-8 md:flex-row md:items-stretch md:justify-between md:p-10">
              <div className="flex w-full flex-col justify-between gap-8 md:w-[48%]">
                <div>
                  <h3 className="font-sans text-2xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-[1.85rem]">
                    {cap.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
                    {cap.desc}
                  </p>
                </div>

                <div>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-white/40 hover:bg-white hover:text-black"
                  >
                    <span>{cap.cta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="w-full md:w-[48%]">
                <div className="overflow-hidden rounded-xl border border-white/10 bg-black/40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cap.image}
                    alt={cap.title}
                    style={{ width: "100%", height: "360px", objectFit: "cover" }}
                    className="block grayscale contrast-110"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CapabilitiesSection;
