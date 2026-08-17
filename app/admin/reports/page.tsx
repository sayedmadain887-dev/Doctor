"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts"

const monthlyData = [
  { month: "يناير", appointments: 120, patients: 80, revenue: 15000 },
  { month: "فبراير", appointments: 150, patients: 95, revenue: 22000 },
  { month: "مارس", appointments: 180, patients: 110, revenue: 18000 },
  { month: "أبريل", appointments: 200, patients: 130, revenue: 25000 },
  { month: "مايو", appointments: 220, patients: 140, revenue: 30000 },
  { month: "يونيو", appointments: 250, patients: 160, revenue: 28000 },
]

const serviceData = [
  { name: "استشارة", value: 35, color: "#0ea5e9" },
  { name: "تطعيم", value: 25, color: "#22c55e" },
  { name: "طوارئ", value: 15, color: "#ef4444" },
  { name: "متابعة", value: 25, color: "#f59e0b" },
]

const doctorPerformance = [
  { name: "د. أحمد", patients: 45, rating: 4.9 },
  { name: "د. سارة", patients: 38, rating: 4.8 },
  { name: "د. عمر", patients: 32, rating: 4.9 },
  { name: "د. مريم", patients: 28, rating: 4.7 },
  { name: "د. يوسف", patients: 35, rating: 4.8 },
  { name: "د. نور", patients: 30, rating: 4.9 },
]

export default function AdminReportsPage() {
  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-navy-900 mb-2">التقارير والإحصائيات</h1>
        <p className="text-navy-500 mb-8">تحليل شامل لأداء العيادة</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <Card className="p-6">
          <h3 className="text-lg font-bold text-navy-900 mb-6">المواعيد والمرضى الشهرية</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip />
              <Bar dataKey="appointments" fill="#0ea5e9" radius={[4, 4, 0, 0]} name="المواعيد" />
              <Bar dataKey="patients" fill="#22c55e" radius={[4, 4, 0, 0]} name="المرضى" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-bold text-navy-900 mb-6">الإيرادات الشهرية</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#0ea5e9" strokeWidth={3} dot={{ fill: "#0ea5e9" }} name="الإيرادات" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-bold text-navy-900 mb-6">توزيع الخدمات</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={serviceData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
                {serviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-4">
            {serviceData.map((entry) => (
              <div key={entry.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                <span className="text-sm text-navy-600">{entry.name}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-bold text-navy-900 mb-6">أداء الأطباء</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={doctorPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis type="number" stroke="#64748b" fontSize={12} />
              <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={12} width={80} />
              <Tooltip />
              <Bar dataKey="patients" fill="#0ea5e9" radius={[0, 4, 4, 0]} name="عدد المرضى" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  )
}
