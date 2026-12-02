"use client"

import React, { useState } from "react"
import { Reveal } from "./Motion"

const STEPS = [
  {
    number: "01",
    title: "Just ask",
    description:
      "Text, leave a quick voice note, or call. Describe what you need in plain language—no rigid commands or menus.",
    sampleLabel: "Voice note · 9:12 AM",
    sampleText:
      "“Grab a quiet dinner spot for four on Friday around 7:30 and let Alex know.”",
  },
  {
    number: "02",
    title: "Instinct gets to work",
    description:
      "It checks your calendar, remembers everyone's preferences, compares real options, and handles the back-and-forth.",
    sampleLabel: "Working in background",
    sampleText:
      "Checked Alex's availability · Held 7:30 PM patio table · Drafted note",
  },
  {
    number: "03",
    title: "Get things done",
    description:
      "Review one concise summary, tap once to confirm anything important, and move on with the rest of your day.",
    sampleLabel: "Completed",
    sampleText:
      "Reservation confirmed at Zuni Café · Calendar invite sent · Alex replied",
  },
]

export function HowItWorksSection() {
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 bg-instinct-band py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[540px]">
            <p className="text-[13px] font-medium text-[#D9531E]">
              How it works
            </p>
            <h2 className="mt-2.5 text-[28px] font-semibold tracking-[-0.025em] leading-[1.15] text-foreground sm:text-[36px]">
              Three steps from thought to done.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-10">
          {STEPS.map((step, idx) => {
            const isSelected = activeIdx === idx
            return (
              <Reveal key={step.number} delayMs={idx * 80}>
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="group flex h-full w-full flex-col justify-between rounded-[8px] p-4 -m-4 text-left transition-colors duration-200 hover:bg-card/60"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-mono text-[13px] font-medium transition-colors duration-200 ${
                          isSelected ? "text-[#D9531E]" : "text-muted-foreground"
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`h-[2px] transition-all duration-200 ${
                          isSelected
                            ? "w-6 bg-[#D9531E]"
                            : "w-0 bg-transparent group-hover:w-4 group-hover:bg-foreground/30"
                        }`}
                      />
                    </div>
                    <h3 className="mt-3 text-[20px] font-semibold tracking-[-0.015em] text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.55] text-muted-foreground">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6 transition-transform duration-200 group-hover:translate-x-0.5">
                    <div className="text-[11.5px] font-medium text-muted-foreground">
                      {step.sampleLabel}
                    </div>
                    <p className="mt-1 text-[13.5px] leading-[1.45] text-foreground">
                      {step.sampleText}
                    </p>
                  </div>
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
