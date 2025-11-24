import { Hero } from "@/components/hero"
import { WhatWeDo } from "@/components/what-we-do"
import { HowItWorks } from "@/components/how-it-works"
import { CaseStudy } from "@/components/case-study"
import { Vision } from "@/components/vision"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <WhatWeDo />
      <HowItWorks />
      <CaseStudy />
      <Vision />
      <Contact />
      <Footer />
    </main>
  )
}
