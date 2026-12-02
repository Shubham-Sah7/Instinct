"use client"

import React, { useState } from "react"
import { Check } from "lucide-react"
import { Reveal } from "./Motion"

const USE_CASES = [
  {
    id: "mornings",
    label: "Busy mornings",
    prompt:
      "“Running 20 minutes behind—push my 9 AM coffee back, call the vet to confirm 4 PM pickup, and reorder coffee beans.”",
    outcomes: [
      "Notified your 9 AM meeting with a 9:20 AM arrival update",
      "Confirmed 4:00 PM pickup slot with the veterinary clinic",
      "Placed coffee reorder for tomorrow morning delivery",
    ],
  },
  {
    id: "travel",
    label: "Travel days",
    prompt:
      "“My connecting flight got delayed two hours—find a backup route, tell the hotel I'll arrive after midnight, and cancel the early car.”",
    outcomes: [
      "Held a 6:10 PM nonstop alternative while you walked the terminal",
      "Confirmed late check-in directly with the hotel front desk",
      "Shifted airport pickup window to match the updated arrival",
    ],
  },
  {
    id: "occasions",
    label: "Special occasions",
    prompt:
      "“Parents' 35th anniversary is next Sunday. Find a quiet dinner spot for six, order flowers, and coordinate arrival times.”",
    outcomes: [
      "Shortlisted three quiet restaurants with private seating",
      "Prepared custom floral arrangement with your card message",
      "Shared a unified weekend plan across family calendars",
    ],
  },
  {
    id: "home",
    label: "Home & family",
    prompt:
      "“Schedule an AC tune-up before summer, find a weekend swim class nearby, and remind us when registration opens.”",
    outcomes: [
      "Booked Tuesday morning technician window with gate note",
      "Compared three local swim programs by Saturday availability",
      "Set morning and 48-hour registration reminders with link",
    ],
  },
  {
    id: "admin",
    label: "Life admin",
    prompt:
      "“Dispute the duplicate hotel charge from last month, set a passport renewal reminder, and summarize these 4 insurance PDFs.”",
    outcomes: [
      "Drafted itemized billing dispute with folio receipts attached",
      "Scheduled passport renewal checklist 7 months ahead",
      "Delivered a side-by-side summary of deductibles and coverage",
    ],
  },
  {
    id: "focus",
    label: "Deep focus",
    prompt:
      "“Protect 9 AM to 12 PM all week, handle vendor scheduling by email, and send me one afternoon recap.”",
    outcomes: [
      "Declined non-urgent requests during morning focus blocks",
      "Finalized three vendor check-ins into afternoon windows",
      "Sent one 4:30 PM digest of completed work and open approvals",
    ],
  },
]

export function UseCasesSection() {
  const [activeId, setActiveId] = useState("mornings")
  const active = USE_CASES.find((u) => u.id === activeId)!

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[560px]">
            <p className="text-[13px] font-medium text-[#D9531E]">Use cases</p>
            <h2 className="mt-2.5 text-[28px] font-semibold tracking-[-0.025em] leading-[1.15] text-foreground sm:text-[36px]">
              Built for the moments life gets busy.
            </h2>
          </div>

          <div className="mt-8 flex overflow-x-auto border-b border-border">
            {USE_CASES.map((item) => {
              const selected = item.id === activeId
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`-mb-px shrink-0 border-b-2 px-4 py-2.5 text-[14px] font-medium transition-colors duration-200 ${
                    selected
                      ? "border-[#D9531E] text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div
            key={active.id}
            className="animate-subtle-reveal mt-10 grid items-start gap-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <div className="text-[12px] font-medium text-muted-foreground">
                {active.label} · Text or voice
              </div>
              <blockquote className="mt-3 font-serif text-[21px] leading-[1.42] italic text-foreground sm:text-[23px]">
                {active.prompt}
              </blockquote>
            </div>

            <div className="lg:col-span-7">
              <div className="text-[12px] font-medium text-muted-foreground">
                Handled automatically
              </div>
              <ul className="mt-4 space-y-3.5">
                {active.outcomes.map((outcome, idx) => (
                  <li
                    key={outcome}
                    style={{ animationDelay: `${idx * 55}ms` }}
                    className="animate-subtle-reveal flex items-start gap-3 text-[14.5px] text-foreground"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D9531E]" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
