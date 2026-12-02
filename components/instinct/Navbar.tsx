"use client"

import React, { useState, useEffect, useSyncExternalStore } from "react"
import { Menu, X, Moon, Sun, ChevronDown } from "lucide-react"
import { useTheme } from "next-themes"
import { InstinctLockup } from "./InstinctBrand"
import type { InstinctModalKind } from "./types"

interface NavbarProps {
  onOpenModal: (modal: InstinctModalKind) => void
}

const PRODUCT_DROPDOWN = [
  {
    label: "Task execution",
    desc: "How Instinct plans and runs everyday tasks",
    href: "#product",
  },
  {
    label: "Phone & computer sync",
    desc: "Switch seamlessly between calls, texts, and desktop",
    href: "#assistant",
  },
  {
    label: "Trust & approvals",
    desc: "Permissions, privacy, and spending checkpoints",
    href: "#about",
  },
]

const NAV_ITEMS = [
  { label: "How it works", href: "#how-it-works", delay: 80 },
  { label: "Capabilities", href: "#capabilities", delay: 120 },
  { label: "About", href: "#about", delay: 160 },
]

const emptySubscribe = () => () => {}

export function Navbar({ onOpenModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [productOpen, setProductOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      onMouseLeave={() => setProductOpen(false)}
      className={`sticky top-0 z-50 w-full transition-[background-color,border-color] duration-200 ease-out ${
        scrolled
          ? "border-b border-border bg-card"
          : "border-b border-transparent bg-background"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-8">
          <a
            href="#top"
            className="animate-enter-fade rounded-[6px] py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <InstinctLockup priority />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {/* Product with clean dropdown */}
            <div
              className="animate-enter-fade relative"
              style={{ animationDelay: "40ms" }}
              onMouseEnter={() => setProductOpen(true)}
            >
              <button
                type="button"
                onClick={() => setProductOpen((prev) => !prev)}
                aria-expanded={productOpen}
                className="inline-flex items-center gap-1 rounded-[6px] px-3 py-1.5 text-[14px] font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
              >
                <span>Product</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    productOpen ? "rotate-180 text-foreground" : ""
                  }`}
                />
              </button>

              {productOpen && (
                <div className="dropdown-panel surface-elevated absolute top-full left-0 mt-1.5 w-[280px] rounded-[8px] border border-border bg-card p-1.5">
                  {PRODUCT_DROPDOWN.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setProductOpen(false)}
                      className="block rounded-[6px] px-3 py-2 transition-colors duration-150 hover:bg-secondary"
                    >
                      <div className="text-[13.5px] font-medium text-foreground">
                        {item.label}
                      </div>
                      <div className="mt-0.5 text-[12px] text-muted-foreground">
                        {item.desc}
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                style={{ animationDelay: `${item.delay}ms` }}
                className="animate-enter-fade link-underline rounded-[6px] px-3 py-1.5 text-[14px] font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div
          className="animate-enter-fade flex items-center gap-2"
          style={{ animationDelay: "200ms" }}
        >
          {mounted && (
            <button
              type="button"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              aria-label="Toggle color mode"
              className="hidden h-8 w-8 items-center justify-center rounded-[6px] text-muted-foreground transition-colors duration-150 hover:bg-secondary hover:text-foreground sm:inline-flex"
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenModal({ type: "login" })}
            className="btn-interactive hidden h-9 items-center rounded-[6px] px-3 text-[14px] font-medium text-foreground/85 hover:bg-secondary sm:inline-flex"
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => onOpenModal({ type: "get-started", context: "nav" })}
            className="btn-interactive inline-flex h-9 items-center justify-center rounded-[6px] bg-primary px-4 text-[14px] font-medium text-primary-foreground hover:opacity-90"
          >
            Get started
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] text-foreground hover:bg-secondary md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="dropdown-panel border-t border-border bg-background px-5 py-4 md:hidden">
          <nav className="space-y-1">
            <a
              href="#product"
              onClick={() => setMobileOpen(false)}
              className="block rounded-[6px] px-3 py-2 text-[15px] font-medium text-foreground hover:bg-secondary"
            >
              Product
            </a>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-[6px] px-3 py-2 text-[15px] font-medium text-foreground hover:bg-secondary"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenModal({ type: "login" })
              }}
              className="btn-interactive h-10 rounded-[6px] border border-border text-[14px] font-medium hover:bg-secondary"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenModal({ type: "get-started", context: "mobile-nav" })
              }}
              className="btn-interactive h-10 rounded-[6px] bg-primary text-[14px] font-medium text-primary-foreground"
            >
              Get started
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
