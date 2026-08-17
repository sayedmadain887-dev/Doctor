"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowRight,
  CalendarDays,
  Clock,
  DollarSign,
  GraduationCap,
  Languages,
  MapPin,
  Phone,
  Star,
  Stethoscope,
  CheckCircle2,
} from "lucide-react"

import { mockDoctors } from "@/data/mock"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function DoctorDetailsPage() {
  const params = useParams<{ id: string }>()
  const id = params.id

  const doctor = mockDoctors.find(
    (doctor) => String(doctor.id) === String(id)
  )

  if (!doctor) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold text-navy-900 mb-3">
          الطبيب غير موجود
        </h1>

        <p className="text-navy-500 mb-6">
          عذرًا، لم نتمكن من العثور على الطبيب المطلوب.
        </p>

        <Link href="/doctors">
          <Button>
            <ArrowRight className="w-5 h-5 ml-2" />
            العودة إلى الأطباء
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Back */}
        <Link
          href="/doctors"
          className="inline-flex items-center gap-2 text-navy-500 hover:text-medical-600 transition-colors mb-6"
        >
          <ArrowRight className="w-4 h-4" />
          العودة إلى الأطباء
        </Link>

        {/* Main Doctor Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="overflow-hidden">

            {/* Header */}
            <div className="bg-gradient-to-r from-medical-600 to-medical-700 p-6 md:p-8 text-white">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">

                {/* Image */}
                <div className="relative shrink-0">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-36 h-36 md:w-44 md:h-44 rounded-3xl object-cover border-4 border-white/30 shadow-xl"
                  />

                  {doctor.isAvailable && (
                    <div className="absolute -bottom-2 -right-2 bg-green-500 text-white rounded-full px-3 py-1.5 text-xs font-bold flex items-center gap-1 shadow-lg">
                      <span className="w-2 h-2 rounded-full bg-white" />
                      متاح
                    </div>
                  )}
                </div>

                {/* Basic Info */}
                <div className="text-center md:text-right flex-1">
                  <Badge
                    variant="info"
                    className="bg-white/15 text-white border-white/20 mb-3"
                  >
                    {doctor.specialty}
                  </Badge>

                  <h1 className="text-3xl md:text-4xl font-bold mb-3">
                    {doctor.name}
                  </h1>

                  <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 text-white/90">

                    <div className="flex items-center gap-1.5">
                      <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                      <span className="font-bold">
                        {doctor.rating}
                      </span>
                      <span className="text-sm">
                        ({doctor.reviewCount} تقييم)
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Stethoscope className="w-5 h-5" />
                      <span>
                        {doctor.experience} سنة خبرة
                      </span>
                    </div>

                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8">

              {/* Quick Information */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

                <div className="p-4 bg-navy-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-medical-600" />

                    <div>
                      <p className="text-xs text-navy-500">
                        الموقع
                      </p>

                      <p className="font-semibold text-navy-900">
                        {doctor.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-navy-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Stethoscope className="w-6 h-6 text-medical-600" />

                    <div>
                      <p className="text-xs text-navy-500">
                        العيادة
                      </p>

                      <p className="font-semibold text-navy-900">
                        {doctor.clinic}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-navy-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-6 h-6 text-medical-600" />

                    <div>
                      <p className="text-xs text-navy-500">
                        سعر الكشف
                      </p>

                      <p className="font-semibold text-navy-900">
                        {doctor.consultationFee} ج.م
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-navy-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Languages className="w-6 h-6 text-medical-600" />

                    <div>
                      <p className="text-xs text-navy-500">
                        اللغات
                      </p>

                      <p className="font-semibold text-navy-900">
                        {doctor.languages.join("، ")}
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              <div className="grid lg:grid-cols-3 gap-8">

                {/* Main Information */}
                <div className="lg:col-span-2 space-y-8">

                  {/* Biography */}
                  <section>
                    <h2 className="text-xl font-bold text-navy-900 mb-4">
                      نبذة عن الطبيب
                    </h2>

                    <p className="text-navy-600 leading-8">
                      {doctor.biography}
                    </p>
                  </section>

                  {/* Education */}
                  <section>
                    <h2 className="text-xl font-bold text-navy-900 mb-4 flex items-center gap-2">
                      <GraduationCap className="w-6 h-6 text-medical-600" />
                      المؤهلات العلمية
                    </h2>

                    <div className="space-y-3">
                      {doctor.education.map((education, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-4 bg-navy-50 rounded-xl"
                        >
                          <CheckCircle2 className="w-5 h-5 text-medical-600 mt-0.5 shrink-0" />

                          <span className="text-navy-700">
                            {education}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Availability */}
                  <section>
                    <h2 className="text-xl font-bold text-navy-900 mb-4 flex items-center gap-2">
                      <CalendarDays className="w-6 h-6 text-medical-600" />
                      مواعيد الطبيب
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {doctor.availability.map((schedule) => (
                        <div
                          key={schedule.day}
                          className="border border-navy-100 rounded-xl p-4"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-bold text-navy-900">
                              {schedule.day}
                            </span>

                            <Clock className="w-5 h-5 text-medical-600" />
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {schedule.slots.map((slot) => (
                              <span
                                key={slot}
                                className="px-3 py-1.5 rounded-lg bg-medical-50 text-medical-700 text-sm font-medium"
                              >
                                {slot}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                </div>

                {/* Sidebar */}
                <aside>
                  <Card
                    hover={false}
                    className="p-6 sticky top-24"
                  >
                    <h2 className="text-xl font-bold text-navy-900 mb-5">
                      احجز موعدك
                    </h2>

                    <div className="space-y-4 mb-6">

                      <div className="flex items-center justify-between">
                        <span className="text-navy-500">
                          سعر الكشف
                        </span>

                        <span className="font-bold text-medical-600 text-lg">
                          {doctor.consultationFee} ج.م
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-navy-500">
                          مدة الزيارة
                        </span>

                        <span className="font-medium text-navy-900">
                          30 دقيقة
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-navy-500">
                          الحالة
                        </span>

                        <span
                          className={
                            doctor.isAvailable
                              ? "text-green-600 font-semibold"
                              : "text-red-600 font-semibold"
                          }
                        >
                          {doctor.isAvailable
                            ? "متاح للحجز"
                            : "غير متاح"}
                        </span>
                      </div>

                    </div>

                    <Link
                      href={`/booking?doctorId=${doctor.id}`}
                      className="block"
                    >
                      <Button
                        size="lg"
                        className="w-full"
                        disabled={!doctor.isAvailable}
                      >
                        <CalendarDays className="w-5 h-5 ml-2" />
                        {doctor.isAvailable
                          ? "احجز موعدًا"
                          : "غير متاح حاليًا"}
                      </Button>
                    </Link>

                    <div className="mt-5 p-4 bg-medical-50 rounded-xl">
                      <div className="flex items-start gap-3">
                        <Phone className="w-5 h-5 text-medical-600 mt-0.5" />

                        <div>
                          <p className="text-sm font-semibold text-navy-900">
                            للاستفسارات
                          </p>

                          <p className="text-sm text-navy-600 mt-1">
                            {doctor.phone}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </aside>

              </div>
            </div>
          </Card>
        </motion.div>

      </div>
    </div>
  )
}