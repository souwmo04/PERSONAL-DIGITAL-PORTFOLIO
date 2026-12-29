"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { timeline } from "@/content/experience";
import { useTilt } from "@/components/ui/useTilt";

const EASE = [0.16, 1, 0.3, 1] as const;

const KIND_STYLE: Record<string, string> = {
  research: "",
  engineering: "!border-sky-300/30 !bg-sky-300/10 !text-sky-100",
  design: "!border-pink-300/30 !bg-pink-300/10 !text-pink-200",
  leadership: "!border-amber-300/30 !bg-amber-300/10 !text-amber-200",
  education: "!border-aqua/30 !bg-aqua/10 !text-cyan-100",
};

/** Distance from the top of an entry to its node (`top-7`). */
const NODE_TOP = 28;

/** Glow layers hold a static shadow and only crossfade: full when active, a soft afterglow once passed, off when upcoming. */
const FADE = "transition-opacity duration-700 ease-out-expo";
const glowLevel = (i: number, active: number) => (i === active ? "opacity-100" : i < active ? "opacity-35" : "opacity-0");

/**
 * Career timeline: a comet of light runs down the centre line at the reading position and
 * switches each entry on as it arrives; cards slide in from alternating sides.
 */
export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 55%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const progress = useReducedMotion() ? scrollYProgress : fill;
  const cometY = useTransform(fill, (v) => `${(v - 1) * 100}%`);
  const cometOpacity = useTransform(fill, [0, 0.05], [0, 1]);
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(-1);
  const tilt = useTilt(5);

  // The active entry is the last one the light has reached. Setting the same index again does not re-render.
  useMotionValueEvent(progress, "change", (v) => {
    if (!ref.current || !listRef.current) return;
    const head = v * ref.current.offsetHeight;
    const items = Array.from(listRef.current.children) as HTMLElement[];
    setActive(items.filter((el) => el.offsetTop + NODE_TOP <= head).length - 1);
  });

  return (
    <section id="career" aria-labelledby="career-title" className="section-y relative">
      <div className="container-page">
        <SectionTitle
          id="career-title"
          eyebrow="Trajectory"
          title="Career &"
          accent="journey"
          lead="Research, community work at IEEE NSU, and the schools that got me here."
        />

        <div ref={ref} className="relative mx-auto mt-20 max-w-5xl">
          {/* Track */}
          <div aria-hidden className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-line md:left-1/2" />
          <motion.div
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-4 top-0 w-[3px] origin-top -translate-x-1/2 bg-gradient-to-b from-violet-deep via-violet to-iris neon-line md:left-1/2"
          />
          {/* Comet: sits at the bottom of a full-height layer, so moving the layer by % follows the line's tip */}
          <motion.div
            aria-hidden
            style={{ y: cometY, opacity: cometOpacity }}
            className="pointer-events-none absolute bottom-0 left-4 top-0 w-[3px] -translate-x-1/2 motion-reduce:hidden md:left-1/2"
          >
            <span className="absolute inset-x-0 bottom-0 h-24 rounded-full bg-gradient-to-b from-transparent via-iris to-white" />
            <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_3px_var(--color-iris),0_0_30px_8px_var(--color-violet),0_0_60px_14px_var(--color-violet-deep)]" />
          </motion.div>

          <ol ref={listRef} className="space-y-14 md:space-y-20">
            {timeline.map((t, i) => {
              const left = i % 2 === 0;
              const on = i === active;
              const glow = `${FADE} ${glowLevel(i, active)}`;
              return (
                <li key={t.title} className="relative grid md:grid-cols-2 md:gap-16">
                  {/* Node */}
                  <motion.span
                    aria-hidden
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "0px 0px -30% 0px" }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="absolute left-4 top-7 z-10 size-4 -translate-x-1/2 md:left-1/2"
                  >
                    {/* One soft ring when the light arrives */}
                    <motion.span
                      initial={false}
                      animate={on ? { scale: [1, 4], opacity: [0.8, 0] } : { scale: 1, opacity: 0 }}
                      transition={{ duration: on ? 1.2 : 0, ease: EASE }}
                      className="absolute inset-0 rounded-full border border-iris motion-reduce:hidden"
                    />
                    <span
                      className={`absolute inset-0 grid place-items-center rounded-full bg-void ring-1 ring-violet transition-transform duration-700 ease-out-expo ${on ? "scale-150" : ""}`}
                    >
                      <span className={`absolute inset-0 rounded-full shadow-[0_0_14px_3px_var(--color-violet),0_0_36px_8px_var(--color-violet-deep)] ${glow}`} />
                      <span className={`size-1.5 rounded-full bg-iris ${FADE} ${i > active ? "opacity-50" : ""}`} />
                      <span className={`absolute size-2 rounded-full bg-white ${FADE} ${on ? "opacity-100" : "opacity-0"}`} />
                    </span>
                  </motion.span>

                  {/* Tilt is read here, so the glow and the card inherit the same angles */}
                  <motion.div
                    {...tilt}
                    initial={{ opacity: 0, x: left ? -60 : 60, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                    transition={{ duration: 1.1, ease: EASE }}
                    className={`relative ml-10 md:ml-0 ${left ? "md:col-start-1" : "md:col-start-2"}`}
                  >
                    {/* Outer glow: behind the card, because the card clips its own overflow */}
                    <div
                      aria-hidden
                      className={`fx-follow pointer-events-none absolute inset-0 rounded-3xl shadow-[0_0_26px_0_color-mix(in_oklab,_var(--color-violet)_70%,_transparent),0_0_90px_-4px_var(--color-violet-deep)] ${glowLevel(i, active)}`}
                    />
                    <article className="fx-card group relative overflow-hidden rounded-3xl glass p-7 hover:border-violet/30">
                      <div aria-hidden className="absolute -right-10 -top-10 size-40 rounded-full bg-violet/0 blur-[60px] transition-colors duration-700 group-hover:bg-violet/25" />
                      {/* Lit rim: inside the card so it tilts with it */}
                      <div
                        aria-hidden
                        className={`pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1.5px_var(--color-iris),inset_0_0_24px_-4px_color-mix(in_oklab,_var(--color-violet)_70%,_transparent)] ${glow}`}
                      />
                      <div className="relative flex flex-wrap items-center gap-3">
                        <span className={`pill !text-[0.625rem] ${KIND_STYLE[t.kind] ?? ""}`}>{t.kind}</span>
                        <span className="flex items-center gap-2 font-mono text-xs text-white/85">
                          {t.period.includes("Present") || t.period === "Ongoing" ? (
                            <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                          ) : null}
                          {t.period}
                        </span>
                      </div>
                      <h3 className="font-display relative mt-5 text-2xl font-semibold leading-tight">
                        {/* Glow copy of the title, drawn from an attribute so the text is not in the DOM twice */}
                        <span
                          aria-hidden
                          data-text={t.title}
                          className={`pointer-events-none absolute inset-0 -z-10 text-transparent [text-shadow:0_0_14px_var(--color-violet),0_0_34px_var(--color-violet-deep)] before:content-[attr(data-text)] ${FADE} ${on ? "opacity-100" : "opacity-0"}`}
                        />
                        {t.title}
                      </h3>
                      <p className="relative mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-iris">
                        {t.org}
                        {t.mode ? (
                          <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-white/65">— {t.mode}</span>
                        ) : null}
                      </p>
                      <p className="relative mt-4 text-[0.95rem] leading-relaxed text-white">{t.detail}</p>
                      {t.points ? (
                        <ul className="relative mt-4 space-y-2">
                          {t.points.map((pt) => (
                            <li key={pt} className="flex gap-2.5 text-sm leading-relaxed text-white">
                              <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-iris" />
                              {pt}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {t.tags?.length ? (
                        <ul className="relative mt-5 flex flex-wrap gap-2 border-t border-line pt-5" aria-label="Skills">
                          {t.tags.map((tag) => (
                            <li key={tag} className="chip !text-white">
                              {tag}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
