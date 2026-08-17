"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useDataStore, useUIStore } from "@/store"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getStatusColor, getStatusLabel, formatDate } from "@/lib/utils"
import { Search, Filter, Eye, CheckCircle, XCircle, Edit3 } from "lucide-react"

export default function AdminAppointmentsPage() {
  const { appointments, updateAppointment, cancelAppointment } = useDataStore()
  const { showToast } = useUIStore()
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filtered = appointments.filter((a) => {
    const matchSearch = a.patientName.includes(search) || a.doctorName.includes(search) || a.bookingId.includes(search)
    const matchStatus = statusFilter === "all" || a.status === statusFilter
    return matchSearch && matchStatus
  })

  const handleConfirm = (id: string) => {
    updateAppointment(id, { status: "upcoming" })
    showToast("تم تأكيد الموعد", "success")
  }

  const handleCancel = (id: string) => {
    cancelAppointment(id)
    showToast("تم إلغاء الموعد", "success")
  }

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-navy-900 mb-2">إدارة الحجوزات</h1>
        <p className="text-navy-500 mb-8">إدارة جميع حجوزات المرضى</p>
      </motion.div>

      <Card className="p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="بحث بالمريض أو الطبيب أو رقم الحجز..."
              className="w-full pr-10 px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-900 focus:outline-none focus:ring-2 focus:ring-medical-500"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-900 focus:outline-none focus:ring-2 focus:ring-medical-500"
          >
            <option value="all">جميع الحالات</option>
            <option value="upcoming">قادم</option>
            <option value="completed">مكتمل</option>
            <option value="cancelled">ملغي</option>
            <option value="pending">معلق</option>
          </select>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-navy-50">
                <th className="text-right py-4 px-6 text-sm font-medium text-navy-600">رقم الحجز</th>
                <th className="text-right py-4 px-6 text-sm font-medium text-navy-600">المريض</th>
                <th className="text-right py-4 px-6 text-sm font-medium text-navy-600">الطبيب</th>
                <th className="text-right py-4 px-6 text-sm font-medium text-navy-600">الخدمة</th>
                <th className="text-right py-4 px-6 text-sm font-medium text-navy-600">التاريخ</th>
                <th className="text-right py-4 px-6 text-sm font-medium text-navy-600">الحالة</th>
                <th className="text-right py-4 px-6 text-sm font-medium text-navy-600">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((apt) => (
                <tr key={apt.id} className="border-b border-navy-50 hover:bg-navy-50/50 transition-colors">
                  <td className="py-4 px-6 text-sm font-medium text-navy-900">{apt.bookingId}</td>
                  <td className="py-4 px-6 text-sm text-navy-600">{apt.patientName}</td>
                  <td className="py-4 px-6 text-sm text-navy-600">{apt.doctorName}</td>
                  <td className="py-4 px-6 text-sm text-navy-600">{apt.serviceName}</td>
                  <td className="py-4 px-6 text-sm text-navy-600">{formatDate(apt.date)}</td>
                  <td className="py-4 px-6">
                    <Badge className={getStatusColor(apt.status)}>{getStatusLabel(apt.status)}</Badge>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm"><Eye className="w-4 h-4" /></Button>
                      {apt.status === "pending" && (
                        <Button variant="ghost" size="sm" onClick={() => handleConfirm(apt.id)}>
                          <CheckCircle className="w-4 h-4 text-success-600" />
                        </Button>
                      )}
                      {apt.status !== "cancelled" && (
                        <Button variant="ghost" size="sm" onClick={() => handleCancel(apt.id)}>
                          <XCircle className="w-4 h-4 text-danger-600" />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
