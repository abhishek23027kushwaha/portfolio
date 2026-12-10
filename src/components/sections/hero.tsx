"use client";

import Link from "next/link";
import Image from "next/image";
import React from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SiGithub, SiLeetcode } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { config } from "@/data/config";

const MARQUEE_ITEMS = [
  "LLM ENGINEERING",
  "RAG SYSTEMS",
  "AI AGENTS",
  "PYTHON AUTOMATION",
  "BACKEND ENGINEERING",
  "AI INNOVATION",
  "FULL-STACK MERN & NEXT.JS",
  "LANGCHAIN & LANGGRAPH",
  "REAL-TIME SOCKET.IO & WEBRTC",
  "300+ DSA PROBLEMS",
];

const HeroSection = () => {
  const firstName = config.author.split(" ")[0];
  const lastName = config.author.split(" ")[1] ?? "";

  return (
    <section
      id="hero"
      style={{
        backgroundColor: "#141414",
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='0.045'/%3E%3C/svg%3E\")",
      }}
      className="relative flex min-h-screen w-full flex-col justify-between pt-20"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center gap-10 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-8 lg:py-12">
        {/* Left Column */}
        <div className="z-[2] flex w-full flex-col justify-center md:w-[58%]">
          {/* Availability Pill */}
          <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-border bg-surface/90 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            OPEN TO SDE &amp; AI/ML ROLES
          </div>

          {/* Oversized 3-line Uppercase H1 */}
          <h1
            style={{ fontSize: "clamp(3rem, 6.2vw, 5.75rem)", lineHeight: 0.92 }}
            className="font-sans font-extrabold uppercase tracking-[-0.03em] text-foreground"
          >
            HEY, I&apos;M
            <br />
            <span className="relative inline-block mb-1">
              {firstName}
              <svg
                aria-hidden="true"
                viewBox="0 0 280 18"
                fill="none"
                className="absolute -bottom-2 left-0 h-3 w-full text-foreground"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 12C48 4 96 15 142 9C188 3 234 14 278 6"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <br />
            {lastName}
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-[17px]">
            {config.tagline}. Building scalable MERN &amp; Next.js applications,
            real-time systems, and Generative AI workflows with LangChain,
            LangGraph, and RAG.
          </p>

          {/* Single-row Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-background transition-transform hover:scale-[1.02]"
            >
              VIEW PROJECTS
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-foreground/40"
            >
              VIEW RESUME
              <ArrowDown className="h-4 w-4" />
            </Link>

            <div className="flex items-center gap-2">
              {config.social.github && (
                <Link
                  href={config.social.github}
                  target="_blank"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground text-background transition-transform hover:scale-105"
                >
                  <SiGithub size={18} />
                </Link>
              )}
              {config.social.linkedin && (
                <Link
                  href={config.social.linkedin}
                  target="_blank"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground text-background transition-transform hover:scale-105"
                >
                  <FaLinkedin size={18} />
                </Link>
              )}
              {config.social.leetcode && (
                <Link
                  href={config.social.leetcode}
                  target="_blank"
                  aria-label="LeetCode"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground text-background transition-transform hover:scale-105"
                >
                  <SiLeetcode size={18} />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Seamless Blended Grayscale Portrait */}
        <div className="z-[2] flex w-full justify-center md:w-[40%] md:justify-end">
          <div
            style={{
              width: "min(100%, 400px)",
              height: "480px",
              maskImage:
                "radial-gradient(ellipse 84% 88% at 50% 45%, black 55%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 84% 88% at 50% 45%, black 55%, transparent 100%)",
            }}
            className="relative overflow-hidden rounded-2xl"
          >
            <img
              src="/assets/abhishek-portrait-v3.jpg"
              alt={config.author}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }}
              className="grayscale contrast-105 transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>

      {/* Inverted High-Contrast Marquee Banner */}
      <div className="relative z-10 w-full overflow-hidden border-y border-border bg-foreground py-6 text-background">
        <motion.div
          className="flex w-max whitespace-nowrap font-mono text-sm font-bold uppercase tracking-[0.22em] sm:text-base"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 24,
            ease: "linear",
          }}
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="mx-6 inline-flex items-center gap-6">
              <span>{item}</span>
              <span aria-hidden="true">✦</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
