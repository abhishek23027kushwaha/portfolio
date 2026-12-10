"use client";

import React, { useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { config } from "@/data/config";
import { useToast } from "@/components/ui/use-toast";

export default function ContactPanel() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(config.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const combinedMessage = subject.trim()
        ? `Subject: ${subject.trim()}\n\n${message.trim()}`
        : message.trim();

      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          message: combinedMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to send message");
      }
      toast({
        title: "Message sent!",
        description: "Thanks for reaching out — I'll get back to you soon.",
      });
      setFullName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err: any) {
      toast({
        title: "Could not send message",
        description: err?.message || "Please try emailing directly.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{ paddingTop: "72px", paddingBottom: "96px" }}
      className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 md:flex-row md:items-start md:justify-between md:px-8"
    >
      {/* Left Column */}
      <div className="flex w-full flex-col gap-7 md:w-[46%]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-muted-foreground">
            // CONTACT
          </p>
          <h1
            style={{ fontSize: "clamp(2.5rem, 4.5vw, 3.75rem)", lineHeight: 1.04 }}
            className="mt-4 font-sans font-extrabold tracking-tight text-foreground"
          >
            Let&apos;s Build
            <br />
            Something
            <br />
            Together.
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            I&apos;m currently open to internship opportunities, freelance
            collaborations, and exciting projects. If you have an idea or just
            want to say hi, my inbox is always open.
          </p>
        </div>

        {/* Available for work pill */}
        <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>Available for work</span>
        </div>

        {/* Direct Links */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${config.email}`}
              className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground">
                <Mail className="h-4 w-4" />
              </span>
              <span>{config.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </div>

          <a
            href={config.social.github}
            target="_blank"
            rel="noreferrer"
            className="flex w-fit items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground">
              <SiGithub className="h-4 w-4" />
            </span>
            <span>github.com/{config.githubUsername}</span>
          </a>

          <a
            href={config.social.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex w-fit items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground">
              <FaLinkedin className="h-4 w-4" />
            </span>
            <span>linkedin.com/in/abhishek-kumar</span>
          </a>
        </div>
      </div>

      {/* Right Column: Form Card */}
      <div className="w-full md:w-[50%]">
        <div
          style={{
            backgroundColor: "#141414",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            borderRadius: "16px",
            padding: "28px",
          }}
        >
          <h2 className="font-mono text-sm font-bold uppercase tracking-[0.16em] text-white">
            SEND A MESSAGE
          </h2>
          <p className="mt-1.5 text-xs text-neutral-400">
            Recruiters, founders, and collaborators: send a direct note to Abhishek.
          </p>

          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "14px", marginTop: "24px" }}
          >
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your Name"
              style={{
                backgroundColor: "#1b1b1b",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "10px",
                padding: "14px 16px",
              }}
              className="w-full text-sm text-white placeholder:text-neutral-500 outline-none focus:border-white/30"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              style={{
                backgroundColor: "#1b1b1b",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "10px",
                padding: "14px 16px",
              }}
              className="w-full text-sm text-white placeholder:text-neutral-500 outline-none focus:border-white/30"
            />
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              style={{
                backgroundColor: "#1b1b1b",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "10px",
                padding: "14px 16px",
              }}
              className="w-full text-sm text-white placeholder:text-neutral-500 outline-none focus:border-white/30"
            />
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your Message"
              style={{
                backgroundColor: "#1b1b1b",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "10px",
                padding: "14px 16px",
              }}
              className="w-full resize-none text-sm text-white placeholder:text-neutral-500 outline-none focus:border-white/30"
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                backgroundColor: "#ffffff",
                color: "#000000",
                padding: "15px 24px",
                borderRadius: "9999px",
                marginTop: "6px",
              }}
              className="inline-flex w-full items-center justify-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] transition-transform hover:scale-[1.01] disabled:opacity-60"
            >
              <span>{loading ? "SENDING..." : "SEND MESSAGE"}</span>
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
