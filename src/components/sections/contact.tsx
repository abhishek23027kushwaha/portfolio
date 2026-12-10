"use client";
import React from "react";
import { ArrowUpRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  return (
    <SectionWrapper id="contact" className="relative z-10 mx-auto max-w-7xl px-4 py-24 md:px-8">
      {/* Work Together CTA Header */}
      <div className="mb-16 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-muted-foreground">
          AVAILABLE FOR PROJECTS
        </p>
        <h2 className="mt-4 font-display text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl md:text-7xl">
          Let&apos;s work
        </h2>
        <div className="mt-2 flex items-center justify-center gap-6">
          <span className="hidden h-px flex-1 max-w-[140px] bg-border sm:block" />
          <span className="font-display text-5xl font-extrabold tracking-tight text-muted-foreground sm:text-6xl md:text-7xl">
            together
          </span>
          <span className="hidden h-px flex-1 max-w-[140px] bg-border sm:block" />
        </div>
        <div className="mt-8 flex justify-center">
          <a
            href={`mailto:${config.email}`}
            aria-label="Send email"
            className="flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-background transition-transform hover:scale-105"
          >
            <ArrowUpRight className="h-6 w-6" />
          </a>
        </div>
      </div>

      {/* Contact Form */}
      <div className="mx-auto max-w-2xl">
        <Card className="border-border bg-surface/90 backdrop-blur-sm rounded-2xl">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Send a Message</CardTitle>
            <CardDescription>
              Email me directly at{" "}
              <a
                target="_blank"
                rel="noreferrer"
                href={`mailto:${config.email}`}
                className="font-mono text-foreground underline underline-offset-4"
              >
                {config.email}
              </a>{" "}
              or drop your message below.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;
