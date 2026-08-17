"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { useUIStore } from "@/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { KeyRound, ArrowLeft, CheckCircle, Mail, Lock } from "lucide-react"

export default function ForgotPasswordPage() {
  const { showToast } = useUIStore()
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState("")
  const [code, setCode] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      showToast("تم إرسال رمز التحقق إلى بريدك", "success")
      setStep(2)
      setIsLoading(false)
    }, 1000)
  }

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      if (code === "123456") {
        showToast("تم التحقق من الرمز", "success")
        setStep(3)
      } else {
        showToast("الرمز غير صحيح. جرب: 123456", "error")
      }
      setIsLoading(false)
    }, 800)
  }

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      showToast("تم تغيير كلمة المرور بنجاح", "success")
      setStep(4)
      setIsLoading(false)
    }, 1000)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
      <Card className="p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-medical-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <KeyRound className="w-8 h-8 text-medical-600" />
          </div>
          <h1 className="text-2xl font-bold text-navy-900 mb-2">استعادة كلمة المرور</h1>
          <p className="text-navy-500">اتبع الخطوات لاستعادة حسابك</p>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.form key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} onSubmit={handleSendCode} className="space-y-4">
              <Input label="البريد الإلكتروني" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@email.com" required />
              <Button type="submit" className="w-full" isLoading={isLoading}>
                <Mail className="w-5 h-5 ml-2" />
                إرسال رمز التحقق
              </Button>
            </motion.form>
          )}

          {step === 2 && (
            <motion.form key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} onSubmit={handleVerify} className="space-y-4">
              <p className="text-sm text-navy-600 mb-4">أدخل رمز التحقق المرسل إلى {email} (جرب: 123456)</p>
              <Input label="رمز التحقق" value={code} onChange={(e) => setCode(e.target.value)} placeholder="000000" maxLength={6} required />
              <Button type="submit" className="w-full" isLoading={isLoading}>
                <CheckCircle className="w-5 h-5 ml-2" />
                التحقق
              </Button>
              <button type="button" onClick={() => setStep(1)} className="text-sm text-medical-600 hover:underline w-full text-center">
                إعادة إرسال الرمز
              </button>
            </motion.form>
          )}

          {step === 3 && (
            <motion.form key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} onSubmit={handleReset} className="space-y-4">
              <Input label="كلمة المرور الجديدة" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
              <Button type="submit" className="w-full" isLoading={isLoading}>
                <Lock className="w-5 h-5 ml-2" />
                تغيير كلمة المرور
              </Button>
            </motion.form>
          )}

          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-success-600" />
              </div>
              <h2 className="text-xl font-bold text-navy-900 mb-2">تم بنجاح!</h2>
              <p className="text-navy-500 mb-6">تم تغيير كلمة المرور بنجاح</p>
              <Link href="/login">
                <Button>
                  <ArrowLeft className="w-5 h-5 ml-2" />
                  تسجيل الدخول
                </Button>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  )
}
