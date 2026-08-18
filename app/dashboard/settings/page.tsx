"use client"

import { motion } from "framer-motion"
import { useUIStore } from "@/store"
import { Card } from "@/components/ui/card"
import { Bell, Moon, Globe, Shield, Palette } from "lucide-react"

export default function SettingsPage() {
  const { theme, setTheme } = useUIStore()

  const settings = [
    {
      title: "إعدادات الحساب",
      items: [
        { icon: Bell, label: "الإشعارات", desc: "إدارة إعدادات الإشعارات", toggle: true },
        { icon: Globe, label: "اللغة", desc: "العربية", value: "العربية" },
      ],
    },
    {
      title: "المظهر",
      items: [
        { icon: Moon, label: "الوضع الداكن", desc: "تفعيل الوضع الداكن", toggle: true, checked: theme === "dark" },
        { icon: Palette, label: "الألوان", desc: "أزرق طبي", value: "أزرق طبي" },
      ],
    },
    {
      title: "الأمان",
      items: [
        { icon: Shield, label: "المصادقة الثنائية", desc: "تفعيل المصادقة الثنائية", toggle: true },
      ],
    },
  ]

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-navy-900 mb-2">الإعدادات</h1>
        <p className="text-navy-500 mb-8">تخصيص تجربتك في الموقع</p>
      </motion.div>

      <div className="space-y-6">
        {settings.map((section, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Card className="p-6">
              <h2 className="text-lg font-bold text-navy-900 mb-4">{section.title}</h2>
              <div className="space-y-4">
                {section.items.map((item, j) => (
                  <div key={j} className="flex items-center justify-between py-3 border-b border-navy-50 last:border-0">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-medical-50 rounded-xl flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-medical-600" />
                      </div>
                      <div>
                        <p className="font-medium text-navy-900">{item.label}</p>
                        <p className="text-sm text-navy-500">{item.desc}</p>
                      </div>
                    </div>
                    {"toggle" in item ? (
                      <button
                        onClick={() => item.label === "الوضع الداكن" && setTheme(theme === "dark" ? "light" : "dark")}
                 className={`w-12 h-6 rounded-full transition-colors relative ${
          ("checked" in item && item.checked) ? "bg-medical-600" : "bg-navy-200"
                }`}                        
                      >
                        <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${
                        (  "checked" in item && item.checked) ? "left-0.5" : "right-0.5"
                        }`} />
                      </button>
                    ) : (
                      <span className="text-sm text-navy-500">{item.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
