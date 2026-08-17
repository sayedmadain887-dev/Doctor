"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useDataStore, useUIStore } from "@/store"
import { Doctor } from "@/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Trash2, Edit3, Star, X } from "lucide-react"

export default function AdminDoctorsPage() {
  const { doctors, addDoctor, updateDoctor, deleteDoctor } = useDataStore()
  const { showToast } = useUIStore()
  const [search, setSearch] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null)
  const [form, setForm] = useState({ name: "", email: "", phone: "", specialty: "", experience: "", consultationFee: "", clinic: "", location: "" })

  const filtered = doctors.filter((d) => d.name.includes(search) || d.specialty.includes(search))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingDoctor) {
      updateDoctor(editingDoctor.id, {
        name: form.name,
        email: form.email,
        phone: form.phone,
        specialty: form.specialty,
        experience: parseInt(form.experience),
        consultationFee: parseInt(form.consultationFee),
        clinic: form.clinic,
        location: form.location,
      })
      showToast("تم تحديث بيانات الطبيب", "success")
    } else {
      const newDoctor: Doctor = {
        id: `d${Date.now()}`,
        name: form.name,
        email: form.email,
        phone: form.phone,
        specialty: form.specialty,
        experience: parseInt(form.experience),
        education: [],
        biography: "",
        image: "https://randomuser.me/api/portraits/men/1.jpg",
        availability: [],
        consultationFee: parseInt(form.consultationFee),
        clinic: form.clinic,
        location: form.location,
        languages: ["العربية"],
        rating: 5,
        reviewCount: 0,
        isAvailable: true,
        gender: "male",
      }
      addDoctor(newDoctor)
      showToast("تم إضافة الطبيب بنجاح", "success")
    }
    setShowModal(false)
    setEditingDoctor(null)
    setForm({ name: "", email: "", phone: "", specialty: "", experience: "", consultationFee: "", clinic: "", location: "" })
  }

  const handleEdit = (doctor: Doctor) => {
    setEditingDoctor(doctor)
    setForm({
      name: doctor.name,
      email: doctor.email,
      phone: doctor.phone,
      specialty: doctor.specialty,
      experience: doctor.experience.toString(),
      consultationFee: doctor.consultationFee.toString(),
      clinic: doctor.clinic,
      location: doctor.location,
    })
    setShowModal(true)
  }

  const handleDelete = (id: string) => {
    deleteDoctor(id)
    showToast("تم حذف الطبيب", "success")
  }

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-navy-900 mb-2">إدارة الأطباء</h1>
            <p className="text-navy-500">إدارة فريق الأطباء في العيادة</p>
          </div>
          <Button onClick={() => { setEditingDoctor(null); setForm({ name: "", email: "", phone: "", specialty: "", experience: "", consultationFee: "", clinic: "", location: "" }); setShowModal(true); }}>
            <Plus className="w-5 h-5 ml-2" />
            إضافة طبيب
          </Button>
        </div>
      </motion.div>

      <Card className="p-6 mb-6">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث باسم الطبيب أو التخصص..."
            className="w-full pr-10 px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-900 focus:outline-none focus:ring-2 focus:ring-medical-500"
          />
        </div>
      </Card>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((doctor, i) => (
          <motion.div key={doctor.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <img src={doctor.image} alt={doctor.name} className="w-16 h-16 rounded-2xl object-cover" />
                <div className="flex-1">
                  <h3 className="font-bold text-navy-900">{doctor.name}</h3>
                  <p className="text-sm text-medical-600">{doctor.specialty}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-4 h-4 text-warning-500 fill-warning-500" />
                    <span className="text-sm">{doctor.rating}</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" onClick={() => handleEdit(doctor)}><Edit3 className="w-4 h-4" /></Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(doctor.id)}><Trash2 className="w-4 h-4 text-danger-600" /></Button>
                </div>
              </div>
              <div className="space-y-2 text-sm text-navy-600">
                <p>{doctor.experience} سنة خبرة</p>
                <p>{doctor.clinic} - {doctor.location}</p>
                <p>{doctor.consultationFee} ج.م</p>
              </div>
              <Badge variant={doctor.isAvailable ? "success" : "danger"} className="mt-3">
                {doctor.isAvailable ? "متاح" : "غير متاح"}
              </Badge>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-navy-900">
                  {editingDoctor ? "تعديل طبيب" : "إضافة طبيب جديد"}
                </h2>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-navy-50 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input label="الاسم" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                <Input label="البريد الإلكتروني" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                <Input label="الهاتف" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                <Input label="التخصص" value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })} required />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="سنوات الخبرة" type="number" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} required />
                  <Input label="رسوم الاستشارة" type="number" value={form.consultationFee} onChange={(e) => setForm({ ...form, consultationFee: e.target.value })} required />
                </div>
                <Input label="العيادة" value={form.clinic} onChange={(e) => setForm({ ...form, clinic: e.target.value })} required />
                <Input label="الموقع" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required />
                <Button type="submit" className="w-full">
                  {editingDoctor ? "حفظ التغييرات" : "إضافة الطبيب"}
                </Button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
