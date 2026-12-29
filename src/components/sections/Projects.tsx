"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectArt } from "@/components/projects/ProjectArt";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Parallax } from "@/components/motion/Parallax";
import { useTilt } from "@/components/ui/useTilt";

const EASE = [0.16, 1, 0.3, 1] as const;
const FILTERS = ["All", "Research", "Applied AI", "Web & Mobile"] as const;

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [expanded, setExpanded] = useState(false);
  const tilt = useTilt(5);
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  // "All" starts with the featured projects; a category shows everything in it.
  const shown = filter === "All" && !expanded ? filtered.filter((p) => p.featured) : filtered;
  const hiddenCount = filtered.length - shown.length;

  return (
    <section id="work" aria-labelledby="work-title" className="section-y relative">
      <div aria-hidden className="pointer-events-none absolute right-0 top-40 -z-10 size-[34rem] rounded-full bg-violet-deep/15 blur-[160px]" />
      <div className="container-page">
        <SectionTitle
          id="work-title"
          eyebrow="Built & shipped"
          title="Selected"
          accent="projects"
          lead="Research systems, applied AI, and web and mobile products, from the question to something that runs."
        />

        <div role="group" aria-label="Filter projects" className="mt-10 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => {
            const count = f === "All" ? projects.length : projects.filter((p) => p.category === f).length;
            const active = f === filter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-5 py-2.5 text-sm transition-colors ${active ? "text-void" : "text-dim hover:text-text"}`}
              >
                {active ? (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet to-iris shadow-[0_0_30px_-4px_color-mix(in_oklab,_var(--color-violet)_80%,_transparent)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : (
                  <span className="absolute inset-0 rounded-full border border-line" />
                )}
                <span className="relative flex items-center gap-2 font-medium">
                  {f}
                  <span className={`rounded-full px-1.5 text-[0.7rem] ${active ? "bg-void/20" : "bg-white/5"}`}>{count}</span>
                </span>
              </button>
            );
          })}
        </div>

        <motion.ul layout className="mt-12 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                exit={{ opacity: 0, scale: 0.94, filter: "blur(8px)", transition: { duration: 0.35 } }}
                transition={{ duration: 0.9, delay: (i % 2) * 0.1, ease: EASE }}
              >
                <Parallax amount={i % 2 ? 50 : 18} className="h-full">
                <article {...tilt} className="fx-card group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] glass hover:border-violet/35">
                  {p.cover ? (
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-night">
                      <Image
                        src={p.cover.src}
                        alt={p.cover.alt}
                        fill
                        sizes="(min-width: 768px) 40rem, 100vw"
                        className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]"
                      />
                      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 rounded-full bg-void/70 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.16em] text-iris backdrop-blur">
                        {p.coverLabel ?? "Real screenshot"}
                      </span>
                    </div>
                  ) : p.visual ? (
                    <ProjectArt visual={p.visual} className="aspect-[16/10] border-b border-line" />
                  ) : null}
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center justify-between gap-4">
                      <span className="pill !text-[0.625rem]">{p.kind}</span>
                      <span className="font-mono text-xs text-faint">{p.index}</span>
                    </div>
                    <h3 className="font-display mt-5 text-2xl font-semibold">
                      <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0">
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[0.97rem] leading-relaxed text-dim">{p.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
                      {p.stack.slice(0, 5).map((s) => (
                        <li key={s} className="chip">
                          {s}
                        </li>
                      ))}
                    </ul>
                    <div className="relative z-10 mt-auto flex items-center gap-4 pt-7 text-sm">
                      <span className="inline-flex items-center gap-1.5 text-iris">
                        Case study
                        <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                      {p.links.github ? (
                        <a href={p.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-dim hover:text-text">
                          <GithubIcon className="size-4" aria-hidden /> GitHub
                        </a>
                      ) : null}
                      {p.links.demo ? (
                        <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className="text-dim hover:text-text">
                          {p.links.demoLabel ?? "Live demo"}
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
                </Parallax>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-12 flex flex-col items-center gap-5">
          {hiddenCount > 0 ? (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-dim transition-colors hover:border-violet/50 hover:text-text"
            >
              Show all projects ({filtered.length})
              <ChevronDown aria-hidden className="size-4 transition-transform group-hover:translate-y-0.5" />
            </button>
          ) : null}
          <MagneticButton href={site.social.github}>
            <GithubIcon className="size-4" aria-hidden /> Visit my GitHub
            <ArrowUpRight aria-hidden className="size-4" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
