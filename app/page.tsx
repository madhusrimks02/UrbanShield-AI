import { Navbar } from '@/components/landing/navbar'
import { Hero } from '@/components/landing/hero'
import { ProblemSolution } from '@/components/landing/problem-solution'
import { Pipeline } from '@/components/landing/pipeline'
import { Capabilities } from '@/components/landing/capabilities'
import { Technology } from '@/components/landing/technology'
import { CallToAction, Footer } from '@/components/landing/cta-footer'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <Pipeline />
        <Capabilities />
        <Technology />
        <CallToAction />
      </main>
      <Footer />
    </>
  )
}
