"use client"

import React, { useEffect, useState } from "react"
import {
  Phone,
  MessageSquare,
  Check,
  Wifi,
  BatteryFull,
  Signal,
  ArrowUp,
} from "lucide-react"
import { InstinctAvatar } from "./InstinctBrand"
import type { InstinctModalKind } from "./types"

interface HeroSectionProps {
  onOpenModal: (modal: InstinctModalKind) => void
}

type ScenarioId = "travel" | "gift" | "errands"

interface ScenarioData {
  id: ScenarioId
  label: string
  userMsg: string
  metaNote: string
  replyMsg: string
  actionCard: {
    title: string
    subtitle: string
    cta: string
    confirmedText: string
  }
  followUpUser: string
  followUpReply: string
}

const SCENARIOS: ScenarioData[] = [
  {
    id: "travel",
    label: "Flight & calendar",
    userMsg:
      "Need to be in Chicago Tuesday morning. Find a nonstop aisle seat and clear my morning.",
    metaNote: "Checked United seat preferences · Calendar 8:30–11:30 AM",
    replyMsg:
      "Found United 418 departing 7:15 AM (aisle 14C). I also proposed moving your 9:30 AM check-in with Leo to 3:00 PM.",
    actionCard: {
      title: "United UA 418 · SFO → ORD",
      subtitle: "Tue 7:15 AM · Seat 14C (Aisle) · $318",
      cta: "Approve & book",
      confirmedText: "Booked & added to calendar",
    },
    followUpUser: "Great. Text Maya my arrival time.",
    followUpReply:
      "Sent — let Maya know you land at 1:10 PM CT and will meet near Fulton Market.",
  },
  {
    id: "gift",
    label: "Dinner & gift",
    userMsg:
      "Mom's birthday is Thursday. Book somewhere quiet at 7 and send her favorite white peonies.",
    metaNote: "Saved note: quiet patio preference · Austin delivery address",
    replyMsg:
      "Held a corner patio table for 4 at Cotogna (Thu 7:00 PM) and prepared a local florist delivery with your card note.",
    actionCard: {
      title: "White Peony Bouquet + Cotogna Table",
      subtitle: "Thu delivery 11 AM · Dinner 7:00 PM · $142",
      cta: "Approve order",
      confirmedText: "Table & flowers confirmed",
    },
    followUpUser: "Add 'Love you always' to the card.",
    followUpReply: "Updated the handwritten card and scheduled morning delivery.",
  },
  {
    id: "errands",
    label: "Bills & errands",
    userMsg:
      "Cancel the gym membership I haven't used and move my dentist to Friday afternoon.",
    metaNote: "Located Equator Fitness billing · Dental office schedule",
    replyMsg:
      "Submitted cancellation #EQ-8841 (saves $89/mo) and confirmed with Dr. Park's desk—Friday at 2:30 PM is open.",
    actionCard: {
      title: "Dr. Park Dental · Cleaning",
      subtitle: "Fri 2:30 PM · Calendar updated",
      cta: "Confirm Friday 2:30",
      confirmedText: "Rescheduled & confirmed",
    },
    followUpUser: "Remind me 2 hours before.",
    followUpReply: "Set a 12:30 PM Friday reminder with directions included.",
  },
]

