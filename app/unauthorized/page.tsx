"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Home, ShieldAlert } from "lucide-react"

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-soft-gray">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
        <div className="w-24 h-24 bg-danger-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <ShieldAlert className="w-12 h-12 text-danger-500" />
        </div>
        <h1 className="text-6xl font-bold text-navy-900 mb-4">403</h1>
        <h2 className="text-2xl font-bold text-navy-700 mb-2">غير مصرح</h2>
        <p className="text-navy-500 mb-8">ليس لديك صلاحية للوصول إلى هذه الصفحة</p>
        <Link href="/">
          <Button>
            <Home className="w-5 h-5 ml-2" />
            العودة للرئيسية
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}
