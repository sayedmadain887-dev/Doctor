"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { mockServices } from "@/data/mock"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Stethoscope, Baby, Syringe, TrendingUp, Apple, Siren, Wind, Lungs, Brain, ClipboardCheck, ChevronLeft } from "lucide-react"

const iconMap: Record<string, any> = {
  Stethoscope, Baby, Syringe, TrendingUp, Apple, Siren, Wind, Lungs, Brain, ClipboardCheck
}

export default function ServicesPage() {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-3xl font-bold text-navy-900 mb-4">خدماتنا الطبية</h1>
          <p className="text-navy-600 max-w-2xl mx-auto">نقدم مجموعة شاملة من الخدمات الطبية المتخصصة لرعاية صحية متميزة لطفلك</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockServices.map((service, i) => {
            const Icon = iconMap[service.icon] || Stethoscope
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/services/${service.id}`}>
                  <Card className="p-6 h-full hover:shadow-lg transition-shadow group">
                    <div className="w-16 h-16 bg-medical-50 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-medical-100 transition-colors">
                      <Icon className="w-8 h-8 text-medical-600" />
                    </div>
                    <h3 className="text-xl font-bold text-navy-900 mb-3">{service.name}</h3>
                    <p className="text-navy-500 mb-4 line-clamp-3 leading-relaxed">{service.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-medical-600 font-bold">{service.price} ج.م</span>
                      <span className="text-sm text-navy-400">{service.duration} دقيقة</span>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
