"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useDataStore, useUIStore } from "@/store"
import { Service } from "@/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, Edit3, X, Stethoscope } from "lucide-react"

export default function AdminServicesPage() {
  const { services, addService, updateService, deleteService } = useDataStore()
  const { showToast } = useUIStore()
  const [showModal, setShowModal] = useState(false)
  const [editingService, setEditingService] = useState<Service | null>(null)
  const [form, setForm] = useState({ name: "", description: "", duration: "", price: "", category: "" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingService) {
      updateService(editingService.id, {
        name: form.name,
        description: form.description,
        duration: parseInt(form.duration),
        price: parseInt(form.price),
        category: form.category,
      })
      showToast("تم تحديث الخدمة", "success")
    } else {
      const newService: Service = {
        id: `s${Date.now()}`,
        name: form.name,
        description: form.description,
        duration: parseInt(form.duration),
        price: parseInt(form.price),
        status: "active",
        icon: "Stethoscope",
        category: form.category,
      }
      addService(newService)
      showToast("تم إضافة الخدمة بنجاح", "success")
    }
    setShowModal(false)
    setEditingService(null)
    setForm({ name: "", description: "", duration: "", price: "", category: "" })
  }

  const handleEdit = (service: Service) => {
    setEditingService(service)
    setForm({
      name: service.name,
      description: service.description,
      duration: service.duration.toString(),
      price: service.price.toString(),
      category: service.category,
    })
    setShowModal(true)
  }

  const handleDelete = (id: string) => {
    deleteService(id)
    showToast("تم حذف الخدمة", "success")
  }

  const handleToggle = (service: Service) => {
    updateService(service.id, { status: service.status === "active" ? "inactive" : "active" })
    showToast("تم تغيير حالة الخدمة", "success")
  }

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-navy-900 mb-2">إدارة الخدمات</h1>
            <p className="text-navy-500">إدارة خدمات العيادة</p>
          </div>
          <Button onClick={() => { setEditingService(null); setForm({ name: "", description: "", duration: "", price: "", category: "" }); setShowModal(true); }}>
            <Plus className="w-5 h-5 ml-2" />
            إضافة خدمة
          </Button>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <motion.div key={service.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-medical-100 rounded-xl flex items-center justify-center">
                  <Stethoscope className="w-6 h-6 text-medical-600" />
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" onClick={() => handleEdit(service)}><Edit3 className="w-4 h-4" /></Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(service.id)}><Trash2 className="w-4 h-4 text-danger-600" /></Button>
                </div>
              </div>
              <h3 className="font-bold text-navy-900 mb-2">{service.name}</h3>
              <p className="text-sm text-navy-500 mb-4 line-clamp-2">{service.description}</p>
              <div className="flex items-center justify-between mb-4">
                <span className="text-medical-600 font-bold">{service.price} ج.م</span>
                <span className="text-sm text-navy-400">{service.duration} دقيقة</span>
              </div>
              <div className="flex items-center justify-between">
                <Badge variant={service.status === "active" ? "success" : "danger"}>
                  {service.status === "active" ? "نشط" : "غير نشط"}
                </Badge>
                <button
                  onClick={() => handleToggle(service)}
                  className={`w-10 h-5 rounded-full transition-colors relative ${service.status === "active" ? "bg-medical-600" : "bg-navy-300"}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all ${service.status === "active" ? "left-0.5" : "right-0.5"}`} />
                </button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl p-8 w-full max-w-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-navy-900">{editingService ? "تعديل خدمة" : "إضافة خدمة"}</h2>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-navy-50 rounded-lg"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input label="اسم الخدمة" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1.5">الوصف</label>
                  <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-white focus:outline-none focus:ring-2 focus:ring-medical-500 resize-none" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="المدة (دقيقة)" type="number" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} required />
                  <Input label="السعر (ج.م)" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
                </div>
                <Input label="التصنيف" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
                <Button type="submit" className="w-full">{editingService ? "حفظ التغييرات" : "إضافة الخدمة"}</Button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
