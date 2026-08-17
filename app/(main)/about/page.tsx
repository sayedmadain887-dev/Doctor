"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { mockDoctors } from "@/data/mock"
import { Heart, Eye, Shield, Award, Users, Star } from "lucide-react"

const values = [
  { icon: Heart, title: "الرعاية", desc: "نضع صحة طفلك على رأس أولوياتنا" },
  { icon: Eye, title: "الرؤية", desc: "أن نكون الوجهة الأولى لرعاية الأطفال" },
  { icon: Shield, title: "الثقة", desc: "بناء علاقة ثقة مع كل أسرة" },
  { icon: Award, title: "الجودة", desc: "أعلى معايير الجودة في كل خدمة" },
]

export default function AboutPage() {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl font-bold text-navy-900 mb-6">من نحن</h1>
          <p className="text-lg text-navy-600 max-w-3xl mx-auto leading-relaxed">
            عيادة النخبة هي مركز طبي متخصص في طب الأطفال، نقدم رعاية صحية شاملة ومتميزة للأطفال منذ عام 2010.
            نؤمن بأن كل طفل يستحق أفضل رعاية طبية في بيئة دافئة وآمنة.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <Card className="p-8 h-full">
              <div className="w-14 h-14 bg-medical-100 rounded-2xl flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-medical-600" />
              </div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">رسالتنا</h2>
              <p className="text-navy-600 leading-relaxed">
                تقديم رعاية طبية متخصصة وشاملة للأطفال بأعلى معايير الجودة العالمية، مع التركيز على الوقاية والتثقيف الصحي للأسر.
              </p>
            </Card>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <Card className="p-8 h-full">
              <div className="w-14 h-14 bg-medical-100 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-medical-600" />
              </div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">رؤيتنا</h2>
              <p className="text-navy-600 leading-relaxed">
                أن نكون الوجهة الأولى والأفضل لرعاية الأطفال في مصر والمنطقة العربية، من خلال الابتكار والتميز في الخدمات الطبية.
              </p>
            </Card>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-3xl font-bold text-navy-900 mb-4">قيمنا</h2>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {values.map((value, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Card className="p-6 text-center">
                <div className="w-14 h-14 bg-medical-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-medical-600" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">{value.title}</h3>
                <p className="text-sm text-navy-500">{value.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Team */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-3xl font-bold text-navy-900 mb-4">فريقنا الطبي</h2>
          <p className="text-navy-600">نخبة من أفضل الأطباء المتخصصين</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockDoctors.map((doctor, i) => (
            <motion.div key={doctor.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Card className="p-6 text-center">
                <img src={doctor.image} alt={doctor.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
                <h3 className="font-bold text-navy-900">{doctor.name}</h3>
                <p className="text-medical-600 text-sm mb-2">{doctor.specialty}</p>
                <div className="flex items-center justify-center gap-1 text-sm text-navy-500">
                  <Star className="w-4 h-4 text-warning-500 fill-warning-500" />
                  <span>{doctor.rating}</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16">
          <Card className="p-8 bg-gradient-to-br from-medical-600 to-medical-700 text-white">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">لماذا تختارنا؟</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Users, title: "+50,000", desc: "مريض سعيد" },
                { icon: Award, title: "+15", desc: "سنة خبرة" },
                { icon: Star, title: "4.9/5", desc: "تقييم العملاء" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <stat.icon className="w-10 h-10 mx-auto mb-3 opacity-80" />
                  <p className="text-3xl font-bold mb-1">{stat.title}</p>
                  <p className="opacity-80">{stat.desc}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
