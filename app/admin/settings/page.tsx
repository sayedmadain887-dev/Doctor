"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useUIStore } from "@/store"
import { Building2, Settings, Bell, Shield, Palette, Save } from "lucide-react"

export default function AdminSettingsPage() {
  const { showToast } = useUIStore()

  const handleSave = () => {
    showToast("تم حفظ الإعدادات", "success")
  }

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-navy-900 mb-2">إعدادات الإدارة</h1>
        <p className="text-navy-500 mb-8">إدارة إعدادات العيادة والنظام</p>
      </motion.div>

      <div className="space-y-6 max-w-3xl">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <Building2 className="w-6 h-6 text-medical-600" />
            <h2 className="text-lg font-bold text-navy-900">معلومات العيادة</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <Input label="اسم العيادة" defaultValue="عيادة النخبة" />
            <Input label="البريد الإلكتروني" type="email" defaultValue="info@clinic.com" />
            <Input label="رقم الهاتف" defaultValue="01001234567" />
            <Input label="العنوان" defaultValue="المعادي، القاهرة، مصر" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <Settings className="w-6 h-6 text-medical-600" />
            <h2 className="text-lg font-bold text-navy-900">إعدادات المواعيد</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <Input label="مدة الموعد الافتراضية (دقيقة)" type="number" defaultValue="30" />
            <Input label="وقت الإلغاء المسموح (ساعة)" type="number" defaultValue="24" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-6 h-6 text-medical-600" />
            <h2 className="text-lg font-bold text-navy-900">إعدادات الإشعارات</h2>
          </div>
          <div className="space-y-4">
            {["إشعارات البريد الإلكتروني", "إشعارات الرسائل النصية", "تذكير المواعيد", "إشعارات النظام"].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-navy-50 last:border-0">
                <span className="text-navy-700">{item}</span>
                <button className="w-10 h-5 bg-medical-600 rounded-full relative">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 left-0.5" />
                </button>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex justify-end">
          <Button onClick={handleSave}>
            <Save className="w-5 h-5 ml-2" />
            حفظ الإعدادات
          </Button>
        </div>
      </div>
    </div>
  )
}
