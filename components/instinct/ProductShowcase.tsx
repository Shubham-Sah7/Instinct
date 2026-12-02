"use client"

import React, { useState } from "react"
import { CheckCircle2, Clock, Check } from "lucide-react"
import { InstinctAvatar } from "./InstinctBrand"
import { Reveal } from "./Motion"

type WorkflowKey = "trip" | "gift" | "bill"

const WORKFLOWS: {
  id: WorkflowKey
  tabLabel: string
  channel: string
  prompt: string
  contextItems: string[]
  steps: {
    title: string
    detail: string
    status: "done" | "approval"
  }[]
  approvalSummary: string
  approvalMeta: string
}[] = [
  {
    id: "trip",
    tabLabel: "Kyoto trip",
    channel: "Voice note · 0:24",
    prompt:
      "Plan 4 days in Kyoto next month—a quiet stay in Higashiyama, bullet train seats on the Mt. Fuji side, and two counter ramen spots.",
    contextItems: [
      "Prefers quiet neighborhoods",
      "2 travelers · Window E-seat",
      "Travel card ending in 4019",
    ],
    steps: [
      {
        title: "Checked travel dates and Shinkansen seats",
        detail: "Matched Nozomi 215 (09:03 Tokyo → 11:18 Kyoto, Seats 7D/7E).",
        status: "done",
      },
      {
        title: "Held refundable stay in Higashiyama",
        detail: "Garden suite held at Ryokan Yoshida for 3 nights.",
        status: "done",
      },
      {
        title: "Prepared pacing and dining notes",
        detail: "Added morning walk route and two counter reservations.",
        status: "done",
      },
      {
        title: "Awaiting final approval",
        detail: "Ready to ticket rail and confirm stay once you approve.",
        status: "approval",
      },
    ],
    approvalSummary: "Approve Shinkansen + Ryokan hold ($1,180 refundable)",
    approvalMeta: "Calendar itinerary and offline receipts added automatically",
  },
  {
    id: "gift",
    tabLabel: "Dinner & gift",
    channel: "Text · 2:14 PM",
    prompt:
      "It's our anniversary Saturday. Find the charcoal linen shirt Sam liked in Medium, wrap it, and grab a 7:30 PM table near SoHo.",
    contextItems: [
      "Size Medium · Charcoal",
      "No shellfish allergy note",
      "Gift note style saved",
    ],
    steps: [
      {
        title: "Located saved item in stock",
        detail: "Buck Mason charcoal linen shirt (Size M) available locally.",
        status: "done",
      },
      {
        title: "Scheduled wrapping and courier",
        detail: "Same-day gift wrap with handwritten note ready for 1:00 PM.",
        status: "done",
      },
      {
        title: "Held dinner table for two",
        detail: "7:30 PM booth held at Balthazar with dietary note included.",
        status: "approval",
      },
    ],
    approvalSummary: "Confirm shirt ($138) and Saturday 7:30 PM table",
    approvalMeta: "Receipt saved to Personal Receipts",
  },
  {
    id: "bill",
    tabLabel: "Outage credit",
    channel: "Forwarded email",
    prompt:
      "Home internet dropped twice last week. Request a billing credit and cancel the streaming add-on we never use.",
    contextItems: [
      "Account #884-209",
      "Downtime logs attached",
      "Billing cycle ends Dec 10",
    ],
    steps: [
      {
        title: "Compiled outage timestamps",
        detail: "Logged 6h 40m total downtime across Nov 18 and Nov 21.",
        status: "done",
      },
      {
        title: "Submitted support claim",
        detail: "Secured $45 statement credit applied to December invoice.",
        status: "done",
      },
      {
        title: "Prepared bundle cancellation",
        detail: "Canceling add-on saves $24/month starting next cycle.",
        status: "approval",
      },
    ],
    approvalSummary: "Accept $45 credit and cancel add-on (-$24/mo)",
    approvalMeta: "Confirmation transcript archived",
  },
]

