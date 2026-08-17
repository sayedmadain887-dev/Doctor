"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useUIStore } from "@/store"
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from "lucide-react"

export default function ContactPage() {
  const { showToast } = useUIStore()
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      showToast("تم إرسال رسالتك بنجاح!", "success")
      setForm({ name: "", email: "", phone: "", message: "" })
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-3xl font-bold text-navy-900 mb-4">تواصل معنا</h1>
          <p className="text-navy-600">نحن هنا لمساعدتك. لا تتردد في التواصل معنا</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-4">
            {[
              { icon: Phone, title: "الهاتف", value: "01001234567" },
              { icon: Mail, title: "البريد الإلكتروني", value: "info@clinic.com" },
              { icon: MapPin, title: "العنوان", value: "المعادي، القاهرة، مصر" },
              { icon: Clock, title: "ساعات العمل", value: "السبت - الخميس: 9ص - 9م" },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-medical-50 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6 text-medical-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-navy-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-navy-500">{item.value}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-2">
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <MessageSquare className="w-6 h-6 text-medical-600" />
                <h2 className="text-xl font-bold text-navy-900">أرسل لنا رسالة</h2>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input label="الاسم" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  <Input label="البريد الإلكتروني" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <Input label="رقم الهاتف" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1.5">الرسالة</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-white text-navy-900 placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent resize-none"
                    required
                  />
                </div>
                <Button type="submit" isLoading={isLoading}>
                  <Send className="w-5 h-5 ml-2" />
                  إرسال الرسالة
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-8">
          <Card className="overflow-hidden">
            <div className="h-80 bg-navy-100 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-navy-300 mx-auto mb-3" />
                <p className="text-navy-500">موقع العيادة على الخريطة</p>
                <p className="text-sm text-navy-400">المعادي، القاهرة، مصر</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
