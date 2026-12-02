"use client"

import React, { useState } from "react"
import { Phone, Laptop, Check, Clock, Signal, Wifi, BatteryFull } from "lucide-react"
import { InstinctAvatar } from "./InstinctBrand"
import { Reveal } from "./Motion"

const PREFERENCES = [
  "Aisle seats on flights under 4h",
  "Protect focus mornings (before 11 AM)",
  "Quiet patio seating when booking dinner",
  "Always include handwritten gift notes",
]

export function PersonalAssistantSection() {
  const [selectedView, setSelectedView] = useState<"both" | "desktop" | "phone">("both")
  const [upgradeState, setUpgradeState] = useState<"idle" | "saving" | "done">("idle")

  const handleApproveUpgrade = () => {
    if (upgradeState === "done") {
      setUpgradeState("idle")
      return
    }
    setUpgradeState("saving")
    setTimeout(() => setUpgradeState("done"), 250)
  }

  return (
    <section
      id="assistant"
      className="scroll-mt-16 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[560px]">
              <h2 className="text-[28px] font-semibold tracking-[-0.025em] leading-[1.15] text-foreground sm:text-[36px]">
                An assistant that works like you do.
              </h2>
              <p className="mt-3 text-[16px] leading-[1.55] text-muted-foreground">
                Call while walking, text between meetings, or open the desktop
                view when you want full visibility across your calendar, saved
                preferences, and open approvals.
              </p>
            </div>

            <div className="inline-flex rounded-[6px] border border-border bg-card p-0.5 text-[13px]">
              {[
                { id: "both", label: "Phone + Computer" },
                { id: "desktop", label: "Computer" },
                { id: "phone", label: "Phone" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setSelectedView(opt.id as "both" | "desktop" | "phone")
                  }
                  className={`rounded-[4px] px-3 py-1 font-medium transition-colors duration-150 ${
                    selectedView === opt.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={90}>
          <div
            key={selectedView}
            className="animate-subtle-reveal mt-10 grid items-center gap-6 lg:grid-cols-12"
          >
            {selectedView !== "phone" && (
              <div
                className={`surface-elevated overflow-hidden rounded-[8px] border border-border bg-card transition-all duration-200 ${
                  selectedView === "desktop" ? "lg:col-span-12" : "lg:col-span-8"
                }`}
              >
                <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2.5">
                  <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="ml-2 inline-flex items-center gap-1.5 font-medium text-foreground/80">
                      <Laptop className="h-3.5 w-3.5" />
                      app.instinct.ai
                    </span>
                  </div>
                  <span className="text-[11.5px] text-emerald-700 dark:text-emerald-400">
                    Synced with iPhone
                  </span>
                </div>

                <div className="grid divide-y divide-border sm:grid-cols-12 sm:divide-x sm:divide-y-0">
                  <div className="bg-sidebar p-5 sm:col-span-5">
                    <div className="flex items-center gap-2.5">
                      <InstinctAvatar size="sm" />
                      <div>
                        <div className="text-[13.5px] font-semibold">
                          Saved preferences
                        </div>
                        <div className="text-[11.5px] text-muted-foreground">
                          Editable anytime
                        </div>
                      </div>
                    </div>
                    <ul className="mt-4 divide-y divide-border text-[12.5px] text-foreground/85">
                      {PREFERENCES.map((pref) => (
                        <li key={pref} className="py-2.5">
                          {pref}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="divide-y divide-border sm:col-span-7">
                    <div className="flex items-center justify-between px-5 py-3 text-[12px] text-muted-foreground">
                      <span>Today&apos;s activity</span>
                      <span
                        className={`font-medium transition-colors duration-200 ${
                          upgradeState === "done"
                            ? "text-emerald-700 dark:text-emerald-400"
                            : "text-[#D9531E]"
                        }`}
                      >
                        {upgradeState === "done" ? "All caught up" : "1 waiting"}
                      </span>
                    </div>

                    <div className="px-5 py-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-foreground">
                          {upgradeState === "done" ? (
                            <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                          ) : (
                            <Clock className="h-3.5 w-3.5 text-[#D9531E]" />
                          )}
                          Kyoto hotel room upgrade
                        </span>
                        <button
                          type="button"
                          onClick={handleApproveUpgrade}
                          className={`rounded-[4px] border px-2 py-0.5 text-[11.5px] font-medium transition-colors duration-150 ${
                            upgradeState === "done"
                              ? "border-emerald-700 bg-emerald-700 text-white"
                              : "border-[#D9531E] text-[#D9531E] hover:bg-[#D9531E] hover:text-white"
                          }`}
                        >
                          {upgradeState === "saving"
                            ? "Confirming..."
                            : upgradeState === "done"
                              ? "Confirmed"
                              : "Approve"}
                        </button>
                      </div>
                      <p className="mt-1 text-[12.5px] text-muted-foreground">
                        Quiet garden room available for +$45/night.
                      </p>
                    </div>

                    <div className="flex items-start gap-2.5 px-5 py-4 text-[13px]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                      <div>
                        <div className="font-medium text-foreground">
                          Moved Tuesday sync to 3:00 PM
                        </div>
                        <div className="text-[12px] text-muted-foreground">
                          Leo accepted calendar update
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 px-5 py-4 text-[13px]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                      <div>
                        <div className="font-medium text-foreground">
                          Booked Thursday 8:30 AM car service
                        </div>
                        <div className="text-[12px] text-muted-foreground">
                          Loaner vehicle confirmed
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {selectedView !== "desktop" && (
              <div
                className={`flex justify-center ${
                  selectedView === "phone"
                    ? "lg:col-span-12"
                    : "lg:col-span-4 lg:justify-end"
                }`}
              >
                <div className="phone-hardware relative w-full max-w-[292px] rounded-[42px] border border-[#45423D] bg-[#262421] p-[3px] transition-transform duration-200 hover:-translate-y-0.5">
                  <span className="absolute top-22 -left-[3px] h-8 w-[2px] rounded-l bg-[#4A4742]" />
                  <span className="absolute top-28 -right-[3px] h-11 w-[2px] rounded-r bg-[#4A4742]" />
                  <div className="rounded-[38px] bg-[#0D0D0C] p-[7px]">
                    <div className="flex h-[510px] flex-col justify-between overflow-hidden rounded-[31px] bg-[#FAF9F6] text-foreground dark:bg-[#171614]">
                      <div>
                        <div className="relative flex items-center justify-between px-4 pt-2.5 pb-1.5 text-[10.5px] font-semibold">
                          <span>9:42</span>
                          <div className="absolute top-2 left-1/2 flex h-[17px] w-[66px] -translate-x-1/2 items-center justify-end rounded-full bg-[#0D0D0C] px-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#1F344D]" />
                          </div>
                          <div className="flex items-center gap-1 text-foreground/85">
                            <Signal className="h-2.5 w-2.5" />
                            <Wifi className="h-2.5 w-2.5" />
                            <BatteryFull className="h-3 w-3" />
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-b border-border bg-card px-3.5 py-2">
                          <div className="flex items-center gap-2">
                            <InstinctAvatar size="sm" />
                            <div>
                              <div className="text-[12.5px] font-semibold leading-tight">
                                Voice &amp; SMS
                              </div>
                              <div className="text-[10.5px] text-muted-foreground">
                                22s call transcript
                              </div>
                            </div>
                          </div>
                          <Phone className="h-3.5 w-3.5 text-[#D9531E]" />
                        </div>

                        <div className="space-y-3 p-3.5">
                          <div className="rounded-[12px] rounded-br-[4px] bg-[#141413] px-3 py-2 text-[12px] leading-[1.4] text-white dark:bg-[#2C2A26]">
                            “Grab two tickets to the Friday museum exhibit after 5,
                            and reorder coffee beans before we run out.”
                          </div>

                          <div className="divide-y divide-border rounded-[6px] border border-border bg-card text-[11.5px]">
                            <div className="p-2.5">
                              <div className="font-medium text-foreground">
                                SFMOMA · 2 Evening Passes
                              </div>
                              <div className="mt-0.5 text-muted-foreground">
                                Fri 6:00 PM held · $56 total
                              </div>
                            </div>
                            <div className="p-2.5">
                              <div className="font-medium text-foreground">
                                Sightglass Coffee · 2 bags
                              </div>
                              <div className="mt-0.5 text-muted-foreground">
                                Reordered · Arriving tomorrow
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pb-2.5">
                        <div className="mx-auto h-[3px] w-20 rounded-full bg-foreground/20" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
