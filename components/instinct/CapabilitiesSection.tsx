"use client"

import React, { useState } from "react"
import {
  Plane,
  ShoppingBag,
  Calendar,
  Gift,
  Utensils,
  Monitor,
  Check,
} from "lucide-react"
import { Reveal } from "./Motion"

export function CapabilitiesSection() {
  const [selectedSlot, setSelectedSlot] = useState("Thu 7:15 PM")
  const [subState, setSubState] = useState<"active" | "canceling" | "canceled">(
    "active"
  )

  const handleCancelSub = () => {
    if (subState === "canceled") {
      setSubState("active")
      return
    }
    setSubState("canceling")
    setTimeout(() => setSubState("canceled"), 240)
  }

  return (
    <section
      id="capabilities"
      className="scroll-mt-16 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[560px]">
            <h2 className="text-[28px] font-semibold tracking-[-0.025em] leading-[1.15] text-foreground sm:text-[36px]">
              Little things. Big things. Handled.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.55] text-muted-foreground">
              From quick errands to multi-step plans, Instinct handles everyday
              logistics without forcing you to live in another dashboard.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {/* 1. Travel planning */}
            <div className="group flex flex-col justify-between rounded-[8px] p-4 -m-4 transition-colors duration-200 hover:bg-secondary/45">
              <div>
                <Plane
                  className="h-4.5 w-4.5 text-[#D9531E] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105"
                  strokeWidth={1.75}
                />
                <h3 className="mt-3.5 text-[18px] font-semibold tracking-[-0.015em] text-foreground">
                  Travel planning
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-muted-foreground">
                  Flights, hotels, seat preferences, and instant rebooking when
                  schedules shift.
                </p>
              </div>
              <div className="mt-5 text-[12.5px]">
                <div className="flex items-center justify-between font-medium text-foreground">
                  <span>SFO → JFK · Seat 11A</span>
                  <span className="text-emerald-700 dark:text-emerald-400">
                    Checked in
                  </span>
                </div>
                <div className="mt-0.5 text-muted-foreground">
                  Late 9:00 PM hotel arrival confirmed
                </div>
              </div>
            </div>

            {/* 2. Shopping */}
            <div className="group flex flex-col justify-between rounded-[8px] p-4 -m-4 transition-colors duration-200 hover:bg-secondary/45">
              <div>
                <ShoppingBag
                  className="h-4.5 w-4.5 text-[#D9531E] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105"
                  strokeWidth={1.75}
                />
                <h3 className="mt-3.5 text-[18px] font-semibold tracking-[-0.015em] text-foreground">
                  Shopping
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-muted-foreground">
                  Compare trusted retailers, track price drops, place orders,
                  and manage returns.
                </p>
              </div>
              <div className="mt-5 text-[12.5px]">
                <div className="flex items-center justify-between font-medium text-foreground">
                  <span>Fellow Stagg Kettle</span>
                  <span>$163 ($32 off)</span>
                </div>
                <div className="mt-0.5 text-muted-foreground">
                  Delivered Wednesday · Tracking synced
                </div>
              </div>
            </div>

            {/* 3. Booking */}
            <div className="group flex flex-col justify-between rounded-[8px] p-4 -m-4 transition-colors duration-200 hover:bg-secondary/45">
              <div>
                <Utensils
                  className="h-4.5 w-4.5 text-[#D9531E] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105"
                  strokeWidth={1.75}
                />
                <h3 className="mt-3.5 text-[18px] font-semibold tracking-[-0.015em] text-foreground">
                  Booking
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-muted-foreground">
                  Secure restaurant tables, medical appointments, and local
                  services—even by phone.
                </p>
              </div>
              <div className="mt-5 text-[12.5px]">
                <div className="flex flex-wrap gap-1.5">
                  {["Thu 7:15 PM", "Thu 8:00 PM", "Fri 6:45 PM"].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`btn-interactive rounded-[4px] border px-2 py-0.5 text-[11.5px] font-medium ${
                        selectedSlot === slot
                          ? "border-[#D9531E] bg-[#D9531E] text-white"
                          : "border-border bg-card text-foreground hover:bg-secondary"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
                <div className="mt-2 text-muted-foreground">
                  Nopa · Party of 4 held for {selectedSlot}
                </div>
              </div>
            </div>

            {/* 4. Scheduling */}
            <div className="group flex flex-col justify-between rounded-[8px] p-4 -m-4 transition-colors duration-200 hover:bg-secondary/45">
              <div>
                <Calendar
                  className="h-4.5 w-4.5 text-[#D9531E] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105"
                  strokeWidth={1.75}
                />
                <h3 className="mt-3.5 text-[18px] font-semibold tracking-[-0.015em] text-foreground">
                  Scheduling
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-muted-foreground">
                  Coordinate across calendars, resolve conflicts, and protect
                  morning focus time.
                </p>
              </div>
              <div className="mt-5 text-[12.5px]">
                <div className="text-muted-foreground line-through">
                  Dentist · Tue 10:00 AM
                </div>
                <div className="mt-0.5 font-medium text-foreground">
                  Moved to Fri 2:30 PM · Conflict cleared
                </div>
              </div>
            </div>

            {/* 5. Sending gifts */}
            <div className="group flex flex-col justify-between rounded-[8px] p-4 -m-4 transition-colors duration-200 hover:bg-secondary/45">
              <div>
                <Gift
                  className="h-4.5 w-4.5 text-[#D9531E] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105"
                  strokeWidth={1.75}
                />
                <h3 className="mt-3.5 text-[18px] font-semibold tracking-[-0.015em] text-foreground">
                  Sending gifts
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-muted-foreground">
                  Remember important dates, pick thoughtful gifts, and include
                  handwritten cards.
                </p>
              </div>
              <div className="mt-5 text-[12.5px]">
                <div className="font-medium text-foreground">
                  Olive tree + linen card
                </div>
                <div className="mt-0.5 text-muted-foreground">
                  Scheduled for Saturday morning delivery
                </div>
              </div>
            </div>

            {/* 6. Managing digital tasks */}
            <div className="group flex flex-col justify-between rounded-[8px] p-4 -m-4 transition-colors duration-200 hover:bg-secondary/45">
              <div>
                <Monitor
                  className="h-4.5 w-4.5 text-[#D9531E] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105"
                  strokeWidth={1.75}
                />
                <h3 className="mt-3.5 text-[18px] font-semibold tracking-[-0.015em] text-foreground">
                  Managing digital tasks
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-muted-foreground">
                  Cancel unused subscriptions, file billing credits, fill forms,
                  and tidy your inbox.
                </p>
              </div>
              <div className="mt-5 text-[12.5px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground">
                    Unused plan · $19.99/mo
                  </span>
                  <button
                    type="button"
                    onClick={handleCancelSub}
                    disabled={subState === "canceling"}
                    className={`btn-interactive inline-flex items-center gap-1 rounded-[4px] border px-2 py-0.5 text-[11.5px] font-medium ${
                      subState === "canceled"
                        ? "border-emerald-700 bg-emerald-700 text-white"
                        : "border-border bg-card text-foreground hover:bg-secondary"
                    }`}
                  >
                    {subState === "canceled" && <Check className="h-3 w-3" />}
                    {subState === "canceling"
                      ? "Canceling..."
                      : subState === "canceled"
                        ? "Canceled"
                        : "Cancel plan"}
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
