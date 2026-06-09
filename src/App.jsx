import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/ui/Marquee'
import ImageGallery from './components/ImageGallery'
import ExperienceSection from './components/ExperienceSection'
import WhyChooseUs from './components/WhyChooseUs'
import ExpertiseGrid from './components/ExpertiseGrid'
import PracticeAreas from './components/PracticeAreas'
import Services from './components/Services'
import CTA from './components/CTA'
import MeetingBar from './components/MeetingBar'
import InquiryForm from './components/InquiryForm'
import Footer from './components/Footer'
import FloatingCTA from './components/FloatingCTA'
import { marqueeItems } from './data/content'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee items={marqueeItems} />
        <ImageGallery />
        <ExperienceSection />
        <WhyChooseUs />
        <ExpertiseGrid />
        <PracticeAreas />
        <Services />
        <CTA />
        <MeetingBar />
        <InquiryForm />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}
