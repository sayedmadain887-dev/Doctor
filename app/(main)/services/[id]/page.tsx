"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { mockServices } from "@/data/mock"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Stethoscope, Clock, DollarSign, ChevronLeft, CalendarPlus } from "lucide-react"

const iconMap: Record<string, any> = {
  Stethoscope, Baby: Stethoscope, Syringe: Stethoscope, TrendingUp: Stethoscope,
  Apple: Stethoscope, Siren: Stethoscope, Wind: Stethoscope, Lungs: Stethoscope,
  Brain: Stethoscope, ClipboardCheck: Stethoscope
}

export default function ServiceDetailPage() {
  const { id } = useParams()
  const service = mockServices.find((s) => s.id === id)

  if (!service) {
    return <div className="py-20 text-center text-navy-500">الخدمة غير موجودة</div>
  }

  const Icon = iconMap[service.icon] || Stethoscope

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link href="/services" className="inline-flex items-center gap-2 text-navy-500 hover:text-medical-600 mb-6">
            <ChevronLeft className="w-4 h-4" />
            العودة للخدمات
          </Link>

          <Card className="p-8">
            <div className="flex items-start gap-6 mb-8">
              <div className="w-20 h-20 bg-medical-100 rounded-2xl flex items-center justify-center shrink-0">
                <Icon className="w-10 h-10 text-medical-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-navy-900 mb-2">{service.name}</h1>
                <Badge variant="info">{service.category}</Badge>
              </div>
            </div>

            <p className="text-navy-600 leading-relaxed mb-8 text-lg">{service.description}</p>

            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="flex items-center gap-3 p-4 bg-navy-50 rounded-xl">
                <Clock className="w-6 h-6 text-medical-600" />
                <div>
                  <p className="text-sm text-navy-500">المدة</p>
                  <p className="font-bold text-navy-900">{service.duration} دقيقة</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-navy-50 rounded-xl">
                <DollarSign className="w-6 h-6 text-medical-600" />
                <div>
                  <p className="text-sm text-navy-500">السعر</p>
                  <p className="font-bold text-navy-900">{service.price} ج.م</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-navy-50 rounded-xl">
                <Stethoscope className="w-6 h-6 text-medical-600" />
                <div>
                  <p className="text-sm text-navy-500">الحالة</p>
                  <p className="font-bold text-navy-900">{service.status === "active" ? "متاح" : "غير متاح"}</p>
                </div>
              </div>
            </div>

            <Link href="/booking">
              <Button size="lg" className="w-full md:w-auto">
                <CalendarPlus className="w-5 h-5 ml-2" />
                احجز هذه الخدمة
              </Button>
            </Link>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
