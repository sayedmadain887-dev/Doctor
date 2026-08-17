"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useAuthStore, useUIStore } from "@/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Stethoscope, LogIn, User, Shield } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuthStore()
  const { showToast } = useUIStore()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      const result = login(email, password)
      if (result.success) {
        showToast(result.message, "success")
        const user = useAuthStore.getState().user
        router.push(user?.role === "admin" ? "/admin" : "/dashboard")
      } else {
        showToast(result.message, "error")
      }
      setIsLoading(false)
    }, 800)
  }

  const demoLogin = (role: "patient" | "admin") => {
    setIsLoading(true)
    setTimeout(() => {
      const creds = role === "admin" 
        ? { email: "admin@clinic.com", password: "admin123" } 
        : { email: "demo@clinic.com", password: "123456" }
      const result = login(creds.email, creds.password)
      showToast(`تسجيل دخول كـ ${role === "admin" ? "مدير" : "مريض"}`, "success")
      router.push(role === "admin" ? "/admin" : "/dashboard")
      setIsLoading(false)
    }, 500)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md"
    >
      <Card className="p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-medical-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Stethoscope className="w-8 h-8 text-medical-600" />
          </div>
          <h1 className="text-2xl font-bold text-navy-900 mb-2">تسجيل الدخول</h1>
          <p className="text-navy-500">أهلاً بك مجدداً في عيادة النخبة</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="البريد الإلكتروني"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@email.com"
            required
          />
          <Input
            label="كلمة المرور"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-navy-600">
              <input type="checkbox" className="rounded border-navy-300" />
              تذكرني
            </label>
            <Link href="/forgot-password" className="text-medical-600 hover:underline">
              نسيت كلمة المرور؟
            </Link>
          </div>
          <Button type="submit" className="w-full" isLoading={isLoading}>
            <LogIn className="w-5 h-5 ml-2" />
            تسجيل الدخول
          </Button>
        </form>

        <div className="mt-6 space-y-3">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-navy-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-navy-500">أو</span>
            </div>
          </div>
          <Button variant="outline" className="w-full" onClick={() => demoLogin("patient")} isLoading={isLoading}>
            <User className="w-4 h-4 ml-2" />
            دخول كمريض تجريبي
          </Button>
          <Button variant="outline" className="w-full" onClick={() => demoLogin("admin")} isLoading={isLoading}>
            <Shield className="w-4 h-4 ml-2" />
            دخول كمدير تجريبي
          </Button>
        </div>

        <p className="mt-6 text-center text-sm text-navy-500">
          ليس لديك حساب؈{" "}
          <Link href="/register" className="text-medical-600 font-medium hover:underline">
            سجل الآن
          </Link>
        </p>
      </Card>
    </motion.div>
  )
}
