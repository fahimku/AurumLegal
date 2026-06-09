import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { IconArrow } from './Icons'

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#inquiry"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          whileHover={{ scale: 1.05 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3.5 gradient-gold text-white text-sm font-semibold rounded-full shadow-2xl shadow-gold-500/30"
        >
          Book a Consultation
          <IconArrow />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