function TypingIndicator() {
  return (
    <div className="animate-subtle-reveal flex justify-start">
      <div className="inline-flex items-center gap-1 rounded-[14px] rounded-bl-[4px] border border-border bg-card px-3.5 py-2.5">
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-foreground/60" />
        <span className="typing-dot typing-dot-2 h-1.5 w-1.5 rounded-full bg-foreground/60" />
        <span className="typing-dot typing-dot-3 h-1.5 w-1.5 rounded-full bg-foreground/60" />
      </div>
    </div>
  )
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  const [scenarioId, setScenarioId] = useState<ScenarioId>("travel")
  const [mode, setMode] = useState<"text" | "call">("text")
  const [approvedIds, setApprovedIds] = useState<Record<string, boolean>>({})
  const [approvingId, setApprovingId] = useState<string | null>(null)
  const [stage, setStage] = useState<number>(6)
  const [parallaxY, setParallaxY] = useState(0)
  const [customInput, setCustomInput] = useState("")
  const [customTyping, setCustomTyping] = useState(false)
  const [customMessages, setCustomMessages] = useState<
    { role: "user" | "assistant"; text: string }[]
  >([])

  const active = SCENARIOS.find((s) => s.id === scenarioId)!
  const isApproved = Boolean(approvedIds[active.id])
  const isApproving = approvingId === active.id

  // Sequential conversation reveal with typing indicator
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (prefersReduced) {
      const id = requestAnimationFrame(() => setStage(6))
      return () => cancelAnimationFrame(id)
    }

    const timers: ReturnType<typeof setTimeout>[] = []
    timers.push(setTimeout(() => setStage(1), 0))
    timers.push(setTimeout(() => setStage(2), 260))
    timers.push(setTimeout(() => setStage(3), 760))
    timers.push(setTimeout(() => setStage(4), 1180))
    timers.push(setTimeout(() => setStage(5), 1440))
    timers.push(setTimeout(() => setStage(6), 1860))

    return () => timers.forEach(clearTimeout)
  }, [scenarioId])

  // Subtle GPU-composited parallax on phone mockup (clamped to -10px)
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (prefersReduced) return

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 480)
        setParallaxY(-(y / 480) * 10)
        ticking = false
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleApprove = () => {
    if (isApproved) {
      setApprovedIds((prev) => ({ ...prev, [active.id]: false }))
      return
    }
    setApprovingId(active.id)
    setTimeout(() => {
      setApprovingId(null)
      setApprovedIds((prev) => ({ ...prev, [active.id]: true }))
    }, 240)
  }

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = customInput.trim()
    if (!trimmed || customTyping) return
    setCustomMessages((prev) => [...prev.slice(-2), { role: "user", text: trimmed }])
    setCustomInput("")
    setCustomTyping(true)
    setTimeout(() => {
      setCustomTyping(false)
      setCustomMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `On it. Checking your calendar and preferences for "${trimmed}"—I'll confirm before taking action.`,
        },
      ])
    }, 560)
  }

  return (
    <section className="pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <p className="animate-enter-fade text-[13px] font-medium tracking-wide text-[#D9531E]">
              Personal AI · By text or call
            </p>

            <h1
              className="animate-enter-up mt-4 text-[42px] font-semibold tracking-[-0.03em] leading-[1.06] text-foreground sm:text-[52px] lg:text-[56px]"
              style={{ animationDelay: "70ms" }}
            >
              Your life, handled.
            </h1>

            <p
              className="animate-enter-up mt-5 max-w-[490px] text-[17px] leading-[1.55] text-muted-foreground sm:text-[18px]"
              style={{ animationDelay: "140ms" }}
            >
              Your personal AI assistant that understands what matters to you
              and gets things done. Just text or call.
            </p>

            <div
              className="animate-enter-up mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "210ms" }}
            >
              <button
                type="button"
                onClick={() =>
                  onOpenModal({ type: "get-started", context: "hero" })
                }
                className="btn-interactive inline-flex h-11 items-center justify-center rounded-[6px] bg-primary px-5 text-[14.5px] font-medium text-primary-foreground hover:opacity-90"
              >
                Get started
              </button>
              <a
                href="#how-it-works"
                className="btn-interactive inline-flex h-11 items-center justify-center rounded-[6px] border border-border bg-card px-5 text-[14.5px] font-medium text-foreground hover:bg-secondary"
              >
                See how it works
              </a>
            </div>

            <div
              className="animate-enter-fade mt-10"
              style={{ animationDelay: "280ms" }}
            >
              <div className="text-[12px] font-medium text-muted-foreground">
                Preview conversation
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {SCENARIOS.map((item) => {
                  const selected = item.id === scenarioId
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setScenarioId(item.id)
                        setCustomMessages([])
                        setCustomTyping(false)
                      }}
                      className={`btn-interactive rounded-[6px] border px-3 py-1.5 text-[13px] font-medium ${
                        selected
                          ? "border-[#D9531E] bg-card text-foreground"
                          : "border-border bg-transparent text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Slender Realistic iPhone Pro Mockup with subtle parallax */}
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div
              className="w-full max-w-[322px] transition-transform duration-150 ease-out"
              style={{ transform: `translateY(${parallaxY}px)` }}
            >
              {/* Outer Titanium Frame */}
              <div
                className="animate-enter-scale phone-hardware relative rounded-[48px] border border-[#45423D] bg-[#262421] p-[3px]"
                style={{ animationDelay: "120ms" }}
              >
                {/* Side Hardware Buttons */}
                <span className="absolute top-24 -left-[3px] h-6 w-[2px] rounded-l bg-[#4A4742]" />
                <span className="absolute top-34 -left-[3px] h-10 w-[2px] rounded-l bg-[#4A4742]" />
                <span className="absolute top-46 -left-[3px] h-10 w-[2px] rounded-l bg-[#4A4742]" />
                <span className="absolute top-38 -right-[3px] h-14 w-[2px] rounded-r bg-[#4A4742]" />

                {/* Inner OLED Display Bezel */}
                <div className="rounded-[44px] bg-[#0D0D0C] p-[8px]">
                  {/* Active Screen (~9:19.5 aspect ratio) */}
                  <div className="flex h-[646px] flex-col overflow-hidden rounded-[36px] bg-[#FAF9F6] text-foreground dark:bg-[#171614]">
                    {/* iOS Status Bar + Dynamic Island */}
                    <div className="relative flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[11px] font-semibold">
                      <span className="tracking-tight">9:41</span>
                      <div className="absolute top-2 left-1/2 flex h-[20px] w-[76px] -translate-x-1/2 items-center justify-end rounded-full bg-[#0D0D0C] px-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1F344D]" />
                      </div>
                      <div className="flex items-center gap-1 text-foreground/85">
                        <Signal className="h-3 w-3" />
                        <Wifi className="h-3 w-3" />
                        <BatteryFull className="h-3.5 w-3.5" />
                      </div>
                    </div>

                    {/* Thread Header */}
                    <div className="flex items-center justify-between border-b border-border bg-card px-3.5 py-2">
                      <div className="flex items-center gap-2">
                        <InstinctAvatar size="sm" />
                        <div>
                          <div className="text-[13px] font-semibold leading-tight">
                            Instinct
                          </div>
                          <div className="text-[10.5px] text-muted-foreground">
                            {mode === "call"
                              ? "Voice · 01:14"
                              : "Text & Voice"}
                          </div>
                        </div>
                      </div>

                      <div className="inline-flex rounded-[6px] border border-border bg-secondary p-0.5">
                        <button
                          type="button"
                          onClick={() => setMode("text")}
                          aria-label="Text mode"
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-[4px] transition-colors duration-150 ${
                            mode === "text"
                              ? "bg-card text-foreground"
                              : "text-muted-foreground"
                          }`}
                        >
                          <MessageSquare className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setMode("call")}
                          aria-label="Voice call mode"
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-[4px] transition-colors duration-150 ${
                            mode === "call"
                              ? "bg-[#D9531E] text-white"
                              : "text-muted-foreground"
                          }`}
                        >
                          <Phone className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    {mode === "call" && (
                      <div className="animate-subtle-reveal flex items-center justify-between border-b border-border bg-secondary px-3.5 py-1.5 text-[11px]">
                        <span className="font-medium text-foreground">
                          Voice transcript synced
                        </span>
                        <button
                          type="button"
                          onClick={() => setMode("text")}
                          className="rounded-[4px] bg-[#D9531E] px-2 py-0.5 text-[10.5px] font-medium text-white transition-opacity duration-150 hover:opacity-90"
                        >
                          End call
                        </button>
                      </div>
                    )}

                    {/* Sequential Chat Thread */}
                    <div className="flex-1 space-y-2.5 overflow-y-auto px-3.5 py-3 text-[12px]">
                      <div className="text-center text-[10px] text-muted-foreground">
                        Today 9:38 AM
                      </div>

                      {stage >= 1 && (
                        <div className="animate-subtle-reveal flex justify-end">
                          <div className="max-w-[82%] rounded-[13px] rounded-br-[4px] bg-[#141413] px-3 py-2 leading-[1.38] text-white dark:bg-[#2C2A26]">
                            {active.userMsg}
                          </div>
                        </div>
                      )}

                      {stage === 2 && (
                        <>
                          <div className="animate-subtle-reveal pl-0.5 text-[10.5px] text-muted-foreground">
                            {active.metaNote}
                          </div>
                          <TypingIndicator />
                        </>
                      )}

                      {stage >= 3 && (
                        <>
                          <div className="pl-0.5 text-[10.5px] text-muted-foreground">
                            {active.metaNote}
                          </div>
                          <div className="animate-subtle-reveal flex justify-start">
                            <div className="max-w-[86%] rounded-[13px] rounded-bl-[4px] border border-border bg-card px-3 py-2 leading-[1.38] text-foreground">
                              {active.replyMsg}
                            </div>
                          </div>

                          <div className="animate-subtle-reveal rounded-[8px] border border-border bg-card p-3">
                            <div className="flex items-center justify-between text-[10.5px] text-muted-foreground">
                              <span>Confirmation</span>
                              <span
                                className={`transition-colors duration-200 ${
                                  isApproved
                                    ? "font-medium text-emerald-700 dark:text-emerald-400"
                                    : "font-medium text-[#D9531E]"
                                }`}
                              >
                                {isApproved ? "Confirmed" : "Ready"}
                              </span>
                            </div>
                            <div className="mt-1 text-[12.5px] font-semibold text-foreground">
                              {active.actionCard.title}
                            </div>
                            <div className="mt-0.5 text-[11px] text-muted-foreground">
                              {active.actionCard.subtitle}
                            </div>
                            <button
                              type="button"
                              onClick={handleApprove}
                              disabled={isApproving}
                              className={`btn-interactive mt-2.5 flex h-7.5 w-full items-center justify-center gap-1 rounded-[6px] text-[11.5px] font-medium ${
                                isApproved
                                  ? "bg-emerald-700 text-white"
                                  : "bg-[#D9531E] text-white hover:bg-[#BF4616]"
                              }`}
                            >
                              {isApproved && <Check className="h-3 w-3" />}
                              {isApproving
                                ? "Confirming..."
                                : isApproved
                                  ? active.actionCard.confirmedText
                                  : active.actionCard.cta}
                            </button>
                          </div>
                        </>
                      )}

                      {stage >= 4 && (
                        <div className="animate-subtle-reveal flex justify-end">
                          <div className="max-w-[78%] rounded-[13px] rounded-br-[4px] bg-[#141413] px-3 py-1.5 leading-[1.38] text-white dark:bg-[#2C2A26]">
                            {active.followUpUser}
                          </div>
                        </div>
                      )}

                      {stage === 5 && <TypingIndicator />}

                      {stage >= 6 && (
                        <div className="animate-subtle-reveal flex justify-start">
                          <div className="max-w-[85%] rounded-[13px] rounded-bl-[4px] border border-border bg-card px-3 py-1.5 leading-[1.38] text-foreground">
                            {active.followUpReply}
                          </div>
                        </div>
                      )}

                      {customMessages.map((msg, idx) => (
                        <div
                          key={idx}
                          className={`animate-subtle-reveal flex ${
                            msg.role === "user" ? "justify-end" : "justify-start"
                          }`}
                        >
                          <div
                            className={`max-w-[84%] rounded-[13px] px-3 py-1.5 leading-[1.38] ${
                              msg.role === "user"
                                ? "rounded-br-[4px] bg-[#141413] text-white dark:bg-[#2C2A26]"
                                : "rounded-bl-[4px] border border-border bg-card text-foreground"
                            }`}
                          >
                            {msg.text}
                          </div>
                        </div>
                      ))}

                      {customTyping && <TypingIndicator />}
                    </div>

                    {/* Composer */}
                    <form
                      onSubmit={handleSendCustom}
                      className="border-t border-border bg-card px-3 pt-2 pb-3"
                    >
                      <div className="flex items-center gap-1.5 rounded-[7px] border border-border bg-background px-2.5 py-1 transition-colors duration-150 focus-within:border-[#D9531E]">
                        <input
                          type="text"
                          value={customInput}
                          onChange={(e) => setCustomInput(e.target.value)}
                          placeholder="Message Instinct..."
                          className="w-full bg-transparent text-[12px] text-foreground placeholder:text-muted-foreground focus:outline-none"
                        />
                        <button
                          type="submit"
                          aria-label="Send message"
                          className="btn-interactive flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-[5px] bg-[#D9531E] text-white hover:opacity-90"
                        >
                          <ArrowUp className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="mx-auto mt-2 h-[3px] w-24 rounded-full bg-foreground/20" />
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
