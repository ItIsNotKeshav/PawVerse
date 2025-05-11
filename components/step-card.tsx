"use client"

import { motion } from "framer-motion"

interface StepCardProps {
  step: string
  title: string
  description: string
  color: string
  delay: number
  triggerOnce?: boolean
}

export function StepCard({ step, title, description, color, delay, triggerOnce = true }: StepCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: triggerOnce }}
      className="relative"
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="w-24 h-24 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-8 mx-auto shadow-lg"
        style={{ background: `linear-gradient(135deg, ${color} 0%, ${color}CC 100%)` }}
      >
        {step}
      </motion.div>
      <div className="text-center">
        <h3 className="text-xl font-bold text-[#2B6670] mb-3">{title}</h3>
        <p className="text-[#7AD3D1]">{description}</p>
      </div>
    </motion.div>
  )
}
