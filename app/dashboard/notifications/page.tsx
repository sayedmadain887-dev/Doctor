"use client"

import { motion } from "framer-motion"
import { useAuthStore, useDataStore } from "@/store"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, Check, Calendar, MessageSquare, XCircle, AlertCircle } from "lucide-react"

const typeIcons = {
  appointment: Calendar,
  booking: Bell,
  cancelled: XCircle,
  message: MessageSquare,
  system: AlertCircle,
}

const typeColors = {
  appointment: "bg-medical-100 text-medical-600",
  booking: "bg-success-100 text-success-600",
  cancelled: "bg-danger-100 text-danger-600",
  message: "bg-navy-100 text-navy-600",
  system: "bg-warning-100 text-warning-600",
}

export default function NotificationsPage() {
  const { user } = useAuthStore()
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useDataStore()

  const userNotifications = notifications.filter((n) => n.userId === user?.id).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-navy-900 mb-2">الإشعارات</h1>
            <p className="text-navy-500">تابع آخر التحديثات والتنبيهات</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => markAllNotificationsAsRead(user?.id || "")}>
            <Check className="w-4 h-4 ml-1" />
            تحديد الكل كمقروء
          </Button>
        </div>
      </motion.div>

      <div className="space-y-3">
        {userNotifications.length > 0 ? (
          userNotifications.map((notif, i) => {
            const Icon = typeIcons[notif.type]
            return (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className={`p-5 transition-colors ${!notif.read ? "bg-medical-50/50 border-medical-200" : ""}`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${typeColors[notif.type]}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-navy-900">{notif.title}</h3>
                        {!notif.read && <div className="w-2 h-2 bg-medical-500 rounded-full" />}
                      </div>
                      <p className="text-sm text-navy-600">{notif.message}</p>
                      <p className="text-xs text-navy-400 mt-2">
                        {new Date(notif.createdAt).toLocaleDateString("ar-EG")}
                      </p>
                    </div>
                    {!notif.read && (
                      <Button variant="ghost" size="sm" onClick={() => markNotificationAsRead(notif.id)}>
                        <Check className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </Card>
              </motion.div>
            )
          })
        ) : (
          <Card className="p-12 text-center">
            <Bell className="w-16 h-16 text-navy-300 mx-auto mb-4" />
            <p className="text-navy-500">لا توجد إشعارات</p>
          </Card>
        )}
      </div>
    </div>
  )
}
