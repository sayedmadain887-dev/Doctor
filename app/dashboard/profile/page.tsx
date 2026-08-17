"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useAuthStore, useUIStore } from "@/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { User, Camera, Save } from "lucide-react"

export default function ProfilePage() {
  const { user, updateProfile } = useAuthStore()
  const { showToast } = useUIStore()
  const [form, setForm] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    phone: user?.phone || "",
    childName: user?.childName || "",
    childAge: user?.childAge?.toString() || "",
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      updateProfile({
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        childName: form.childName,
        childAge: parseInt(form.childAge) || 0,
      })
      showToast("تم تحديث الملف الشخصي بنجاح", "success")
      setIsLoading(false)
    }, 800)
  }

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-navy-900 mb-2">الملف الشخصي</h1>
        <p className="text-navy-500 mb-8">إدارة بياناتك الشخصية</p>
      </motion.div>

      <Card className="p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4">
            <div className="w-24 h-24 bg-medical-100 rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-medical-600" />
            </div>
            <button className="absolute bottom-0 left-0 w-8 h-8 bg-medical-600 text-white rounded-full flex items-center justify-center hover:bg-medical-700 transition-colors">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <h2 className="text-xl font-bold text-navy-900">{user?.fullName}</h2>
          <p className="text-navy-500">{user?.email}</p>
        </div>

        <form onSubmit={handleSave} className="space-y-4 max-w-2xl mx-auto">
          <div className="grid md:grid-cols-2 gap-4">
            <Input label="الاسم الكامل" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
            <Input label="البريد الإلكتروني" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <Input label="رقم الهاتف" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <div className="grid md:grid-cols-2 gap-4">
            <Input label="اسم الطفل" value={form.childName} onChange={(e) => setForm({ ...form, childName: e.target.value })} />
            <Input label="عمر الطفل" type="number" value={form.childAge} onChange={(e) => setForm({ ...form, childAge: e.target.value })} />
          </div>
          <div className="pt-4">
            <Button type="submit" isLoading={isLoading}>
              <Save className="w-5 h-5 ml-2" />
              حفظ التغييرات
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
