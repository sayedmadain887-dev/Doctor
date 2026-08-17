"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Stethoscope,
  CalendarCheck,
  Shield,
  Baby,
  Search,
  ChevronLeft,
  Star,
  Clock,
  MapPin,
} from "lucide-react"
import { mockDoctors, mockServices } from "@/data/mock"

const features = [
  { icon: Stethoscope, title: "أطباء متخصصون", desc: "نخبة من أفضل أطباء الأطفال" },
  { icon: CalendarCheck, title: "حجز سهل", desc: "احجز موعدك في دقائق" },
  { icon: Shield, title: "رعاية موثوقة", desc: "ثقة آلاف الأسر" },
  { icon: Baby, title: "عيادة حديثة", desc: "أحدث التقنيات الطبية" },
]

const steps = [
  { icon: CalendarCheck, title: "أنشئ حسابك", desc: "سجل بياناتك في ثوانٍ" },
  { icon: Search, title: "اختر طبيبك", desc: "تصفح الأطباء والتخصصات" },
  { icon: Stethoscope, title: "حدد الموعد", desc: "اختر الوقت المناسب لك" },
  { icon: Baby, title: "زيارة الطبيب", desc: "احصل على رعاية متميزة" },
]

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-medical-50 via-white to-soft-cyan">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-20 w-72 h-72 bg-medical-200 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-soft-blue rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-medical-100 text-medical-700 rounded-full text-sm font-medium mb-6">
                <Star className="w-4 h-4" />
                أفضل عيادة أطفال في القاهرة
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-navy-900 leading-tight mb-6">
                رعاية طبية <span className="text-medical-600">متخصصة</span> لطفلك
              </h1>
              <p className="text-lg text-navy-600 leading-relaxed mb-8 max-w-xl">
                نقدم رعاية صحية شاملة للأطفال من الولادة حتى المراهقة مع فريق من أفضل الأطباء المتخصصين وأحدث التقنيات الطبية.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/booking">
                  <Button size="lg">
                    احجز موعد الآن
                    <ChevronLeft className="w-5 h-5 mr-2" />
                  </Button>
                </Link>
                <Link href="/doctors">
                  <Button variant="outline" size="lg">
                    <Search className="w-5 h-5 mr-2" />
                    ابحث عن طبيب
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:flex justify-center"
            >
              <div className="relative">
                <div className="w-[500px] h-[500px] bg-medical-100 rounded-full flex items-center justify-center">
                  <div className="w-[400px] h-[400px] bg-medical-200 rounded-full flex items-center justify-center">
                    <div className="w-[300px] h-[300px] bg-medical-600 rounded-full flex items-center justify-center shadow-2xl">
                      <Stethoscope className="w-32 h-32 text-white" />
                    </div>
                  </div>
                </div>
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center">
                      <Shield className="w-6 h-6 text-success-600" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-navy-900">+15,000</p>
                      <p className="text-xs text-navy-500">مريض سعيد</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -bottom-4 -left-4 bg-white p-4 rounded-2xl shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-medical-100 rounded-xl flex items-center justify-center">
                      <Star className="w-6 h-6 text-medical-600" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-navy-900">4.9/5</p>
                      <p className="text-xs text-navy-500">تقييم العملاء</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-6 text-center hover:border-medical-300 transition-colors">
                  <div className="w-14 h-14 bg-medical-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-7 h-7 text-medical-600" />
                  </div>
                  <h3 className="font-bold text-navy-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-navy-500">{feature.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-soft-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-navy-900 mb-4">خدماتنا الطبية</h2>
            <p className="text-navy-600 max-w-2xl mx-auto">نقدم مجموعة شاملة من الخدمات الطبية المتخصصة لرعاية صحية متميزة لطفلك</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockServices.slice(0, 6).map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/services/${service.id}`}>
                  <Card className="p-6 h-full hover:shadow-md transition-shadow">
                    <div className="w-14 h-14 bg-medical-50 rounded-2xl flex items-center justify-center mb-4">
                      <Stethoscope className="w-7 h-7 text-medical-600" />
                    </div>
                    <h3 className="font-bold text-navy-900 mb-2">{service.name}</h3>
                    <p className="text-sm text-navy-500 mb-4 line-clamp-2">{service.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-medical-600 font-medium">{service.price} ج.م</span>
                      <span className="text-navy-400">{service.duration} دقيقة</span>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/services">
              <Button variant="outline">عرض جميع الخدمات</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-navy-900 mb-4">كيف يعمل الموقع؟</h2>
            <p className="text-navy-600">خطوات بسيطة للحصول على رعاية طبية متميزة</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center"
              >
                <div className="w-20 h-20 bg-medical-50 rounded-3xl flex items-center justify-center mx-auto mb-6 relative z-10">
                  <step.icon className="w-10 h-10 text-medical-600" />
                </div>
                <div className="absolute top-10 left-0 w-full hidden lg:block">
                  {i < 3 && (
                    <div className="h-0.5 bg-medical-200 w-full absolute right-1/2" />
                  )}
                </div>
                <h3 className="font-bold text-navy-900 mb-2">{step.title}</h3>
                <p className="text-sm text-navy-500">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section className="py-20 bg-soft-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-navy-900 mb-4">فريقنا الطبي</h2>
            <p className="text-navy-600">نخبة من أفضل الأطباء المتخصصين في طب الأطفال</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockDoctors.map((doctor, i) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 bg-navy-100 rounded-2xl overflow-hidden shrink-0">
                        <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-navy-900">{doctor.name}</h3>
                        <p className="text-sm text-medical-600 mb-1">{doctor.specialty}</p>
                        <div className="flex items-center gap-1 text-sm text-navy-500">
                          <Star className="w-4 h-4 text-warning-500 fill-warning-500" />
                          <span>{doctor.rating}</span>
                          <span>({doctor.reviewCount})</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-navy-500 mb-4">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {doctor.experience} سنة
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {doctor.location}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/doctors/${doctor.id}`} className="flex-1">
                        <Button variant="outline" className="w-full">الملف الشخصي</Button>
                      </Link>
                      <Link href="/booking" className="flex-1">
                        <Button className="w-full">احجز الآن</Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/doctors">
              <Button variant="outline">عرض جميع الأطباء</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
