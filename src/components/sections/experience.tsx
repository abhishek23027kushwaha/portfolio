"use client";

import React, { useState } from "react";
import { EXPERIENCE, SkillNames, SKILLS } from "@/data/constants";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { usePreloader } from "../preloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Briefcase, GraduationCap } from "lucide-react";

type FilterTab = "all" | "work" | "education";

const ExperienceSection = () => {
  const [filter, setFilter] = useState<FilterTab>("all");

  const tagged = EXPERIENCE.map((exp) => {
    const isEdu =
      exp.title.toLowerCase().includes("b.tech") ||
      exp.company.toLowerCase().includes("vishwavidyalaya");
    return {
      ...exp,
      kind: (isEdu ? "education" : "work") as "education" | "work",
    };
  });

  const workCount = tagged.filter((e) => e.kind === "work").length;
  const eduCount = tagged.filter((e) => e.kind === "education").length;
  const visible =
    filter === "all" ? tagged : tagged.filter((e) => e.kind === filter);

  return (
    <SectionWrapper
      id="experience"
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 md:px-8"
    >
      <div className="mb-10">
        <p className="font-mono text-sm uppercase tracking-[0.24em] text-muted-foreground">
          // JOURNEY
        </p>
        <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-[3.5rem] md:leading-[1.04]">
          Experience Timeline
        </h2>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
          Education, engineering milestones, and competitive programming progress.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="mb-12 flex flex-wrap gap-2">
        {(
          [
            { id: "all", label: "ALL MILESTONES", count: tagged.length },
            { id: "work", label: "WORK & PROJECTS", count: workCount },
            { id: "education", label: "EDUCATION & DSA", count: eduCount },
          ] as const
        ).map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-semibold tracking-wider transition-colors",
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-surface text-muted-foreground hover:text-foreground"
              )}
            >
              <span>{tab.label}</span>
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px]",
                  active ? "bg-background/15" : "bg-background/60"
                )}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Alternating 2-Column Vertical Timeline */}
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

        <div className="flex flex-col gap-10">
          {visible.map((exp, index) => {
            const isLeft = index % 2 === 0;
            const active = exp.periods.some((p) => p.end === "Present");
            return (
              <div
                key={exp.id}
                className={cn(
                  "relative grid grid-cols-1 md:grid-cols-2 md:gap-12 pl-10 md:pl-0"
                )}
              >
                {/* Milestone Node */}
                <span className="absolute left-[11px] md:left-1/2 top-6 z-10 flex h-3 w-3 md:-translate-x-1/2">
                  {active && (
                    <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75" />
                  )}
                  <span
                    className={cn(
                      "relative h-3 w-3 rounded-full border-2 border-background",
                      active ? "bg-emerald-500" : "bg-foreground"
                    )}
                  />
                </span>

                <div
                  className={cn(
                    isLeft ? "md:col-start-1 md:pr-4" : "md:col-start-2 md:pl-4"
                  )}
                >
                  <ExperienceCard experience={exp} index={index} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
};

const ExperienceCard = ({
  experience,
  index,
}: {
  experience: (typeof EXPERIENCE)[0] & { kind: "education" | "work" };
  index: number;
}) => {
  const { isLoading } = usePreloader();
  return (
    <motion.div
      key={isLoading ? "static" : "reveal"}
      initial={isLoading ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <Card className="group border-border bg-surface text-card-foreground transition-colors duration-300 hover:border-foreground/30">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                {experience.periods.map((p, i) => (
                  <span
                    key={i}
                    className="inline-block rounded-full bg-foreground px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-background"
                  >
                    {p.start} - {p.end}
                  </span>
                ))}
              </div>
              <CardTitle className="text-xl font-bold tracking-tight">
                {experience.title}
              </CardTitle>
              <div className="text-sm font-medium text-muted-foreground">
                {experience.company}
              </div>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background/60 text-foreground">
              {experience.kind === "education" ? (
                <GraduationCap className="h-5 w-5" />
              ) : (
                <Briefcase className="h-5 w-5" />
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <ul className="ml-4 list-disc list-outside space-y-2 text-sm leading-relaxed text-muted-foreground">
            {experience.description.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {experience.skills.map((skillName) => {
              const skill = SKILLS[skillName as SkillNames];
              if (!skill) return null;
              return (
                <Badge
                  key={skillName}
                  variant="outline"
                  className="gap-1.5 rounded-full border-border bg-background/60 text-xs font-normal text-muted-foreground"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={skill.icon}
                    alt={skill.label}
                    className="h-3.5 w-3.5 object-contain opacity-85"
                  />
                  {skill.label}
                </Badge>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ExperienceSection;
