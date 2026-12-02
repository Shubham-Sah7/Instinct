"use client"

import React, { useState } from "react"
import { Reveal } from "./Motion"

const PERMISSIONS = [
  {
    id: "spend",
    title: "Ask before any purchase or payment",
    desc: "Instinct holds carts, flights, and bookings, then waits for your confirmation before paying.",
  },
  {
    id: "messages",
    title: "Preview external texts & emails first",
    desc: "Review drafts to friends, clients, or restaurants before anything leaves your name.",
  },
  {
    id: "calendar",
    title: "Auto-propose calendar adjustments",
    desc: "Check open windows and propose rescheduled slots without moving locked blocks.",
  },
  {
    id: "calls",
    title: "Place routine booking calls on my behalf",
    desc: "Wait on hold with clinics, airlines, or restaurants and return a clear summary.",
  },
]

export function TrustControlSection() {
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    spend: true,
    messages: true,
    calendar: true,
    calls: false,
  })

  const flip = (id: string) => {
    setToggles((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section
      id="about"
      className="scroll-mt-16 bg-instinct-band py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#D9531E]">
              Trust &amp; control
            </p>
            <h2 className="mt-2.5 text-[28px] font-semibold tracking-[-0.025em] leading-[1.15] text-foreground sm:text-[36px]">
              You&apos;re always in control.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.55] text-muted-foreground">
              Helpful never means reckless. Instinct operates within explicit
              permissions, approval gates, and private memory you own.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  title: "Private by design",
                  text: "Your messages, preferences, and calendar data are encrypted and never used to train public models.",
                },
                {
                  title: "Clear approvals",
                  text: "Choose which actions run automatically and which pause for your tap before spending or replying.",
                },
                {
                  title: "Inspectable memory",
                  text: "See every step Instinct took, review sources checked, or erase any memory in one click.",
                },
              ].map((item) => (
                <div key={item.title}>
                  <div className="text-[15px] font-semibold text-foreground">
                    {item.title}
                  </div>
                  <p className="mt-1 text-[14px] leading-[1.5] text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="surface-elevated overflow-hidden rounded-[8px] border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border bg-muted/40 px-6 py-4">
                <div>
                  <div className="text-[14.5px] font-semibold text-foreground">
                    Approval rules
                  </div>
                  <div className="text-[12.5px] text-muted-foreground">
                    Configure what Instinct confirms with you first
                  </div>
                </div>
                <span className="text-[12px] font-medium text-emerald-700 dark:text-emerald-400">
                  Active
                </span>
              </div>

              <div className="divide-y divide-border">
                {PERMISSIONS.map((perm) => {
                  const enabled = Boolean(toggles[perm.id])
                  return (
                    <div
                      key={perm.id}
                      className="flex items-center justify-between gap-6 px-6 py-4.5 transition-colors duration-150 hover:bg-secondary/25"
                    >
                      <div className="min-w-0">
                        <div className="text-[14px] font-medium text-foreground">
                          {perm.title}
                        </div>
                        <p className="mt-0.5 text-[13px] leading-[1.45] text-muted-foreground">
                          {perm.desc}
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={enabled}
                        onClick={() => flip(perm.id)}
                        className={`relative inline-flex h-5.5 w-10 shrink-0 items-center rounded-full transition-colors duration-200 ${
                          enabled ? "bg-[#D9531E]" : "bg-muted-foreground/30"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                            enabled ? "translate-x-5" : "translate-x-0.5"
                          }`}
                        />
                      </button>
                    </div>
                  )
                })}
              </div>

              <div className="flex items-center justify-between border-t border-border bg-muted/30 px-6 py-3 text-[12px] text-muted-foreground">
                <span>Connected: Calendar, Contacts, Travel Rewards</span>
                <span>Revoke anytime</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
