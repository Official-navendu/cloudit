import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageTransition from '../components/ui/PageTransition'
import HeroSection from '../components/sections/HeroSection'
import StatsStrip from '../components/sections/StatsStrip'
import AboutPreview from '../components/sections/AboutPreview'
import ServicesPreview from '../components/sections/ServicesPreview'
import TrainersSection from '../components/sections/TrainersSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import CTASection from '../components/sections/CTASection'

gsap.registerPlugin(ScrollTrigger)

function HomePage() {
  const heroRef = useRef(null)

  useEffect(() => {
    if (!heroRef.current) return
    const image = heroRef.current.querySelector('img')
    if (!image) return

    const tween = gsap.to(image, {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <PageTransition>
      <div ref={heroRef}>
        <HeroSection />
      </div>
      <StatsStrip />
      <AboutPreview />
      <ServicesPreview />
      <TrainersSection />
      <TestimonialsSection />
      <CTASection />
    </PageTransition>
  )
}

export default HomePage
