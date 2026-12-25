import { Suspense } from 'react'
import PageTransition from '../components/PageTransition'
import Hero from '../sections/home/Hero'
import ServicesSnapshot from '../sections/home/ServicesSnapshot'
import HowItWorks from '../sections/home/HowItWorks'
import WhyChooseAutofy from '../sections/home/WhyChooseAutofy'
import CompanyHighlights from '../sections/home/CompanyHighlights'
import Testimonials from '../sections/home/Testimonials'
import FAQ from '../sections/home/FAQ'
import ContactCTA from '../sections/home/ContactCTA'

export default function Home() {
  return (
    <PageTransition className="relative bg-transparent">
      <Hero />
      {/* Each boundary lets React hydrate its section as a separate small task. */}
      <Suspense><ServicesSnapshot /></Suspense>
      <Suspense><CompanyHighlights /></Suspense>
      <Suspense><HowItWorks /></Suspense>
      <Suspense><WhyChooseAutofy /></Suspense>
      <Suspense><Testimonials /></Suspense>
      <Suspense><FAQ /></Suspense>
      <Suspense><ContactCTA /></Suspense>
    </PageTransition>
  )
}
