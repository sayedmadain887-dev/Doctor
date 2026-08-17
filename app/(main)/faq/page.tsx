"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card } from "@/components/ui/card"
import { ChevronDown, HelpCircle } from "lucide-react"

const faqs = [
  {
    question: "كيف يمكنني حجز موعد؟",
    answer: "يمكنك حجز موعد بسهولة من خلال الضغط على زر 'احجز موعد' واتباع الخطوات: اختيار الطبيب، اختيار الخدمة، تحديد التاريخ والوقت، إدخال بياناتك، ثم تأكيد الحجز."
  },
  {
    question: "هل يمكنني إلغاء موعدي؟",
    answer: "نعم، يمكنك إلغاء موعدك من خلال لوحة التحكم الخاصة بك في قسم 'مواعيدي'. اختر الموعد الذي تريد إلغاءه واضغط على زر 'إلغاء'."
  },
  {
    question: "هل يمكنني اختيار طبيب معين؟",
    answer: "بالتأكيد! يمكنك تصفح قائمة الأطباء والاطلاع على ملفاتهم الشخصية والتخصصات والتقييمات، ثم اختيار الطبيب المناسب لحالتك."
  },
  {
    question: "كيف يمكنني إعادة جدولة موعد؟",
    answer: "يمكنك إعادة جدولة موعدك من لوحة التحكم. اذهب إلى 'مواعيدي'، اختر الموعد، ثم اضغط على 'إعادة الجدولة' وحدد التاريخ والوقت الجديد."
  },
  {
    question: "هل تتوفر استشارات عبر الإنترنت؟",
    answer: "نعم، نقدم استشارات طبية عن بُعد للحالات التي لا تتطلب زيارة فعلية. يمكنك حجز استشارة عن بُعد من خلال الموقع."
  },
  {
    question: "ما هي طرق الدفع المتاحة؟",
    answer: "نقبل الدفع النقدي في العيادة، والدفع الإلكتروني عبر بطاقات الفيزا والماستركارد، ومحافظ الدفع الإلكتروني."
  },
  {
    question: "هل يمكنني الوصول إلى سجلاتي الطبية؟",
    answer: "نعم، يمكنك الوصول إلى جميع سجلاتك الطبية من خلال لوحة التحكم في قسم 'السجلات الطبية'."
  },
  {
    question: "ما هي ساعات العمل؟",
    answer: "نعمل من السبت إلى الخميس من الساعة 9:00 صباحاً حتى 9:00 مساءً. خدمة الطوارئ متاحة على مدار الساعة."
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="w-16 h-16 bg-medical-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="w-8 h-8 text-medical-600" />
          </div>
          <h1 className="text-3xl font-bold text-navy-900 mb-4">الأسئلة الشائعة</h1>
          <p className="text-navy-600">إليك إجابات على الأسئلة الأكثر شيوعاً</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-right"
                >
                  <span className="font-bold text-navy-900">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-navy-400 shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-5 pb-5 text-navy-600 leading-relaxed border-t border-navy-100 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