export function ProductShowcase() {
  const [activeId, setActiveId] = useState<WorkflowKey>("trip")
  const [executed, setExecuted] = useState<Record<string, boolean>>({})
  const [processingId, setProcessingId] = useState<string | null>(null)

  const active = WORKFLOWS.find((w) => w.id === activeId)!
  const isExecuted = Boolean(executed[active.id])
  const isProcessing = processingId === active.id

  const completedCount = active.steps.filter(
    (s) => s.status === "done" || isExecuted
  ).length
  const progressPct = Math.round((completedCount / active.steps.length) * 100)

  const handleExecute = () => {
    if (isExecuted) {
      setExecuted((prev) => ({ ...prev, [active.id]: false }))
      return
    }
    setProcessingId(active.id)
    setTimeout(() => {
      setProcessingId(null)
      setExecuted((prev) => ({ ...prev, [active.id]: true }))
    }, 280)
  }

  return (
    <section
      id="product"
      className="scroll-mt-16 bg-instinct-band py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[580px]">
              <h2 className="text-[28px] font-semibold tracking-[-0.025em] leading-[1.15] text-foreground sm:text-[36px]">
                Tell Instinct what you need. It&apos;ll take it from there.
              </h2>
              <p className="mt-3 text-[16px] leading-[1.55] text-muted-foreground">
                Instinct gathers your context, coordinates the details across
                services, and brings back one clear plan to confirm.
              </p>
            </div>

            <div className="flex border-b border-border">
              {WORKFLOWS.map((wf) => {
                const selected = wf.id === activeId
                return (
                  <button
                    key={wf.id}
                    type="button"
                    onClick={() => setActiveId(wf.id)}
                    className={`-mb-px border-b-2 px-4 py-2 text-[13.5px] font-medium transition-colors duration-200 ${
                      selected
                        ? "border-[#D9531E] text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {wf.tabLabel}
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={90}>
          <div className="surface-elevated mt-8 overflow-hidden rounded-[8px] border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border bg-muted/40 px-5 py-3">
              <div className="flex items-center gap-2.5">
                <InstinctAvatar size="sm" />
                <span className="text-[13.5px] font-medium text-foreground">
                  Task Execution · {active.tabLabel}
                </span>
              </div>
              <span className="text-[12px] text-muted-foreground">
                {active.channel}
              </span>
            </div>

            {/* Subtle 2px Progress Line */}
            <div className="h-[2px] w-full bg-border/60">
              <div
                className={`h-full transition-[width,background-color] duration-500 ease-out ${
                  isExecuted
                    ? "bg-emerald-700 dark:bg-emerald-500"
                    : "bg-[#D9531E]"
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div
              key={active.id}
              className="animate-subtle-reveal grid divide-y divide-border lg:grid-cols-12 lg:divide-x lg:divide-y-0"
            >
              {/* Left Request Pane */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="text-[12px] font-medium text-muted-foreground">
                    Incoming request
                  </div>
                  <p className="mt-2.5 text-[15.5px] leading-[1.55] font-medium text-foreground">
                    “{active.prompt}”
                  </p>

                  <div className="mt-8">
                    <div className="text-[12px] font-medium text-muted-foreground">
                      Personal context applied
                    </div>
                    <ul className="mt-3 space-y-2 text-[13.5px] text-foreground/85">
                      {active.contextItems.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-[#D9531E]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 text-[12.5px] text-muted-foreground">
                  Financial commitments wait for your explicit confirmation.
                </div>
              </div>

              {/* Right Execution Timeline */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div className="divide-y divide-border">
                  {active.steps.map((step, index) => {
                    const completed = step.status === "done" || isExecuted
                    return (
                      <div
                        key={step.title}
                        style={{ animationDelay: `${index * 55}ms` }}
                        className="animate-subtle-reveal flex items-start gap-3.5 px-6 py-4 transition-colors duration-200 sm:px-8"
                      >
                        <div className="mt-0.5 shrink-0 transition-transform duration-200">
                          {completed ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                          ) : (
                            <Clock className="h-4 w-4 text-[#D9531E]" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="text-[14px] font-medium text-foreground">
                              {index + 1}. {step.title}
                            </span>
                            <span
                              className={`shrink-0 text-[12px] font-medium transition-colors duration-200 ${
                                completed
                                  ? "text-emerald-700 dark:text-emerald-400"
                                  : "text-[#D9531E]"
                              }`}
                            >
                              {completed ? "Done" : "Needs approval"}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[13px] text-muted-foreground">
                            {step.detail}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="flex flex-col justify-between gap-4 border-t border-border bg-muted/35 px-6 py-4 sm:flex-row sm:items-center sm:px-8">
                  <div>
                    <div className="text-[13.5px] font-semibold text-foreground">
                      {isExecuted
                        ? "Approved — confirmation sent to your calendar"
                        : active.approvalSummary}
                    </div>
                    <div className="mt-0.5 text-[12px] text-muted-foreground">
                      {active.approvalMeta}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleExecute}
                    disabled={isProcessing}
                    className={`btn-interactive inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-[6px] px-4 text-[13px] font-medium ${
                      isExecuted
                        ? "bg-emerald-700 text-white"
                        : "bg-[#D9531E] text-white hover:bg-[#BF4616]"
                    }`}
                  >
                    {isExecuted && <Check className="h-3.5 w-3.5" />}
                    {isProcessing
                      ? "Confirming..."
                      : isExecuted
                        ? "Approved"
                        : "Approve & execute"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
