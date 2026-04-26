import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { MissionSection } from "@/components/mission-section"
import { GallerySection } from "@/components/gallery-section"
import { TeamSection } from "@/components/team-section"
import { ThailandSection } from "@/components/thailand-section"
import { DonateSection } from "@/components/donate-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <MissionSection />
      <GallerySection />
      <TeamSection />
      <ThailandSection />
      <DonateSection />
      <Footer />
    </main>
  )
}
