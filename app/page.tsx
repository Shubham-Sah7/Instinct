"use client"

import React, { useState } from "react"
import { Navbar } from "@/components/instinct/Navbar"
import { HeroSection } from "@/components/instinct/HeroSection"
import { ProductShowcase } from "@/components/instinct/ProductShowcase"
import { CapabilitiesSection } from "@/components/instinct/CapabilitiesSection"
import { HowItWorksSection } from "@/components/instinct/HowItWorksSection"
import { PersonalAssistantSection } from "@/components/instinct/PersonalAssistantSection"
import { TrustControlSection } from "@/components/instinct/TrustControlSection"
import { UseCasesSection } from "@/components/instinct/UseCasesSection"
import { TestimonialsSection } from "@/components/instinct/TestimonialsSection"
import { FAQSection } from "@/components/instinct/FAQSection"
import { FinalCTAAndFooter } from "@/components/instinct/FinalCTAAndFooter"
import { InstinctModals } from "@/components/instinct/InstinctModals"
import type { InstinctModalKind } from "@/components/instinct/types"

export default function Page() {
  const [modal, setModal] = useState<InstinctModalKind>(null)

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Navbar onOpenModal={setModal} />
      <main>
        <HeroSection onOpenModal={setModal} />
        <ProductShowcase />
        <CapabilitiesSection />
        <HowItWorksSection />
        <PersonalAssistantSection />
        <TrustControlSection />
        <UseCasesSection />
        <TestimonialsSection />
        <FAQSection />
      </main>
      <FinalCTAAndFooter onOpenModal={setModal} />
      <InstinctModals modal={modal} onClose={() => setModal(null)} />
    </div>
  )
}
