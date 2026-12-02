"use client"

import React from "react"
import { InstinctLockup, InstinctLogoMark } from "./InstinctBrand"
import { Reveal } from "./Motion"
import type { InstinctModalKind } from "./types"

interface FinalCTAAndFooterProps {
  onOpenModal: (modal: InstinctModalKind) => void
}

export function FinalCTAAndFooter({ onOpenModal }: FinalCTAAndFooterProps) {
  return (
    <>
      <section className="bg-instinct-band py-24 sm:py-28">
        <Reveal>
          <div className="mx-auto max-w-[1160px] px-5 text-center sm:px-8">
            <div className="mx-auto mb-5 flex justify-center">
              <InstinctLogoMark className="h-10 w-auto transition-transform duration-200 hover:scale-105" />
            </div>

            <h2 className="text-[32px] font-semibold tracking-[-0.03em] leading-[1.1] text-foreground sm:text-[44px]">
              Make room for what matters.
            </h2>
            <p className="mx-auto mt-3.5 max-w-[480px] text-[16.5px] leading-[1.55] text-muted-foreground">
              Hand off the scheduling, planning, and everyday errands—by text,
              voice call, or desktop.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenModal({ type: "get-started", context: "final-cta" })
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
          </div>
        </Reveal>
      </section>

      <footer className="bg-background py-14">
        <div className="mx-auto flex max-w-[1160px] flex-col justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-col gap-1.5">
            <a href="#top" className="w-fit">
              <InstinctLockup />
            </a>
            <p className="text-[13px] text-muted-foreground">
              Your personal AI assistant. Just text or call.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[13.5px] font-medium text-muted-foreground"
          >
            <a
              href="#product"
              className="link-underline transition-colors duration-150 hover:text-foreground"
            >
              Product
            </a>
            <a
              href="#about"
              className="link-underline transition-colors duration-150 hover:text-foreground"
            >
              About
            </a>
            <button
              type="button"
              onClick={() => onOpenModal({ type: "contact" })}
              className="link-underline transition-colors duration-150 hover:text-foreground"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => onOpenModal({ type: "legal", doc: "privacy" })}
              className="link-underline transition-colors duration-150 hover:text-foreground"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenModal({ type: "legal", doc: "terms" })}
              className="link-underline transition-colors duration-150 hover:text-foreground"
            >
              Terms
            </button>
          </nav>
        </div>

        <div className="mx-auto mt-10 flex max-w-[1160px] items-center justify-between px-5 text-[12px] text-muted-foreground sm:px-8">
          <span>© 2026 Instinct</span>
          <span>Text · Voice · Desktop</span>
        </div>
      </footer>
    </>
  )
}
