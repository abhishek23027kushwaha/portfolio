"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { Bot, Code2, Workflow } from "lucide-react";

const STATS = [
  { target: 250, suffix: "+", label: "DSA PROBLEMS SOLVED" },
  { target: 15, suffix: "+", label: "SOFTWARE PRODUCTS DELIVERED" },
  { target: 3, suffix: "+", label: "COLLEGE HACKATHONS PARTICIPATED" },
  { target: 20, suffix: "+", label: "PROJECTS BUILT" },
];

function CountUpNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <div ref={ref} className="font-sans text-3xl font-extrabold tabular-nums text-foreground sm:text-4xl">
      {count}
      {suffix}
    </div>
  );
}

const WHAT_I_DO = [
  {
    title: "LLM Engineering & AI Agents",
    desc: "Building intelligent LLM applications, autonomous AI agents, and multi-step reasoning workflows using modern LLM frameworks and APIs.",
    icon: <Code2 className="h-5 w-5" />,
  },
  {
    title: "RAG & Knowledge Systems",
    desc: "Engineering retrieval-augmented generation systems, hybrid search pipelines, vector databases, semantic caching, and grounded AI responses.",
    icon: <Bot className="h-5 w-5" />,
  },
  {
    title: "AI Automation & Workflows",
    desc: "Designing scalable backend architectures, automated job pipelines, REST APIs, and full-stack web integrations.",
    icon: <Workflow className="h-5 w-5" />,
  },
];

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 md:px-8"
    >
      <div className="flex flex-col gap-12 md:flex-row md:items-stretch md:justify-between">
        {/* Left Column: Eyebrow + Heading + Bio + Currently Building */}
        <div className="flex w-full flex-col justify-between gap-7 md:w-[47%]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-muted-foreground">
              // ABOUT_ME
            </p>
            <h2
              style={{
                fontFamily:
                  'var(--font-sans), "Inter", "Noto Sans", Arial, ui-sans-serif, system-ui, sans-serif',
                fontSize: "clamp(2.4rem, 4.4vw, 3.6rem)",
                lineHeight: 1.04,
              }}
              className="mt-4 font-extrabold tracking-tight text-foreground"
            >
              The Engineer
              <br />
              Behind The
              <br />
              Intelligence.
            </h2>
          </div>

          <div className="max-w-xl space-y-5 text-left text-[15px] leading-[1.75] text-muted-foreground">
            <p>
              I&apos;m an AI Engineer and Computer Science undergraduate at the
              Central University of Chhattisgarh, focused on building
              production-ready AI systems and intelligent applications. My work
              revolves around solving practical engineering challenges in LLM
              applications, retrieval-augmented generation (RAG), and
              AI-powered automation.
            </p>
            <p>
              I specialize in designing scalable backend architectures, robust
              REST APIs, secure authentication systems, and high-performance
              applications with a strong focus on system design and software
              engineering.
            </p>
            <p>
              I&apos;m passionate about bridging Full-Stack Engineering and
              Generative AI to build intelligent, scalable, and cost-efficient
              solutions using LangChain, LangGraph, modern LLM APIs, and
              advanced agentic workflows.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-3 rounded-full border border-border bg-surface px-4 py-2.5 text-sm">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-muted-foreground">
              Currently Building:{" "}
              <span className="font-semibold text-foreground">
                PostOrbit — AI Social Media Management Platform
              </span>
            </span>
          </div>
        </div>

        {/* Right Column: 2x2 Stat Cards + What I Do */}
        <div className="flex w-full flex-col justify-between gap-7 md:w-[49%]">
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex min-h-[124px] flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-foreground/30"
              >
                <CountUpNumber target={stat.target} suffix={stat.suffix} />
                <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-bold tracking-tight text-foreground">
              What I Do
            </h3>
            {WHAT_I_DO.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-foreground/30"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-foreground text-background">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{item.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
