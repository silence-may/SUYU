"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import type { Dictionary } from "@/i18n/dictionaries";

export function Journeys({ dict }: { dict: Dictionary }) {
  const journeys = dict.journeys.items;
  const [active, setActive] = useState(journeys[0].id);
  const current = journeys.find((j) => j.id === active) ?? journeys[0];

  return (
    <section
      id="journeys"
      className="relative bg-jade-deep py-24 text-bone sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 80% 0%, rgba(184,137,74,0.18), transparent 45%), radial-gradient(ellipse at 10% 100%, rgba(31,74,60,0.5), transparent 40%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl">
            {dict.journeys.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
            {dict.journeys.subtitle}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5" delay={1}>
            <div
              role="tablist"
              aria-label={dict.journeys.tablistLabel}
              className="flex flex-col"
            >
              {journeys.map((journey) => {
                const isActive = journey.id === active;
                return (
                  <button
                    key={journey.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(journey.id)}
                    className={`group border-b border-bone/15 py-5 text-left transition-colors first:pt-0 ${
                      isActive ? "border-bronze-bright" : "hover:border-bone/35"
                    }`}
                  >
                    <span className="flex items-baseline justify-between gap-4">
                      <span
                        className={`font-display text-2xl sm:text-3xl ${
                          isActive ? "text-bone" : "text-bone/55"
                        }`}
                      >
                        {journey.name}
                      </span>
                      <span className="shrink-0 text-xs tracking-[0.16em] uppercase text-bronze-bright">
                        {journey.days}
                      </span>
                    </span>
                    <span
                      className={`mt-2 block text-sm ${
                        isActive ? "text-mist" : "text-bone/40"
                      }`}
                    >
                      {journey.focus}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={2}>
            <div
              role="tabpanel"
              className="flex min-h-[240px] flex-col justify-between border-l border-bone/15 pl-0 sm:pl-10 lg:min-h-[320px]"
            >
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-bronze-bright">
                  {dict.journeys.summary}
                </p>
                <p className="mt-4 font-display text-3xl leading-snug text-bone sm:text-4xl">
                  {current.name}
                </p>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-mist sm:text-lg">
                  {current.detail}
                </p>
              </div>
              <a
                href="#contact"
                className="mt-10 inline-flex w-fit items-center gap-3 text-sm font-medium tracking-wide text-bronze-bright transition-colors hover:text-bone"
              >
                {dict.journeys.discuss}
                <span aria-hidden>→</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
