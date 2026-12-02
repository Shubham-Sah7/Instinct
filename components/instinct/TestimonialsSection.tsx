import React from "react"
import { Reveal } from "./Motion"

const FEEDBACK_ITEMS = [
  {
    quote:
      "Instead of spending Sunday evening rescheduling appointments, comparing flights, and chasing refunds, I send three quick texts and review one calm summary.",
    context: "Weekly life admin & calendar coordination",
    label: "Illustrative scenario · Time reclaimed",
  },
  {
    quote:
      "Texting from the cab on the way to the airport to move dinner, alert the hotel, and message friends feels like having someone genuinely in your corner.",
    context: "On-the-move voice & SMS assistance",
    label: "Illustrative scenario · Travel & dining",
  },
  {
    quote:
      "Knowing Instinct pauses before spending a dollar or texting someone on my behalf makes it practical. It handles the legwork while I keep the final say.",
    context: "Approval-first personal delegation",
    label: "Illustrative scenario · Control",
  },
]

export function TestimonialsSection() {
  return (
    <section className="bg-instinct-band py-20 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[620px]">
            <h2 className="text-[28px] font-semibold tracking-[-0.025em] leading-[1.15] text-foreground sm:text-[36px]">
              Designed for how real days unfold.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.55] text-muted-foreground">
              Illustrative member perspectives showing where Instinct saves time
              each week (preview examples, not attributed customer testimonials).
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {FEEDBACK_ITEMS.map((item, idx) => (
            <Reveal key={item.context} delayMs={idx * 80}>
              <article className="flex h-full flex-col justify-between pt-2">
                <blockquote className="font-serif text-[18px] leading-[1.5] italic text-foreground">
                  “{item.quote}”
                </blockquote>

                <div className="mt-6">
                  <div className="text-[13.5px] font-semibold text-foreground">
                    {item.context}
                  </div>
                  <div className="mt-0.5 text-[12px] text-muted-foreground">
                    {item.label}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
