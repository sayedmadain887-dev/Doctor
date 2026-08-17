"use client"

import { useUIStore } from "@/store"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle, XCircle, AlertTriangle, Info, X } from "lucide-react"
import { useEffect } from "react"

export function Toast() {
  const { toast, hideToast } = useUIStore()

  useEffect(() => {
    if (toast?.show) {
      const timer = setTimeout(() => hideToast(), 4000)
      return () => clearTimeout(timer)
    }
  }, [toast, hideToast])

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-success-500" />,
    error: <XCircle className="w-5 h-5 text-danger-500" />,
    warning: <AlertTriangle className="w-5 h-5 text-warning-500" />,
    info: <Info className="w-5 h-5 text-medical-500" />,
  }

  const styles = {
    success: "border-success-200 bg-success-50",
    error: "border-danger-200 bg-danger-50",
    warning: "border-warning-200 bg-warning-50",
    info: "border-medical-200 bg-medical-50",
  }

  return (
    <AnimatePresence>
      {toast?.show && (
        <motion.div
          initial={{ opacity: 0, y: -50, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: -50, x: "-50%" }}
          className={`fixed top-6 left-1/2 z-[100] flex items-center gap-3 px-6 py-4 rounded-2xl border shadow-lg ${styles[toast.type]}`}
        >
          {icons[toast.type]}
          <span className="text-sm font-medium text-navy-800">{toast.message}</span>
          <button onClick={hideToast} className="mr-2 text-navy-400 hover:text-navy-600">
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
