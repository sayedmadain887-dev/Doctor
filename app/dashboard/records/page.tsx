"use client"

import { motion } from "framer-motion"
import { useAuthStore, useDataStore } from "@/store"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/lib/utils"
import { FileText, Pill, Paperclip, Calendar } from "lucide-react"

export default function RecordsPage() {
  const { user } = useAuthStore()
  const { medicalRecords } = useDataStore()

  const userRecords = medicalRecords.filter((r) => r.patientId === user?.id)

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-navy-900 mb-2">السجلات الطبية</h1>
        <p className="text-navy-500 mb-8">سجلك الطبي الكامل</p>
      </motion.div>

      <div className="space-y-6">
        {userRecords.length > 0 ? (
          userRecords.map((record, i) => (
            <motion.div
              key={record.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="p-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 bg-medical-100 rounded-2xl flex items-center justify-center shrink-0">
                    <FileText className="w-7 h-7 text-medical-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy-900 text-lg">{record.diagnosis}</h3>
                    <div className="flex items-center gap-2 text-sm text-navy-500 mt-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(record.visitDate)}
                      <span className="text-navy-300">|</span>
                      {record.doctorName}
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-navy-900 mb-2">الملاحظات</h4>
                    <p className="text-navy-600 text-sm leading-relaxed">{record.notes}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-navy-900 mb-2 flex items-center gap-2">
                      <Pill className="w-4 h-4 text-medical-600" />
                      الوصفة الطبية
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {record.prescription.map((med, j) => (
                        <Badge key={j} variant="info">{med}</Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {record.attachments.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-navy-100">
                    <h4 className="font-bold text-navy-900 mb-2 flex items-center gap-2">
                      <Paperclip className="w-4 h-4 text-medical-600" />
                      المرفقات
                    </h4>
                    <div className="flex gap-2">
                      {record.attachments.map((att, j) => (
                        <div key={j} className="flex items-center gap-2 px-3 py-2 bg-navy-50 rounded-lg text-sm text-navy-600">
                          <FileText className="w-4 h-4" />
                          {att}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            </motion.div>
          ))
        ) : (
          <Card className="p-12 text-center">
            <FileText className="w-16 h-16 text-navy-300 mx-auto mb-4" />
            <p className="text-navy-500">لا توجد سجلات طبية</p>
          </Card>
        )}
      </div>
    </div>
  )
}
