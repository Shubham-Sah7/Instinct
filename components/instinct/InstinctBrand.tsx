import React from "react"
import Image from "next/image"

export function InstinctLogoMark({
  className = "h-6 w-auto",
  priority = false,
}: {
  className?: string
  priority?: boolean
}) {
  return (
    <Image
      src="/instinct-logo.png"
      alt="Instinct"
      width={135}
      height={355}
      priority={priority}
      className={`object-contain dark:invert ${className}`}
    />
  )
}

export function InstinctLockup({
  className = "",
  markClassName = "h-6 w-auto",
  textClassName = "text-[17px]",
  priority = false,
}: {
  className?: string
  markClassName?: string
  textClassName?: string
  priority?: boolean
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <InstinctLogoMark className={markClassName} priority={priority} />
      <span
        className={`font-semibold tracking-[-0.025em] text-foreground ${textClassName}`}
      >
        Instinct
      </span>
    </span>
  )
}

export function InstinctAvatar({
  size = "md",
}: {
  size?: "sm" | "md"
}) {
  const dims = size === "sm" ? "h-7 w-7" : "h-8 w-8"
  const imgDims = size === "sm" ? "h-4.5 w-auto" : "h-5 w-auto"

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-[6px] border border-border bg-muted ${dims}`}
    >
      <InstinctLogoMark className={imgDims} />
    </span>
  )
}
