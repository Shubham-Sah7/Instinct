"use client"

import React, { useState } from "react"
import { Plus } from "lucide-react"
import { Reveal } from "./Motion"

const FAQ_ITEMS = [
  {
    q: "What is Instinct?",
    a: "Instinct is a personal AI assistant built to take care of real-world tasks—not just answer questions. You interact by text, voice call, or desktop, and it remembers what matters to you while handling errands, travel, bookings, and digital chores.",
  },
  {
    q: "How does it work?",
    a: "Send a text, leave a quick voice note, or call Instinct anytime. It checks your preferences and connected schedule, handles the research and coordination behind the scenes, and sends you a concise summary for one-tap approval before anything important is finalized.",
  },
  {
    q: "What can it do?",
    a: "Instinct handles everyday logistics big and small: planning multi-day trips, booking restaurants and appointments, comparing and ordering items, rescheduling calendar conflicts, sending gifts with personal notes, canceling unused subscriptions, and tidying digital admin.",
  },
  {
    q: "How do I get started?",
    a: "Select Get started, verify your phone number or email, choose which apps and preferences you want to share, and set your approval rules. From there, you can text or call Instinct immediately.",
  },
  {
    q: "How are privacy and approvals handled?",
    a: "Payments, bookings, and external messages wait for your explicit confirmation by default. Your personal memory and conversation history are encrypted, inspectable anytime, and never used to train public models.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-[13px] font-medium text-[#D9531E]">FAQ</p>
            <h2 className="mt-2.5 text-[28px] font-semibold tracking-[-0.025em] leading-[1.15] text-foreground sm:text-[34px]">
              Frequently asked questions
            </h2>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-8">
            <div className="divide-y divide-border">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left transition-colors duration-150 hover:text-foreground/80"
                    >
                      <span className="text-[16.5px] font-medium text-foreground">
                        {item.q}
                      </span>
                      <Plus
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? "rotate-45 text-[#D9531E]"
                            : "rotate-0 text-muted-foreground"
                        }`}
                      />
                    </button>
                    <div className="accordion-panel" data-open={isOpen}>
                      <div className="accordion-inner">
                        <p className="pt-3 pr-8 text-[14.5px] leading-[1.6] text-muted-foreground">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
