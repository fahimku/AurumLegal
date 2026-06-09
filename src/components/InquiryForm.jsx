import { useState } from 'react'
import { motion } from 'framer-motion'
import { contact, images } from '../data/content'
import { IconPhone, IconMail, IconLocation } from './Icons'
import Reveal from './ui/Reveal'

export default function InquiryForm() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="inquiry" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <Reveal className="lg:col-span-5 relative rounded-3xl overflow-hidden min-h-[400px] hidden lg:block">
            <img src={images.office} alt="Law office" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent" />
            <div className="absolute top-0 left-0 right-0 h-1 gradient-gold" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <span className="text-xs uppercase tracking-[0.2em] text-gold-300 font-semibold">Make An Inquiry</span>
              <h2 className="font-serif text-3xl text-white mt-2">We Would Love to Work With You</h2>
              <p className="text-white/70 mt-3 text-sm">Book a consultation with our experienced team today.</p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="lg:hidden mb-8">
              <div className="gold-line w-16 mb-4" />
              <h2 className="font-serif text-3xl text-ink">We Would Love to Work With You</h2>
            </div>

            <div className="bg-cream rounded-3xl p-8 sm:p-10 border border-gold-100 shadow-xl shadow-gold-500/5">
              {submitted ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full gradient-gold text-white flex items-center justify-center text-2xl">✓</div>
                  <h3 className="font-serif text-2xl text-ink mb-2">Thank You!</h3>
                  <p className="text-ink-muted mb-6">Your inquiry has been received. Our team will be in touch shortly.</p>
                  <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }) }} className="text-gold-600 font-semibold hover:underline">
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-ink mb-2">Full Name <span className="text-gold-600">*</span></label>
                    <input id="name" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-gold-100 bg-white focus:border-gold-400 focus:ring-2 focus:ring-gold-100 outline-none transition-all" placeholder="Your full name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-ink mb-2">Email Address <span className="text-gold-600">*</span></label>
                    <input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-gold-100 bg-white focus:border-gold-400 focus:ring-2 focus:ring-gold-100 outline-none transition-all" placeholder="you@email.com" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-ink mb-2">Message <span className="text-gold-600">*</span></label>
                    <textarea id="message" required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-gold-100 bg-white focus:border-gold-400 focus:ring-2 focus:ring-gold-100 outline-none transition-all resize-none" placeholder="Tell us about your legal matter..." />
                  </div>
                  <motion.button type="submit" whileHover={{ scale: 1.02 }} className="w-full py-4 gradient-gold text-white font-bold rounded-xl shadow-lg shadow-gold-500/20">
                    Request An Appointment
                  </motion.button>
                </form>
              )}

              <div className="grid sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-gold-100">
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-sm text-ink-muted hover:text-gold-600 transition-colors">
                  <IconPhone /> {contact.phone}
                </a>
                <a href={`mailto:${contact.email}`} className="flex items-center gap-2 text-sm text-ink-muted hover:text-gold-600 transition-colors truncate">
                  <IconMail /> <span className="truncate">{contact.email}</span>
                </a>
                <span className="flex items-start gap-2 text-sm text-ink-muted sm:col-span-1">
                  <IconLocation /> <span className="line-clamp-2">{contact.address}</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
