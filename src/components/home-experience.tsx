"use client";

import { HeroCanvas } from "@/components/hero-canvas";
import { Reveal } from "@/components/reveal";
import { StudioRoomCanvas } from "@/components/studio-room-canvas";
import {
  aboutPillars,
  films,
  heroMetrics,
  instagramReels,
  navigation,
  youtubeFeatures,
} from "@/data/studio-content";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import {
  ArrowRight,
  Camera,
  Clapperboard,
  LayoutDashboard,
  Play,
  Sparkles,
  Tv2,
} from "lucide-react";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";

function SectionHeading({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="max-w-3xl space-y-5">
      <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/65 px-4 py-2 text-[0.65rem] uppercase tracking-[0.35em] text-[var(--muted)] shadow-[0_18px_60px_rgba(20,18,16,0.08)] backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--red)]" />
        {eyebrow}
      </div>
      <h2 className="font-display text-4xl leading-none text-[var(--ink)] md:text-6xl">
        {title}
      </h2>
      <p className="max-w-2xl text-base leading-8 text-[var(--muted)] md:text-lg">
        {body}
      </p>
    </div>
  );
}

export function HomeExperience() {
  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const universeRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress: aboutProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress: universeProgress } = useScroll({
    target: universeRef,
    offset: ["start end", "end start"],
  });

  const aboutWordY = useTransform(aboutProgress, [0, 1], [120, -120]);
  const universeCardY = useTransform(universeProgress, [0, 1], [80, -40]);

  useLayoutEffect(() => {
    if (reduceMotion || !heroRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

      timeline
        .fromTo(
          "[data-hero='glow']",
          { opacity: 0, scale: 0.84 },
          { opacity: 1, scale: 1, duration: 1.4 },
        )
        .fromTo(
          "[data-hero='nav']",
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=1.0",
        )
        .fromTo(
          "[data-hero='copy'] > *",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.12 },
          "-=0.7",
        )
        .fromTo(
          "[data-hero='float']",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          "-=0.6",
        )
        .fromTo(
          "[data-hero='metric']",
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 },
          "-=0.5",
        );
    }, heroRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <main className="relative overflow-x-clip bg-[var(--background)] text-[var(--ink)]">
      <div className="pointer-events-none fixed inset-0 z-[1] grain-overlay opacity-45" />

      <header
        data-hero="nav"
        className="fixed inset-x-0 top-0 z-30 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 opacity-0 md:px-8"
      >
        <div className="inline-flex items-center gap-3 rounded-full border border-white/60 bg-white/70 px-4 py-2 shadow-[0_18px_70px_rgba(22,18,15,0.12)] backdrop-blur-xl">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ink)] text-xs uppercase tracking-[0.35em] text-white">
            DS
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--muted)]">
              Frameworks Studio
            </p>
            <p className="text-sm text-[var(--ink)]">Cinematic worlds for every screen</p>
          </div>
        </div>
        <nav className="hidden items-center gap-3 rounded-full border border-black/10 bg-white/70 px-3 py-2 text-sm text-[var(--muted)] shadow-[0_18px_70px_rgba(22,18,15,0.08)] backdrop-blur-xl lg:flex">
          {navigation.slice(0, 4).map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full px-3 py-2 transition hover:bg-black/[0.04] hover:text-[var(--ink)]"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-2 text-white transition hover:bg-[#1b1b1b]"
          >
            Admin
            <LayoutDashboard className="h-4 w-4" />
          </Link>
        </nav>
      </header>

      <section
        ref={heroRef}
        className="relative flex min-h-screen items-end px-5 pb-14 pt-28 md:px-8 md:pb-16"
      >
        <div className="absolute inset-0 overflow-hidden">
          <HeroCanvas />
          <div
            data-hero="glow"
            className="absolute inset-0 opacity-0"
          >
            <div className="absolute inset-x-[18%] top-[14%] h-48 rounded-full bg-[radial-gradient(circle,_rgba(177,31,34,0.3),_transparent_68%)] blur-3xl" />
            <div className="absolute inset-x-0 bottom-0 h-[45%] bg-[linear-gradient(180deg,rgba(8,8,10,0)_0%,rgba(8,8,10,0.5)_40%,rgba(247,244,239,0.94)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.18),transparent_35%),linear-gradient(180deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.55)_54%,rgba(247,244,239,0.18)_100%)]" />
          </div>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div data-hero="copy" className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/55 bg-white/65 px-4 py-2 text-[0.68rem] uppercase tracking-[0.34em] text-[var(--muted)] shadow-[0_24px_80px_rgba(20,18,16,0.12)] backdrop-blur-xl">
                <Sparkles className="h-3.5 w-3.5 text-[var(--red)]" />
                Luxury Independent Cinema
              </div>
              <h1 className="max-w-5xl font-display text-6xl leading-[0.92] text-white drop-shadow-[0_22px_70px_rgba(0,0,0,0.28)] sm:text-7xl md:text-8xl lg:text-[7.4rem]">
                DS Frameworks Studio
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/82 md:text-2xl md:leading-10">
                Stories that feel like dreams.
              </p>
              <p className="max-w-2xl text-sm leading-7 text-white/65 md:text-base">
                A cinematic universe built for short films, documentaries, AI-directed visuals,
                YouTube craft sessions, and reels that carry the same emotional weight as a
                full-length frame.
              </p>
              <div className="flex flex-col gap-4 pt-4 sm:flex-row">
                <a
                  href="#showcase"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[var(--ink)] px-7 py-4 text-sm uppercase tracking-[0.28em] text-white shadow-[0_24px_90px_rgba(10,10,10,0.28)] transition hover:-translate-y-0.5 hover:bg-[#161616]"
                >
                  Watch Films
                  <Play className="h-4 w-4 fill-current" />
                </a>
                <a
                  href="#universe"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/50 bg-white/12 px-7 py-4 text-sm uppercase tracking-[0.28em] text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/18"
                >
                  Explore Universe
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="grid gap-4 lg:justify-self-end">
              <motion.div
                data-hero="float"
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="max-w-sm justify-self-end rounded-[2rem] border border-white/40 bg-white/14 p-5 text-white shadow-[0_30px_120px_rgba(10,10,10,0.25)] backdrop-blur-2xl"
              >
                <p className="text-xs uppercase tracking-[0.32em] text-white/55">Atmosphere</p>
                <p className="mt-3 font-display text-3xl text-white">Volumetric light, soft fog, and red signal bloom.</p>
              </motion.div>
              <motion.div
                data-hero="float"
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="max-w-sm justify-self-start rounded-[2rem] border border-white/50 bg-[linear-gradient(180deg,rgba(255,255,255,0.78),rgba(255,255,255,0.32))] p-5 text-[var(--ink)] shadow-[0_30px_120px_rgba(10,10,10,0.12)] backdrop-blur-2xl"
              >
                <p className="text-xs uppercase tracking-[0.32em] text-[var(--muted)]">Floating Objects</p>
                <p className="mt-3 text-sm leading-7">
                  Film strips, camera rigs, reflective surfaces, holographic particles, and
                  spotlight shadows staged like an opening title sequence.
                </p>
              </motion.div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {heroMetrics.map((metric, index) => (
              <div
                key={metric.label}
                data-hero="metric"
                className="rounded-[1.75rem] border border-black/8 bg-white/70 p-5 opacity-0 shadow-[0_24px_90px_rgba(16,16,18,0.08)] backdrop-blur-xl"
              >
                <p className="font-display text-4xl text-[var(--ink)] md:text-5xl">{metric.value}</p>
                <p className="mt-3 text-sm uppercase tracking-[0.26em] text-[var(--muted)]">
                  {metric.label}
                </p>
                <div
                  className="mt-5 h-px w-full bg-[linear-gradient(90deg,rgba(177,31,34,0.5),rgba(0,0,0,0))]"
                  style={{ opacity: 0.6 + index * 0.1 }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        ref={aboutRef}
        className="relative mx-auto grid w-full max-w-7xl gap-14 px-5 py-24 md:px-8 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <Reveal>
          <SectionHeading
            eyebrow="About the creator"
            title="An independent filmmaker building worlds with a phone, a timeline, and a machine that can dream."
            body="DS Frameworks Studio blends tactile filmmaking instincts with AI-assisted exploration, shaping intimate stories through editing discipline, motion-led design, and a cinematic sense of atmosphere."
          />
        </Reveal>

        <div className="relative overflow-hidden rounded-[2.5rem] border border-black/8 bg-white/72 p-7 shadow-[0_24px_100px_rgba(20,18,16,0.08)] backdrop-blur-xl md:p-9">
          <motion.div
            style={{ y: aboutWordY }}
            className="pointer-events-none absolute -right-20 top-8 font-display text-[6rem] uppercase tracking-[0.18em] text-black/[0.03] md:text-[9rem]"
          >
            Worlds
          </motion.div>
          <Reveal className="relative z-10 space-y-8">
            <p className="max-w-2xl text-lg leading-9 text-[var(--muted)]">
              The process starts with lived textures: handheld shots, low-light discovery,
              environmental sound, and performance. AI tools extend the reach, but the final
              feeling remains human, editorial, and deeply paced.
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {aboutPillars.map((pillar, index) => (
                <motion.article
                  key={pillar.title}
                  whileHover={reduceMotion ? undefined : { y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[1.8rem] border border-black/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(247,244,239,0.76))] p-5 shadow-[0_18px_60px_rgba(20,18,16,0.06)]"
                >
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ink)] text-xs uppercase tracking-[0.22em] text-white">
                    0{index + 1}
                  </div>
                  <h3 className="mt-4 font-display text-3xl text-[var(--ink)]">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {pillar.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="showcase"
        className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-5 py-24 md:px-8"
      >
        <Reveal>
          <SectionHeading
            eyebrow="Film showcase"
            title="A premium catalogue designed like a moving release slate."
            body="Each card balances poster energy, metadata clarity, and motion-led polish, channeling the confidence of a luxury streaming interface without losing the soul of an indie studio."
          />
        </Reveal>

        <div className="grid gap-6 xl:grid-cols-2">
          {films.map((film, index) => (
            <Reveal key={film.title} delay={index * 0.05}>
              <motion.article
                whileHover={reduceMotion ? undefined : { y: -10, scale: 1.01 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group grid gap-5 overflow-hidden rounded-[2.4rem] border border-black/8 bg-white/78 p-5 shadow-[0_28px_100px_rgba(14,12,10,0.08)] backdrop-blur-xl md:grid-cols-[0.82fr_1.18fr] md:p-6"
              >
                <div
                  className={`relative flex aspect-[3/4] min-h-[320px] flex-col justify-between overflow-hidden rounded-[1.9rem] bg-gradient-to-br ${film.accent} p-6 text-white`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.24),transparent_42%),linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.58))]" />
                  <div className="relative flex items-center justify-between text-[0.68rem] uppercase tracking-[0.32em] text-white/72">
                    <span>{film.category}</span>
                    <span>{film.year}</span>
                  </div>
                  <div className="relative space-y-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-black/20 px-3 py-1 text-[0.65rem] uppercase tracking-[0.28em]">
                      {film.status}
                    </div>
                    <h3 className="max-w-[10ch] font-display text-5xl leading-[0.9] text-white md:text-6xl">
                      {film.title}
                    </h3>
                    <p className="max-w-xs text-sm leading-6 text-white/80">{film.tone}</p>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-6 py-2">
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center gap-3 text-[0.68rem] uppercase tracking-[0.28em] text-[var(--muted)]">
                      <span className="rounded-full border border-black/8 bg-black/[0.03] px-3 py-2">
                        IMDB {film.rating}
                      </span>
                      <span className="rounded-full border border-black/8 bg-black/[0.03] px-3 py-2">
                        {film.runtime}
                      </span>
                      <span className="rounded-full border border-black/8 bg-black/[0.03] px-3 py-2">
                        {film.category}
                      </span>
                    </div>
                    <p className="text-base leading-8 text-[var(--muted)]">{film.synopsis}</p>
                  </div>

                  <div className="grid gap-4 border-t border-black/8 pt-5 md:grid-cols-[1fr_auto] md:items-end">
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
                        Trailer presence
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[var(--ink)]">
                        Cinematic zoom, soft glow border, hover reveal, and an interface ready for
                        live trailer embeds.
                      </p>
                    </div>
                    <button className="inline-flex items-center justify-center gap-3 rounded-full bg-[var(--ink)] px-5 py-3 text-sm uppercase tracking-[0.28em] text-white transition group-hover:bg-[var(--red)]">
                      Play Trailer
                      <Play className="h-4 w-4 fill-current" />
                    </button>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        id="social"
        className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-24 md:px-8 xl:grid-cols-[1.1fr_0.9fr]"
      >
        <Reveal className="space-y-8">
          <SectionHeading
            eyebrow="YouTube"
            title="Latest uploads framed like premium episodic releases."
            body="The YouTube system favors clean pacing, bold thumbnail staging, and modular cards ready for real embed links and content feeds."
          />
          <div className="flex snap-x gap-5 overflow-x-auto pb-4">
            {youtubeFeatures.map((item) => (
              <motion.article
                key={item.title}
                whileHover={reduceMotion ? undefined : { y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group min-w-[320px] snap-start rounded-[2rem] border border-black/8 bg-white/78 p-5 shadow-[0_24px_90px_rgba(14,12,10,0.08)] backdrop-blur-xl"
              >
                <div className="relative overflow-hidden rounded-[1.6rem] bg-[linear-gradient(135deg,#0f0f11_0%,#390d10_50%,#f3e8dc_100%)] p-5 text-white">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_35%)]" />
                  <div className="relative flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[0.65rem] uppercase tracking-[0.28em] text-white/70">
                      <Tv2 className="h-3.5 w-3.5 text-[var(--red-bright)]" />
                      {item.tag}
                    </div>
                    <span className="text-sm text-white/72">{item.duration}</span>
                  </div>
                  <div className="relative mt-16 flex items-end justify-between">
                    <div>
                      <h3 className="max-w-[11ch] font-display text-4xl leading-none">
                        {item.title}
                      </h3>
                      <p className="mt-4 max-w-xs text-sm leading-6 text-white/80">
                        {item.description}
                      </p>
                    </div>
                    <button className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--red)] text-white shadow-[0_0_40px_rgba(177,31,34,0.4)] transition group-hover:scale-105">
                      <Play className="h-5 w-5 fill-current" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Reveal>

        <Reveal className="space-y-8">
          <SectionHeading
            eyebrow="Instagram"
            title="A floating reels wall tuned for vertical storytelling."
            body="Designed as an aesthetic grid of motion studies, with soft hover lift and enough structure to showcase real reels without making the page feel busy."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {instagramReels.map((reel, index) => (
              <motion.article
                key={reel.title}
                whileHover={reduceMotion ? undefined : { y: -10, rotate: index % 2 === 0 ? -1 : 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group overflow-hidden rounded-[2rem] border border-black/8 bg-white/80 p-4 shadow-[0_20px_80px_rgba(14,12,10,0.08)] backdrop-blur-xl"
              >
                <div className="relative aspect-[9/16] overflow-hidden rounded-[1.6rem] bg-[linear-gradient(180deg,#0f1012_0%,#511417_50%,#f4ebe0_100%)] p-4 text-white">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(255,255,255,0.18),transparent_35%)]" />
                  <div className="relative flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-[0.28em] text-white/68">
                      <span>@dsframeworksstudio</span>
                      <Camera className="h-4 w-4 text-[var(--red-bright)]" />
                    </div>
                    <div>
                      <p className="text-sm text-white/70">{reel.length}</p>
                      <h3 className="mt-3 font-display text-4xl leading-none">{reel.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-white/78">{reel.mood}</p>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Reveal>
      </section>

      <section
        id="universe"
        ref={universeRef}
        className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-24 md:px-8 xl:grid-cols-[0.92fr_1.08fr]"
      >
        <Reveal className="space-y-8">
          <SectionHeading
            eyebrow="3D interactive area"
            title="A floating studio room with depth, lighting response, and cinematic hardware cues."
            body="This scene uses Three.js, React Three Fiber, GSAP-guided motion language, and layered parallax to create a premium environment instead of a novelty 3D gimmick."
          />
          <motion.div
            style={{ y: universeCardY }}
            className="rounded-[2.2rem] border border-black/8 bg-white/76 p-6 shadow-[0_24px_90px_rgba(14,12,10,0.08)] backdrop-blur-xl"
          >
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[1.4rem] bg-black/[0.03] p-4">
                <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">Lighting</p>
                <p className="mt-3 text-sm leading-7 text-[var(--ink)]">
                  Red halo keys, neutral fill, and reflective floor response.
                </p>
              </div>
              <div className="rounded-[1.4rem] bg-black/[0.03] p-4">
                <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">Camera feel</p>
                <p className="mt-3 text-sm leading-7 text-[var(--ink)]">
                  Mouse-driven depth movement with restrained cinematic drift.
                </p>
              </div>
              <div className="rounded-[1.4rem] bg-black/[0.03] p-4">
                <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">Atmosphere</p>
                <p className="mt-3 text-sm leading-7 text-[var(--ink)]">
                  Soft fog, holographic screens, particles, and glossy black surfaces.
                </p>
              </div>
            </div>
          </motion.div>
        </Reveal>

        <Reveal>
          <div className="overflow-hidden rounded-[2.8rem] border border-black/8 bg-black p-3 shadow-[0_30px_120px_rgba(10,10,10,0.2)]">
            <div className="relative h-[560px] overflow-hidden rounded-[2.2rem]">
              <StudioRoomCanvas />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_30%),linear-gradient(180deg,rgba(0,0,0,0)_45%,rgba(0,0,0,0.45)_100%)]" />
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-24 md:px-8">
        <Reveal className="overflow-hidden rounded-[2.7rem] border border-black/8 bg-[linear-gradient(135deg,#0d0d10_0%,#210b0d_30%,#0d0d10_100%)] p-8 text-white shadow-[0_32px_140px_rgba(8,8,10,0.24)] md:p-10">
          <div className="grid gap-8 xl:grid-cols-[0.85fr_1.15fr] xl:items-end">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-4 py-2 text-[0.65rem] uppercase tracking-[0.32em] text-white/72">
                <Clapperboard className="h-4 w-4 text-[var(--red-bright)]" />
                Admin control panel
              </div>
              <h2 className="font-display text-5xl leading-none md:text-6xl">
                A separate command deck for managing releases, posters, embeds, and analytics.
              </h2>
              <p className="max-w-2xl text-base leading-8 text-white/72">
                The dashboard is styled like futuristic post-production software with floating
                panels, cinematic red highlights, and modules for homepage editing, media links,
                and release oversight.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-[1.8rem] border border-white/12 bg-white/8 p-5 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.28em] text-white/52">Upload films</p>
                <p className="mt-3 text-sm leading-7 text-white/74">
                  Project entries, poster art, trailers, and runtime metadata.
                </p>
              </div>
              <div className="rounded-[1.8rem] border border-white/12 bg-white/8 p-5 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.28em] text-white/52">Social links</p>
                <p className="mt-3 text-sm leading-7 text-white/74">
                  YouTube uploads, Instagram reels, ordering, and hero placements.
                </p>
              </div>
              <Link
                href="/admin"
                className="group rounded-[1.8rem] border border-[rgba(177,31,34,0.32)] bg-[linear-gradient(180deg,rgba(177,31,34,0.28),rgba(177,31,34,0.08))] p-5 transition hover:-translate-y-1 hover:border-[rgba(255,255,255,0.2)]"
              >
                <p className="text-xs uppercase tracking-[0.28em] text-white/52">Open dashboard</p>
                <div className="mt-3 inline-flex items-center gap-3 font-display text-3xl text-white">
                  Launch deck
                  <ArrowRight className="h-6 w-6 transition group-hover:translate-x-1" />
                </div>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-black/8 px-5 py-8 md:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 text-sm text-[var(--muted)] md:flex-row md:items-center md:justify-between">
          <p>DS Frameworks Studio crafts cinematic releases for film, social, and future-facing storytelling.</p>
          <div className="flex items-center gap-4">
            <a href="#showcase" className="transition hover:text-[var(--ink)]">
              Watch Films
            </a>
            <Link href="/admin" className="transition hover:text-[var(--ink)]">
              Admin Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
