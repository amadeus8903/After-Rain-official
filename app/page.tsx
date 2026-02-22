"use client"

import { useState } from "react"
import { SplashScreen } from "@/components/splash-screen"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { PhilosophySection } from "@/components/philosophy-section"
import { Footer } from "@/components/footer"

export default function Home() {
  const [splashDone, setSplashDone] = useState(false)

  return (
    <>
      <SplashScreen onComplete={() => setSplashDone(true)} />
      {splashDone && (
        <>
          <Header />
          <main>
            <HeroSection />
            <ServicesSection />
            <PhilosophySection />
          </main>
          <Footer />
        </>
      )}
    </>
  )
}
