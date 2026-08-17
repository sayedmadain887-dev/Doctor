"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useDataStore } from "@/store"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Eye, Trash2, UserCircle } from "lucide-react"

export default function AdminPatientsPage() {
  const { appointments } = useDataStore()
  const [search, setSearch] = useState("")

  const patients = Array.from(new Map(appointments.map((a) => [a.patientId, a])).values())
  const filtered = patients.filter((p) => p.patientName.includes(search))

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-navy-900 mb-2">إدارة المرضى</h1>
        <p className="text-navy-500 mb-8">قائمة المرضى المسجلين في النظام</p>
      </motion.div>

      <Card className="p-6 mb-6">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث باسم المريض..."
            className="w-full pr-10 px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-900 focus:outline-none focus:ring-2 focus:ring-medical-500"
          />
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-navy-50">
                <th className="text-right py-4 px-6 text-sm font-medium text-navy-600">المريض</th>
                <th className="text-right py-4 px-6 text-sm font-medium text-navy-600">رقم الهاتف</th>
                <th className="text-right py-4 px-6 text-sm font-medium text-navy-600">البريد الإلكتروني</th>
                <th className="text-right py-4 px-6 text-sm font-medium text-navy-600">اسم الطفل</th>
                <th className="text-right py-4 px-6 text-sm font-medium text-navy-600">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((patient) => (
                <tr key={patient.patientId} className="border-b border-navy-50 hover:bg-navy-50/50">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-medical-100 rounded-full flex items-center justify-center">
                        <UserCircle className="w-5 h-5 text-medical-600" />
                      </div>
                      <span className="font-medium text-navy-900">{patient.patientName}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-navy-600">{patient.phone}</td>
                  <td className="py-4 px-6 text-sm text-navy-600">{patient.email}</td>
                  <td className="py-4 px-6 text-sm text-navy-600">{patient.childName || "-"}</td>
                  <td className="py-4 px-6">
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm"><Eye className="w-4 h-4" /></Button>
                      <Button variant="ghost" size="sm"><Trash2 className="w-4 h-4 text-danger-600" /></Button>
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
