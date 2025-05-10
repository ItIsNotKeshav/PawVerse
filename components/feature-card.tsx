"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface FeatureCardProps {
  title: string
  description: string
  icon: LucideIcon
  color: string
  delay: number
}

export function FeatureCard({ title, description, icon: Icon, color, delay }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 h-full">
        <CardContent className="p-6 flex flex-col h-full">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
            style={{ backgroundColor: `${color}20` }}
          >
            <Icon className="h-7 w-7" style={{ color: color }} />
          </div>
          <h3 className="text-xl font-bold text-[#2B6670] mb-2">{title}</h3>
          <p className="text-[#7AD3D1] flex-grow">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
