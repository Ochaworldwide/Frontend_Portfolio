'use client'

import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'

interface FadeInUpProps {
  children: React.ReactNode
  delay?: number
  duration?: number
}

export function FadeInUp({ children, delay = 0, duration = 0.8 }: FadeInUpProps) {
  const { ref, isInView } = useInView()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{
        duration,
        delay,
        ease: 'easeOut'
      }}
    >
      {children}
    </motion.div>
  )
}
