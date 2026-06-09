import { motion } from 'framer-motion'
import { images } from '../data/content'
import { IconArrow } from './Icons'
import Reveal from './ui/Reveal'

export default function ExperienceSection() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4">
              <motion.div
                whileHover={{ y: -6 }}
                className="col-span-8 rounded-3xl overflow-hidden shadow-2xl shadow-gold-500/10 aspect-[4/5]"
              >
                <img src={images.about} alt="Hand signing legal document" className="w-full h-full object-cover image-zoom" />
              </motion.div>
              <div className="col-span-4 flex flex-col gap-4">
                <motion.div whileHover={{ y: -6 }} className="flex-1 rounded-2xl overflow-hidden shadow-lg">
                  <img src={images.team} alt="Legal team" className="w-full h-full object-cover image-zoom min-h-[140px]" />
                </motion.div>
                <motion.div whileHover={{ y: -6 }} className="flex-1 rounded-2xl overflow-hidden shadow-lg">
                  <img src={images.office} alt="Law office" className="w-full h-full object-cover image-zoom min-h-[140px]" />
                </motion.div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-gold-300 rounded-3xl -z-10" />
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-gold-50 rounded-full -z-10" />
          </Reveal>

          <Reveal className="lg:col-span-6" direction="left">
            <div className="gold-line w-16 mb-6" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-semibold">
              About Aurum Legal Solutions
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-ink mt-3 mb-6 leading-tight">
              Your Trusted
              <span className="block gradient-text-gold italic">Legal Partner</span>
            </h2>
            <p className="text-ink-muted text-lg leading-relaxed mb-5">
              Aurum Legal Solutions is a client-focused law firm in Australia, delivering
              practical, strategic and cost-effective legal advice across a wide range of
              practice areas.
            </p>
            <p className="text-ink-muted leading-relaxed mb-8">
              We are committed to providing high-quality legal services with integrity,
              professionalism and care. Our team takes the time to understand your
              circumstances and deliver tailored solutions to achieve the best possible
              outcomes.
            </p>
            <motion.a
              href="#inquiry"
              whileHover={{ x: 4 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 gradient-gold text-white font-semibold rounded-full shadow-lg shadow-gold-500/20"
            >
              Learn More About Us
              <IconArrow />
            </motion.a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
