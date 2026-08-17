"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useAuthStore, useDataStore, useUIStore } from "@/store"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getStatusColor, getStatusLabel, formatDate, formatTime } from "@/lib/utils"
import { CalendarDays, Clock, XCircle, RotateCcw, Eye } from "lucide-react"

export default function AppointmentsPage() {
  const { user } = useAuthStore()
  const { appointments, cancelAppointment, updateAppointment } = useDataStore()
  const { showToast } = useUIStore()
  const [activeTab, setActiveTab] = useState<"upcoming" | "completed" | "cancelled">("upcoming")

  const userAppointments = appointments.filter((a) => a.patientId === user?.id)
  const filtered = userAppointments.filter((a) => a.status === activeTab)

  const handleCancel = (id: string) => {
    cancelAppointment(id)
    showToast("تم إلغاء الموعد", "success")
  }

  const handleReschedule = (id: string) => {
    showToast("تم فتح نافذة إعادة الجدولة", "info")
  }

  const tabs = [
    { key: "upcoming" as const, label: "القادمة", count: userAppointments.filter((a) => a.status === "upcoming").length },
    { key: "completed" as const, label: "المكتملة", count: userAppointments.filter((a) => a.status === "completed").length },
    { key: "cancelled" as const, label: "الملغاة", count: userAppointments.filter((a) => a.status === "cancelled").length },
  ]

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-navy-900 mb-2">مواعيدي</h1>
        <p className="text-navy-500 mb-8">إدارة مواعيدك الطبية</p>
      </motion.div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.key
                ? "bg-medical-600 text-white"
                : "bg-white text-navy-600 border border-navy-200 hover:bg-navy-50"
            }`}
          >
            {tab.label}
            <span className={`mr-2 px-2 py-0.5 rounded-lg text-xs ${activeTab === tab.key ? "bg-white/20" : "bg-navy-100"}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.length > 0 ? (
          filtered.map((apt, i) => (
            <motion.div
              key={apt.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-medical-100 rounded-2xl flex items-center justify-center shrink-0">
                      <CalendarDays className="w-7 h-7 text-medical-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-navy-900">{apt.doctorName}</h3>
                        <Badge className={getStatusColor(apt.status)}>{getStatusLabel(apt.status)}</Badge>
                      </div>
                      <p className="text-sm text-navy-500 mb-1">{apt.serviceName}</p>
                      <div className="flex items-center gap-4 text-sm text-navy-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {formatDate(apt.date)} - {formatTime(apt.time)}
                        </span>
                        <span>رقم الحجز: {apt.bookingId}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4 ml-1" />
                      عرض
                    </Button>
                    {activeTab === "upcoming" && (
                      <>
                        <Button variant="outline" size="sm" onClick={() => handleReschedule(apt.id)}>
                          <RotateCcw className="w-4 h-4 ml-1" />
                          إعادة جدولة
                        </Button>
                        <Button variant="danger" size="sm" onClick={() => handleCancel(apt.id)}>
                          <XCircle className="w-4 h-4 ml-1" />
                          إلغاء
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))
        ) : (
          <Card className="p-12 text-center">
            <CalendarDays className="w-16 h-16 text-navy-300 mx-auto mb-4" />
            <p className="text-navy-500">لا توجد مواعيد {activeTab === "upcoming" ? "قادمة" : activeTab === "completed" ? "مكتملة" : "ملغاة"}</p>
          </Card>
        )}
      </div>
    </div>
  )
}
