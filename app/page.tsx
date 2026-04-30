import Hero from "@/components/sections/Hero"
import Problem from "@/components/sections/Problem"
import HowItWorks from "@/components/sections/HowItWorks"
import ForWhom from "@/components/sections/ForWhom"
import Differentials from "@/components/sections/Differentials"
import ProductDemo from "@/components/sections/ProductDemo"
import Control from "@/components/sections/Control"
import SocialProof from "@/components/sections/SocialProof"
import Pricing from "@/components/sections/Pricing"
import FAQ from "@/components/sections/FAQ"
import FinalCTA from "@/components/sections/FinalCTA"

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <ForWhom />
      <Differentials />
      <ProductDemo />
      <Control />
      <SocialProof />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </>
  )
}