import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { IconArrow } from './Icons'
import Reveal from './ui/Reveal'

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section id="about" ref={ref} className="py-24 sm:py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-legal-50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <Reveal className="relative order-2 lg:order-1">
            <motion.div style={{ y: imageY }} className="relative">
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-legal-950/10 relative">
                <img
                  src="/images/signing-document.png"
                  alt="Hand signing legal document"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-legal-950/60 via-transparent to-transparent" />
              </div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl border border-slate-100 max-w-[200px]"
              >
                <p className="font-serif text-lg text-legal-700">Client Focused</p>
                <p className="text-xs text-slate-500 mt-1 leading-snug">
                  Your goals are our priority.
                </p>
              </motion.div>

              <div className="absolute -top-4 -right-4 w-32 h-32 border-2 border-aurum-400/30 rounded-[2rem] -z-10" />
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-legal-100 rounded-full -z-10" />
            </motion.div>
          </Reveal>

          <Reveal className="order-1 lg:order-2" direction="left">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-legal-600 font-semibold mb-4">
              <span className="w-8 h-px bg-legal-600" />
              About Aurum Legal Solutions
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-slate-900 leading-tight mb-6">
              Your Trusted
              <span className="block gradient-text italic">Legal Partner</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-8">
              We are committed to providing high-quality legal services with integrity,
              professionalism and care. Our team takes the time to understand your
              circumstances and deliver tailored solutions to achieve the best possible
              outcomes.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {['Integrity', 'Professionalism', 'Care', 'Results'].map((value) => (
                <motion.div
                  key={value}
                  whileHover={{ scale: 1.03 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-100"
                >
                  <div className="w-2 h-2 rounded-full bg-aurum-500 shrink-0" />
                  <span className="text-sm font-medium text-slate-700">{value}</span>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#about"
              whileHover={{ x: 4 }}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-legal-600 text-white font-semibold rounded-xl hover:bg-legal-500 transition-colors shadow-lg shadow-legal-600/20"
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
