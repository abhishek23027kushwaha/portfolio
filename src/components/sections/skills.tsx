"use client";

import React from "react";
import {
  BarChart3,
  Bot,
  Code2,
  Cpu,
  Database,
  FileCheck2,
  Gauge,
  Globe,
  Inbox,
  Layout,
  Link2,
  Mail,
  MailCheck,
  Plug,
  Rocket,
  Search,
  Send,
  Server,
  Sparkles,
  Target,
  Terminal,
  Workflow,
  Wrench,
} from "lucide-react";
import {
  SiBrevo,
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiFacebook,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGo,
  SiGoogleanalytics,
  SiGooglesearchconsole,
  SiGraphql,
  SiJavascript,
  SiLangchain,
  SiMailgun,
  SiMailtrap,
  SiMake,
  SiMeta,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiRedux,
  SiResend,
  SiSocketdotio,
  SiTailwindcss,
  SiTelegram,
  SiTensorflow,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { FaAws, FaJava } from "react-icons/fa6";

const WORKFLOW_STEPS = [
  { step: "ARCHITECT", icon: <Terminal className="h-4 w-4" /> },
  { step: "EMBED", icon: <Bot className="h-4 w-4" /> },
  { step: "OPTIMIZE", icon: <Cpu className="h-4 w-4" /> },
  { step: "DEPLOY", icon: <Rocket className="h-4 w-4" /> },
];

type SkillItem = {
  label: string;
  icon: React.ReactNode;
};

type SkillCategory = {
  title: string;
  icon: React.ReactNode;
  items: SkillItem[];
};

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "PROGRAMMING LANGUAGES",
    icon: <Code2 className="h-4 w-4" />,
    items: [
      { label: "Python", icon: <SiPython className="h-3.5 w-3.5" /> },
      { label: "JavaScript", icon: <SiJavascript className="h-3.5 w-3.5" /> },
      { label: "TypeScript", icon: <SiTypescript className="h-3.5 w-3.5" /> },
      { label: "Java", icon: <FaJava className="h-3.5 w-3.5" /> },
      { label: "C++", icon: <SiCplusplus className="h-3.5 w-3.5" /> },
      { label: "Go", icon: <SiGo className="h-3.5 w-3.5" /> },
      { label: "SQL", icon: <Database className="h-3.5 w-3.5" /> },
    ],
  },
  {
    title: "GENERATIVE AI & RAG",
    icon: <Bot className="h-4 w-4" />,
    items: [
      { label: "LLMs & AI Agents", icon: <Bot className="h-3.5 w-3.5" /> },
      { label: "LangChain", icon: <SiLangchain className="h-3.5 w-3.5" /> },
      { label: "LangGraph", icon: <Sparkles className="h-3.5 w-3.5" /> },
      { label: "RAG Pipelines", icon: <Database className="h-3.5 w-3.5" /> },
      { label: "Embeddings", icon: <Cpu className="h-3.5 w-3.5" /> },
      { label: "Vector Search", icon: <Sparkles className="h-3.5 w-3.5" /> },
      { label: "Prompt Engineering", icon: <Terminal className="h-3.5 w-3.5" /> },
    ],
  },
  {
    title: "BACKEND & FRAMEWORKS",
    icon: <Server className="h-4 w-4" />,
    items: [
      { label: "Node.js", icon: <SiNodedotjs className="h-3.5 w-3.5" /> },
      { label: "Express.js", icon: <SiExpress className="h-3.5 w-3.5" /> },
      { label: "REST APIs", icon: <Server className="h-3.5 w-3.5" /> },
      { label: "GraphQL", icon: <SiGraphql className="h-3.5 w-3.5" /> },
      { label: "Socket.IO", icon: <SiSocketdotio className="h-3.5 w-3.5" /> },
      { label: "JWT & RBAC", icon: <Code2 className="h-3.5 w-3.5" /> },
    ],
  },
  {
    title: "DATABASES & CACHING",
    icon: <Database className="h-4 w-4" />,
    items: [
      { label: "MongoDB", icon: <SiMongodb className="h-3.5 w-3.5" /> },
      { label: "PostgreSQL", icon: <SiPostgresql className="h-3.5 w-3.5" /> },
      { label: "MySQL", icon: <SiMysql className="h-3.5 w-3.5" /> },
      { label: "Redis", icon: <SiRedis className="h-3.5 w-3.5" /> },
      { label: "Firebase", icon: <SiFirebase className="h-3.5 w-3.5" /> },
    ],
  },
  {
    title: "FRONTEND",
    icon: <Layout className="h-4 w-4" />,
    items: [
      { label: "React.js", icon: <SiReact className="h-3.5 w-3.5" /> },
      { label: "Next.js", icon: <SiNextdotjs className="h-3.5 w-3.5" /> },
      { label: "Redux Toolkit", icon: <SiRedux className="h-3.5 w-3.5" /> },
      { label: "Tailwind CSS", icon: <SiTailwindcss className="h-3.5 w-3.5" /> },
      { label: "React Native", icon: <SiReact className="h-3.5 w-3.5" /> },
    ],
  },
  {
    title: "ML & DATA SCIENCE",
    icon: <Cpu className="h-4 w-4" />,
    items: [
      { label: "PyTorch", icon: <SiPytorch className="h-3.5 w-3.5" /> },
      { label: "TensorFlow", icon: <SiTensorflow className="h-3.5 w-3.5" /> },
      { label: "Scikit-learn", icon: <Cpu className="h-3.5 w-3.5" /> },
      { label: "NLP", icon: <Sparkles className="h-3.5 w-3.5" /> },
    ],
  },
  {
    title: "DEVOPS, CLOUD & TOOLS",
    icon: <Wrench className="h-4 w-4" />,
    items: [
      { label: "Docker", icon: <SiDocker className="h-3.5 w-3.5" /> },
      { label: "Git", icon: <SiGit className="h-3.5 w-3.5" /> },
      { label: "GitHub", icon: <SiGithub className="h-3.5 w-3.5" /> },
      { label: "Postman", icon: <SiPostman className="h-3.5 w-3.5" /> },
      { label: "Vercel", icon: <SiVercel className="h-3.5 w-3.5" /> },
      { label: "AWS S3 & Lambda", icon: <Wrench className="h-3.5 w-3.5" /> },
      { label: "Razorpay & BullMQ", icon: <Rocket className="h-3.5 w-3.5" /> },
    ],
  },
  {
    title: "COMMUNICATION & EMAIL SERVICES",
    icon: <Mail className="h-4 w-4" />,
    items: [
      { label: "Resend", icon: <SiResend className="h-3.5 w-3.5" /> },
      { label: "SendGrid", icon: <Send className="h-3.5 w-3.5" /> },
      { label: "Postmark", icon: <MailCheck className="h-3.5 w-3.5" /> },
      { label: "Mailgun", icon: <SiMailgun className="h-3.5 w-3.5" /> },
      { label: "Amazon SES", icon: <FaAws className="h-3.5 w-3.5" /> },
      { label: "Mailtrap", icon: <SiMailtrap className="h-3.5 w-3.5" /> },
      { label: "MailerSend", icon: <Inbox className="h-3.5 w-3.5" /> },
      { label: "Brevo", icon: <SiBrevo className="h-3.5 w-3.5" /> },
    ],
  },
  {
    title: "AUTOMATION & WORKFLOW INTEGRATIONS",
    icon: <Workflow className="h-4 w-4" />,
    items: [
      { label: "Make.com", icon: <SiMake className="h-3.5 w-3.5" /> },
      { label: "Pabbly Connect", icon: <Plug className="h-3.5 w-3.5" /> },
      { label: "Workflow Automation", icon: <Workflow className="h-3.5 w-3.5" /> },
      { label: "Telegram Bot API", icon: <SiTelegram className="h-3.5 w-3.5" /> },
      { label: "Facebook Graph API", icon: <SiFacebook className="h-3.5 w-3.5" /> },
      { label: "Meta Lead Ads", icon: <SiMeta className="h-3.5 w-3.5" /> },
      { label: "Meta Pixel", icon: <Target className="h-3.5 w-3.5" /> },
    ],
  },
  {
    title: "SEO & DIGITAL OPTIMIZATION",
    icon: <Search className="h-4 w-4" />,
    items: [
      { label: "Technical SEO", icon: <Wrench className="h-3.5 w-3.5" /> },
      { label: "On-Page SEO", icon: <FileCheck2 className="h-3.5 w-3.5" /> },
      { label: "Off-Page SEO", icon: <Link2 className="h-3.5 w-3.5" /> },
      { label: "Keyword Research", icon: <Search className="h-3.5 w-3.5" /> },
      { label: "SEO Auditing", icon: <BarChart3 className="h-3.5 w-3.5" /> },
      { label: "Google Search Console", icon: <SiGooglesearchconsole className="h-3.5 w-3.5" /> },
      { label: "Google Analytics 4", icon: <SiGoogleanalytics className="h-3.5 w-3.5" /> },
      { label: "Performance Optimization", icon: <Gauge className="h-3.5 w-3.5" /> },
    ],
  },
];

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 md:px-8"
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.26em] text-muted-foreground">
          // TECH_STACK
        </p>
        <h2
          style={{ fontSize: "clamp(2.4rem, 4.4vw, 3.6rem)", lineHeight: 1.04 }}
          className="mt-3 font-sans font-extrabold tracking-tight text-foreground"
        >
          My Tech Stack
        </h2>
      </div>

      {/* 4-Step Workflow Bar */}
      <div className="mt-10 grid w-full grid-cols-2 gap-4 md:flex md:flex-row">
        {WORKFLOW_STEPS.map((item) => (
          <div
            key={item.step}
            style={{ flex: "1 1 0%", padding: "16px 20px", minHeight: "72px" }}
            className="flex items-center gap-4 rounded-xl border border-border bg-surface"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-foreground text-background">
              {item.icon}
            </span>
            <span
              style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace' }}
              className="text-xs font-bold tracking-[0.18em] text-foreground"
            >
              {item.step}
            </span>
          </div>
        ))}
      </div>

      {/* 3-Column Category Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {SKILL_CATEGORIES.map((cat) => (
          <div
            key={cat.title}
            className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-foreground/30"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background/80 text-foreground">
                {cat.icon}
              </span>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-foreground/90">
                {cat.title}
              </h3>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {cat.items.map((skill) => (
                <span
                  key={skill.label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-white/30 hover:bg-white/[0.1]"
                >
                  <span className="text-foreground/85">{skill.icon}</span>
                  <span>{skill.label}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
