"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  delay?: number
  triggerOnce?: boolean
}

export function AnimatedSection({ children, className = "", delay = 0.2, triggerOnce = true }: AnimatedSectionProps) {
  const [ref, inView] = useInView({
    triggerOnce,
    threshold: 0.1,
  })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
