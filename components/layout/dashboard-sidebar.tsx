"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { useAuthStore, useUIStore } from "@/store"
import {
  LayoutDashboard,
  CalendarDays,
  CalendarPlus,
  Users,
  FileText,
  Bell,
  MessageSquare,
  UserCircle,
  Settings,
  LogOut,
  Menu,
  X,
  Stethoscope,
} from "lucide-react"
import { cn } from "@/lib/utils"

const sidebarLinks = [
  { href: "/dashboard", label: "نظرة عامة", icon: LayoutDashboard },
  { href: "/dashboard/appointments", label: "مواعيدي", icon: CalendarDays },
  { href: "/booking", label: "حجز موعد", icon: CalendarPlus },
  { href: "/doctors", label: "الأطباء", icon: Users },
  { href: "/dashboard/records", label: "السجلات الطبية", icon: FileText },
  { href: "/dashboard/notifications", label: "الإشعارات", icon: Bell },
  { href: "/dashboard/messages", label: "الرسائل", icon: MessageSquare },
  { href: "/dashboard/profile", label: "الملف الشخصي", icon: UserCircle },
  { href: "/dashboard/settings", label: "الإعدادات", icon: Settings },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const { sidebarOpen, toggleSidebar } = useUIStore()
  const { logout } = useAuthStore()

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 80 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={cn(
          "fixed right-0 top-0 h-screen bg-white border-l border-navy-100 z-50 flex flex-col overflow-hidden",
          !sidebarOpen && "items-center"
        )}
      >
        {/* Logo */}
        <div className="h-20 flex items-center justify-center border-b border-navy-100 px-4">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-medical-600 rounded-xl flex items-center justify-center shrink-0">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            {sidebarOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-bold text-navy-900 whitespace-nowrap"
              >
                لوحة التحكم
              </motion.span>
            )}
          </Link>
        </div>

        {/* Toggle Button */}
        <button
          onClick={toggleSidebar}
          className="absolute left-4 top-6 w-8 h-8 bg-navy-100 rounded-lg flex items-center justify-center hover:bg-navy-200 transition-colors"
        >
          {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group",
                  isActive
                    ? "bg-medical-50 text-medical-700"
                    : "text-navy-600 hover:bg-navy-50 hover:text-navy-900",
                  !sidebarOpen && "justify-center px-2"
                )}
              >
                <link.icon className={cn("w-5 h-5 shrink-0", isActive && "text-medical-600")} />
                {sidebarOpen && (
                  <span className="text-sm font-medium whitespace-nowrap">{link.label}</span>
                )}
                {isActive && sidebarOpen && (
                  <motion.div
                    layoutId="sidebar-indicator"
                    className="absolute right-0 w-1 h-8 bg-medical-600 rounded-l-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-navy-100">
          <button
            onClick={logout}
            className={cn(
              "flex items-center gap-3 px-3 py-3 rounded-xl text-danger-600 hover:bg-danger-50 transition-colors w-full",
              !sidebarOpen && "justify-center"
            )}
          >
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span className="text-sm font-medium">تسجيل الخروج</span>}
          </button>
        </div>
      </motion.aside>
    </>
  )
}
