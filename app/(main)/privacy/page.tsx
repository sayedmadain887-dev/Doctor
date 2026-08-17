"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Shield } from "lucide-react"

export default function PrivacyPage() {
  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="w-16 h-16 bg-medical-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-medical-600" />
          </div>
          <h1 className="text-3xl font-bold text-navy-900 mb-4">سياسة الخصوصية</h1>
        </motion.div>

        <Card className="p-8 space-y-8">
          {[
            { title: "جمع المعلومات", content: "نقوم بجمع المعلومات الشخصية التي تقدمها طواعية عند التسجيل أو حجز موعد. تشمل هذه المعلومات الاسم، البريد الإلكتروني، رقم الهاتف، وبيانات الطفل." },
            { title: "استخدام المعلومات", content: "نستخدم معلوماتك فقط لتقديم خدماتنا الطبية وتحسين تجربتك. لن نشارك معلوماتك مع أي طرف ثالث دون موافقتك الصريحة." },
            { title: "حماية البيانات", content: "نستخدم تقنيات تشفير متقدمة لحماية بياناتك. يتم تخزين جميع المعلومات على خوادم آمنة ومحمية." },
            { title: "حقوقك", content: "لديك الحق في الوصول إلى بياناتك وتعديلها أو حذفها في أي وقت. يمكنك الاتصال بنا لأي استفسارات متعلقة بخصوصيتك." },
            { title: "ملفات تعريف الارتباط", content: "نستخدم ملفات تعريف الارتباط لتحسين تجربة التصفح. يمكنك تعطيلها من إعدادات المتصفح إذا رغبت." },
          ].map((section, i) => (
            <div key={i}>
              <h2 className="text-xl font-bold text-navy-900 mb-3">{section.title}</h2>
              <p className="text-navy-600 leading-relaxed">{section.content}</p>
            </div>
          ))}
        </Card>
      </div>
    </div>
  )
}
