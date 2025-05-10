"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Heart } from "lucide-react"

interface TestimonialCardProps {
  name: string
  role: string
  quote: string
  delay: number
}

export function TestimonialCard({ name, role, quote, delay }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      <Card className="bg-[#2B6670] border border-[#A0DADC]/30 h-full shadow-lg">
        <CardContent className="p-6 h-full flex flex-col">
          <div className="mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Heart key={i} className="h-4 w-4 fill-[#F65075] text-[#F65075]" />
              ))}
            </div>
          </div>
          <p className="mb-4 text-[#E0FFFF] flex-grow">"{quote}"</p>
          <div>
            <p className="font-bold text-white">{name}</p>
            <p className="text-sm text-[#A0DADC]">{role}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
