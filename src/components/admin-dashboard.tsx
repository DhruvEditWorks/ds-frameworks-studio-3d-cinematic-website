"use client";

import { Reveal } from "@/components/reveal";
import { dashboardMetrics, dashboardQueues } from "@/data/studio-content";
import { BarChart3, ImagePlus, Link2, PenSquare, PlaySquare, UploadCloud } from "lucide-react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const adminModules = [
  {
    icon: UploadCloud,
    title: "Upload film projects",
    description: "Create new releases with title, synopsis, runtime, category, and launch status.",
  },
  {
    icon: ImagePlus,
    title: "Poster management",
    description: "Attach key art, alternate posters, and campaign stills with ordered visibility.",
  },
  {
    icon: PlaySquare,
    title: "YouTube links",
    description: "Add videos, trailer URLs, thumbnail priorities, and feature them on the homepage.",
  },
  {
    icon: Link2,
    title: "Instagram reels",
    description: "Sort vertical clips, maintain aesthetic grids, and control hero reel callouts.",
  },
  {
    icon: PenSquare,
    title: "Homepage editor",
    description: "Update the hero line, copy modules, featured posters, and release banners.",
  },
  {
    icon: BarChart3,
    title: "Analytics overview",
    description: "Monitor watch time, CTR, release cadence, and upcoming delivery deadlines.",
  },
];

export function AdminDashboard() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="min-h-screen overflow-x-clip bg-[#070709] text-white">
      <div className="pointer-events-none fixed inset-0 grain-overlay opacity-35" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(177,31,34,0.22),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.08),transparent_18%)]" />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 md:px-8">
        <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/6 px-4 py-2 backdrop-blur-xl">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs uppercase tracking-[0.3em] text-black">
            DS
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-white/45">Admin Deck</p>
            <p className="text-sm text-white/78">Production control interface</p>
          </div>
        </div>
        <Link
          href="/"
          className="rounded-full border border-white/12 bg-white/8 px-5 py-3 text-sm uppercase tracking-[0.25em] text-white/74 backdrop-blur-xl transition hover:bg-white/14"
        >
          Back to studio
        </Link>
      </header>

      <section className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-5 pb-12 pt-8 md:px-8 xl:grid-cols-[0.88fr_1.12fr]">
        <Reveal className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(177,31,34,0.22)] bg-[rgba(177,31,34,0.09)] px-4 py-2 text-[0.65rem] uppercase tracking-[0.32em] text-white/72">
            Holographic UI
          </div>
          <h1 className="font-display text-5xl leading-none text-white md:text-7xl">
            Manage the cinematic universe from one floating control room.
          </h1>
          <p className="max-w-xl text-base leading-8 text-white/66">
            A separate dashboard experience for uploading projects, linking social platforms,
            shaping homepage content, and tracking performance across every release surface.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {dashboardQueues.map((queue) => (
              <div
                key={queue.title}
                className="rounded-[1.8rem] border border-white/10 bg-white/6 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.18)] backdrop-blur-xl"
              >
                <p className="text-xs uppercase tracking-[0.28em] text-white/42">{queue.title}</p>
                <div className="mt-4 space-y-3 text-sm text-white/76">
                  {queue.items.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/8 bg-black/20 px-4 py-3"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="rounded-[2.6rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-5 shadow-[0_32px_120px_rgba(0,0,0,0.24)] backdrop-blur-2xl md:p-6">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {dashboardMetrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  whileHover={reduceMotion ? undefined : { y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-[1.6rem] border border-white/8 bg-black/24 p-5"
                >
                  <p className="text-xs uppercase tracking-[0.26em] text-white/42">{metric.label}</p>
                  <p className="mt-4 font-display text-5xl text-white">{metric.value}</p>
                  <p
                    className="mt-3 text-sm"
                    style={{ color: index % 2 === 0 ? "#ff8b8d" : "rgba(255,255,255,0.64)" }}
                  >
                    {metric.delta}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
              <div className="rounded-[2rem] border border-white/8 bg-black/22 p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-white/42">Release intake</p>
                <div className="mt-5 grid gap-4">
                  {["Project title", "Category", "Poster upload", "YouTube trailer URL"].map((field) => (
                    <label key={field} className="grid gap-2 text-sm text-white/72">
                      {field}
                      <input
                        className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none transition focus:border-[rgba(177,31,34,0.45)] focus:bg-white/10"
                        placeholder={`Add ${field.toLowerCase()}`}
                      />
                    </label>
                  ))}
                  <label className="grid gap-2 text-sm text-white/72">
                    Synopsis
                    <textarea
                      className="min-h-32 rounded-[1.5rem] border border-white/10 bg-white/6 px-4 py-3 text-white outline-none transition focus:border-[rgba(177,31,34,0.45)] focus:bg-white/10"
                      placeholder="Write the emotional and narrative logline."
                    />
                  </label>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="rounded-[2rem] border border-white/8 bg-[rgba(177,31,34,0.08)] p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/42">Homepage modules</p>
                  <div className="mt-5 space-y-3">
                    {["Hero title / subtitle", "Featured film ordering", "YouTube spotlight slot", "Instagram wall sequence"].map((module) => (
                      <div
                        key={module}
                        className="flex items-center justify-between rounded-2xl border border-white/8 bg-black/24 px-4 py-4 text-sm text-white/76"
                      >
                        <span>{module}</span>
                        <span className="rounded-full border border-[rgba(177,31,34,0.32)] bg-[rgba(177,31,34,0.16)] px-3 py-1 text-[0.65rem] uppercase tracking-[0.24em] text-[#ff8b8d]">
                          editable
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[2rem] border border-white/8 bg-black/22 p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/42">Analytics stream</p>
                  <div className="mt-5 space-y-3 text-sm text-white/74">
                    <div className="rounded-2xl border border-white/8 bg-white/4 px-4 py-4">
                      Glass Horizon teaser drove the strongest click-through from homepage hero placement.
                    </div>
                    <div className="rounded-2xl border border-white/8 bg-white/4 px-4 py-4">
                      Reel wall traffic peaks after documentary drops; preserve that layout bias.
                    </div>
                    <div className="rounded-2xl border border-white/8 bg-white/4 px-4 py-4">
                      Upcoming project landing assets are missing poster variants and social crops.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 md:px-8">
        <Reveal className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {adminModules.map((module) => {
            const Icon = module.icon;

            return (
              <motion.article
                key={module.title}
                whileHover={reduceMotion ? undefined : { y: -8 }}
                transition={{ duration: 0.3 }}
                className="rounded-[2rem] border border-white/10 bg-white/6 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.18)] backdrop-blur-xl"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(177,31,34,0.18)] text-[#ff8b8d]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-3xl leading-none text-white">{module.title}</h2>
                <p className="mt-3 text-sm leading-7 text-white/68">{module.description}</p>
              </motion.article>
            );
          })}
        </Reveal>
      </section>
    </main>
  );
}
