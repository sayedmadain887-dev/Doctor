"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { FileText } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="w-16 h-16 bg-medical-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-medical-600" />
          </div>
          <h1 className="text-3xl font-bold text-navy-900 mb-4">الشروط والأحكام</h1>
        </motion.div>

        <Card className="p-8 space-y-8">
          {[
            { title: "قبول الشروط", content: "باستخدامك لموقعنا، فإنك توافق على هذه الشروط والأحكام. إذا كنت لا توافق على أي جزء منها، يرجى عدم استخدام الموقع." },
            { title: "الحجوزات", content: "يجب إلغاء الحجز قبل 24 ساعة على الأقل من الموعد المحدد. قد يتم تطبيق رسوم إلغاء في حال الإلغاء المتأخر." },
            { title: "المسؤولية", content: "نحن نقدم خدمات طبية وفقاً لأعلى معايير الجودة، ولكننا غير مسؤولين عن أي مضاعفات طبية ناتجة عن حالات طارئة أو غير متوقعة." },
            { title: "المحتوى", content: "جميع المحتويات على الموقع هي لأغراض إعلامية فقط ولا تغني عن الاستشارة الطبية المباشرة." },
            { title: "التعديلات", content: "نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطار المستخدمين بأي تغييرات جوهرية." },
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
