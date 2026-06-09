import { motion } from 'framer-motion'
import { footerLinks, contact } from '../data/content'
import { IconLocation, IconPhone, IconMail, IconClock } from './Icons'
import Reveal, { StaggerContainer, StaggerItem } from './ui/Reveal'

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white/70 pt-20 pb-8 px-5 sm:px-8 relative">
      <div className="absolute top-0 left-0 right-0 h-1 gradient-gold" />

      <div className="max-w-7xl mx-auto">
        <Reveal className="mb-14 p-8 sm:p-10 rounded-3xl bg-white/5 border border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl text-white mb-2">Ready to get started?</h3>
              <p className="text-white/60">Book a consultation with our experienced team today.</p>
            </div>
            <motion.a href="#inquiry" whileHover={{ scale: 1.03 }} className="inline-flex justify-center px-8 py-4 gradient-gold text-white font-semibold rounded-full shadow-lg shrink-0">
              Book a Consultation
            </motion.a>
          </div>
        </Reveal>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14" stagger={0.08}>
          <StaggerItem className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center text-white font-serif font-bold">A</div>
              <span className="font-serif text-xl text-white">Aurum Legal Solutions</span>
            </a>
            <p className="text-sm leading-relaxed">
              A client-focused law firm in Australia, providing practical and effective legal solutions.
            </p>
          </StaggerItem>

          <StaggerItem>
            <h3 className="text-white font-semibold mb-5 text-xs uppercase tracking-[0.2em]">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.quick.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm hover:text-gold-400 transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <h3 className="text-white font-semibold mb-5 text-xs uppercase tracking-[0.2em]">Practice Areas</h3>
            <ul className="space-y-3">
              {footerLinks.practice.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm hover:text-gold-400 transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <div id="resources">
              <h3 className="text-white font-semibold mb-5 text-xs uppercase tracking-[0.2em]">Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm"><IconLocation /><span>{contact.address}</span></li>
                <li className="flex items-center gap-3 text-sm">
                  <IconPhone />
                  <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="hover:text-gold-400">{contact.phone}</a>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <IconMail />
                  <a href={`mailto:${contact.email}`} className="hover:text-gold-400">{contact.email}</a>
                </li>
                <li className="flex items-center gap-3 text-sm"><IconClock /><span>{contact.hours}</span></li>
              </ul>
            </div>
          </StaggerItem>
        </StaggerContainer>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/40">&copy; 2025 Aurum Legal Solutions | All Rights Reserved</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
