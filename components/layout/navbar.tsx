"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { useAuthStore } from "@/store"
import { Button } from "@/components/ui/button"
import {
  Menu,
  X,
  Stethoscope,
  Home,
  Users,
  Briefcase,
  HelpCircle,
  Info,
  Phone,
  LogIn,
  CalendarPlus,
  ChevronDown,
  LogOut,
  User,
  LayoutDashboard,
  Shield,
} from "lucide-react"

const navLinks = [
  { href: "/", label: "الرئيسية", icon: Home },
  { href: "/doctors", label: "الأطباء", icon: Users },
  { href: "/services", label: "الخدمات", icon: Briefcase },
  { href: "/faq", label: "كيف يعمل", icon: HelpCircle },
  { href: "/about", label: "من نحن", icon: Info },
  { href: "/contact", label: "تواصل معنا", icon: Phone },
]

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const { user, isAuthenticated, logout } = useAuthStore()
  const pathname = usePathname()

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 right-0 left-0 z-50 bg-white/90 backdrop-blur-md border-b border-navy-100 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
              className="w-10 h-10 bg-medical-600 rounded-xl flex items-center justify-center"
            >
              <Stethoscope className="w-6 h-6 text-white" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-navy-900 leading-tight">عيادة النخبة</span>
              <span className="text-xs text-navy-500">رعاية طبية متخصصة</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-medical-700 bg-medical-50"
                      : "text-navy-600 hover:text-medical-600 hover:bg-navy-50"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 right-4 left-4 h-0.5 bg-medical-600 rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-navy-50 transition-colors"
                >
                  <div className="w-9 h-9 bg-medical-100 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-medical-600" />
                  </div>
                  <span className="text-sm font-medium text-navy-700">{user?.fullName}</span>
                  <ChevronDown className={`w-4 h-4 text-navy-400 transition-transform ${profileOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl border border-navy-100 shadow-lg overflow-hidden"
                    >
                      <div className="p-2">
                        <Link
                          href={user?.role === "admin" ? "/admin" : "/dashboard"}
                          className="flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 hover:bg-navy-50 transition-colors"
                          onClick={() => setProfileOpen(false)}
                        >
                          {user?.role === "admin" ? (
                            <Shield className="w-5 h-5 text-medical-600" />
                          ) : (
                            <LayoutDashboard className="w-5 h-5 text-medical-600" />
                          )}
                          <span className="text-sm font-medium">
                            {user?.role === "admin" ? "لوحة الإدارة" : "لوحة التحكم"}
                          </span>
                        </Link>
                        <Link
                          href="/dashboard/profile"
                          className="flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 hover:bg-navy-50 transition-colors"
                          onClick={() => setProfileOpen(false)}
                        >
                          <User className="w-5 h-5 text-medical-600" />
                          <span className="text-sm font-medium">الملف الشخصي</span>
                        </Link>
                        <button
                          onClick={() => { logout(); setProfileOpen(false) }}
                          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-danger-600 hover:bg-danger-50 transition-colors"
                        >
                          <LogOut className="w-5 h-5" />
                          <span className="text-sm font-medium">تسجيل الخروج</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    <LogIn className="w-4 h-4 ml-2" />
                    تسجيل الدخول
                  </Button>
                </Link>
                <Link href="/booking">
                  <Button size="sm">
                    <CalendarPlus className="w-4 h-4 ml-2" />
                    احجز موعد
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl hover:bg-navy-50 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-navy-700" />
            ) : (
              <Menu className="w-6 h-6 text-navy-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-navy-100 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? "text-medical-700 bg-medical-50"
                      : "text-navy-600 hover:bg-navy-50"
                  }`}
                >
                  <link.icon className="w-5 h-5" />
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-navy-100 space-y-2">
                {isAuthenticated ? (
                  <>
                    <Link
                      href={user?.role === "admin" ? "/admin" : "/dashboard"}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 hover:bg-navy-50"
                    >
                      <LayoutDashboard className="w-5 h-5 text-medical-600" />
                      <span className="text-sm font-medium">لوحة التحكم</span>
                    </Link>
                    <button
                      onClick={() => { logout(); setMobileMenuOpen(false) }}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-danger-600 hover:bg-danger-50"
                    >
                      <LogOut className="w-5 h-5" />
                      <span className="text-sm font-medium">تسجيل الخروج</span>
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="ghost" className="w-full justify-start">
                        <LogIn className="w-5 h-5 ml-2" />
                        تسجيل الدخول
                      </Button>
                    </Link>
                    <Link href="/booking" onClick={() => setMobileMenuOpen(false)}>
                      <Button className="w-full justify-start">
                        <CalendarPlus className="w-5 h-5 ml-2" />
                        احجز موعد
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
