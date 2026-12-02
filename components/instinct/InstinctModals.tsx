"use client"

import React, { useState } from "react"
import { X, Check, Phone, Mail } from "lucide-react"
import { InstinctLogoMark } from "./InstinctBrand"
import type { InstinctModalKind } from "./types"

interface InstinctModalsProps {
  modal: InstinctModalKind
  onClose: () => void
}

export function InstinctModals({ modal, onClose }: InstinctModalsProps) {
  const [contactInput, setContactInput] = useState("")
  const [messageInput, setMessageInput] = useState("")
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle")

  if (!modal) return null

  const handleClose = () => {
    setStatus("idle")
    setContactInput("")
    setMessageInput("")
    onClose()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (status === "submitting") return
    setStatus("submitting")
    setTimeout(() => setStatus("done"), 260)
  }

  return (
    <div
      className="animate-subtle-reveal fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      onClick={handleClose}
    >
      <div
        className="animate-enter-scale surface-elevated relative w-full max-w-[420px] rounded-[8px] border border-border bg-card p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close dialog"
          className="btn-interactive absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-[6px] text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>

        {(modal.type === "get-started" || modal.type === "login") && (
          <div>
            <div className="flex flex-col items-start">
              <InstinctLogoMark className="h-7 w-auto" />
              <h3 className="mt-4 text-[20px] font-semibold tracking-tight text-foreground">
                {modal.type === "login"
                  ? "Sign in to Instinct"
                  : "Get started with Instinct"}
              </h3>
              <p className="mt-1 text-[13.5px] leading-[1.5] text-muted-foreground">
                {modal.type === "login"
                  ? "Enter your phone number or email to continue."
                  : "Enter your phone number or email to connect your personal assistant."}
              </p>
            </div>

            {status === "done" ? (
              <div className="animate-subtle-reveal mt-5 rounded-[6px] border border-border bg-secondary/50 p-4">
                <div className="flex items-center gap-2 text-[14px] font-medium text-foreground">
                  <Check className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                  <span>Invite sent to {contactInput || "you"}</span>
                </div>
                <p className="mt-1 text-[12.5px] text-muted-foreground">
                  Reply &ldquo;Hi&rdquo; to start texting or calling Instinct.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">
                    Phone number or email
                  </label>
                  <div className="flex items-center gap-2 rounded-[6px] border border-input bg-background px-3 transition-colors duration-150 focus-within:border-[#D9531E]">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      required
                      value={contactInput}
                      onChange={(e) => setContactInput(e.target.value)}
                      placeholder="+1 (555) 234-5678 or you@domain.com"
                      className="h-10 w-full bg-transparent text-[13.5px] focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-interactive h-10 w-full rounded-[6px] bg-primary text-[14px] font-medium text-primary-foreground hover:opacity-90"
                >
                  {status === "submitting"
                    ? "Sending..."
                    : modal.type === "login"
                      ? "Send sign-in code"
                      : "Continue"}
                </button>
              </form>
            )}
          </div>
        )}

        {modal.type === "contact" && (
          <div>
            <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#D9531E]">
              <Mail className="h-3.5 w-3.5" /> Contact
            </div>
            <h3 className="mt-2 text-[20px] font-semibold tracking-tight">
              Get in touch
            </h3>
            <p className="mt-1 text-[13.5px] text-muted-foreground">
              Questions about Instinct or early access? Send us a note.
            </p>
            {status === "done" ? (
              <div className="animate-subtle-reveal mt-5 rounded-[6px] border border-border bg-secondary/50 p-4">
                <p className="text-[14px] font-medium text-foreground">
                  Message received
                </p>
                <p className="mt-1 text-[12.5px] text-muted-foreground">
                  We&apos;ll reply to {contactInput || "your email"} shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                <input
                  type="email"
                  required
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  placeholder="Your email"
                  className="h-10 w-full rounded-[6px] border border-input bg-background px-3 text-[13.5px] transition-colors duration-150 focus:border-[#D9531E] focus:outline-none"
                />
                <textarea
                  rows={3}
                  required
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="How can we help?"
                  className="w-full rounded-[6px] border border-input bg-background p-3 text-[13.5px] transition-colors duration-150 focus:border-[#D9531E] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-interactive h-10 w-full rounded-[6px] bg-[#D9531E] text-[14px] font-medium text-white hover:bg-[#BF4616]"
                >
                  {status === "submitting" ? "Sending..." : "Send message"}
                </button>
              </form>
            )}
          </div>
        )}

        {modal.type === "legal" && (
          <div>
            <h3 className="text-[19px] font-semibold tracking-tight capitalize">
              Instinct {modal.doc}
            </h3>
            <div className="mt-3 space-y-3 text-[13.5px] leading-[1.55] text-muted-foreground">
              {modal.doc === "privacy" ? (
                <>
                  <p>
                    Instinct stores only the preferences and task history needed
                    to assist you. Your personal conversations and connected
                    accounts are encrypted and never sold or used to train
                    public models.
                  </p>
                  <p>
                    You can inspect, export, or delete any saved memory or
                    disconnect linked integrations at any time.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Instinct acts solely at your direction. Financial
                    transactions, bookings, and external communications wait for
                    your configured approval rules before execution.
                  </p>
                  <p>
                    You retain full ownership of your data and may close your
                    account whenever you choose.
                  </p>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="btn-interactive mt-5 h-9 w-full rounded-[6px] bg-primary text-[13.5px] font-medium text-primary-foreground"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
