import { motion } from 'framer-motion'
import { contact } from '../data/content'

export default function MeetingBar() {
  return (
    <section className="gradient-gold">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2.5 h-2.5 rounded-full bg-white shrink-0"
            />
            <p className="text-white font-medium text-sm sm:text-base">
              We are open for meetings every working day
              <span className="hidden md:inline text-white/80"> · {contact.hours}</span>
            </p>
          </div>
          <motion.a
            href="#inquiry"
            whileHover={{ scale: 1.03 }}
            className="px-6 py-2 bg-white text-gold-700 font-bold rounded-full text-sm shadow-md"
          >
            Book a Consultation Now
          </motion.a>
        </div>
      </div>
    </section>
  )
}
