"use client"

import { motion } from "framer-motion"

interface StepCardProps {
  step: string
  title: string
  description: string
  color: string
  delay: number
}

export function StepCard({ step, title, description, color, delay }: StepCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="relative"
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-6 mx-auto shadow-lg"
        style={{ background: `linear-gradient(135deg, ${color} 0%, ${color}CC 100%)` }}
      >
        {step}
      </motion.div>
      <div className="text-center">
        <h3 className="text-xl font-bold text-[#2B6670] mb-2">{title}</h3>
        <p className="text-[#7AD3D1]">{description}</p>
      </div>
    </motion.div>
  )
}
