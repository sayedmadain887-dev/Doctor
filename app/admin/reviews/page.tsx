"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useDataStore, useUIStore } from "@/store"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getStatusColor, getStatusLabel } from "@/lib/utils"
import { Star, CheckCircle, EyeOff, Trash2 } from "lucide-react"

export default function AdminReviewsPage() {
  const { reviews, updateReview, deleteReview } = useDataStore()
  const { showToast } = useUIStore()
  const [filter, setFilter] = useState("all")

  const filtered = reviews.filter((r) => filter === "all" || r.status === filter)

  const handleApprove = (id: string) => {
    updateReview(id, { status: "approved" })
    showToast("تم اعتماد التقييم", "success")
  }

  const handleHide = (id: string) => {
    updateReview(id, { status: "hidden" })
    showToast("تم إخفاء التقييم", "success")
  }

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-navy-900 mb-2">إدارة التقييمات</h1>
        <p className="text-navy-500 mb-8">مراجعة وإدارة تقييمات المرضى</p>
      </motion.div>

      <div className="flex gap-2 mb-6">
        {["all", "pending", "approved", "hidden"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              filter === f ? "bg-medical-600 text-white" : "bg-white text-navy-600 border border-navy-200"
            }`}
          >
            {f === "all" ? "الكل" : f === "pending" ? "معلق" : f === "approved" ? "معتمد" : "مخفي"}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((review, i) => (
          <motion.div key={review.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-medical-100 rounded-full flex items-center justify-center">
                    <Star className="w-5 h-5 text-medical-600" />
                  </div>
                  <div>
                    <p className="font-bold text-navy-900">{review.patientName}</p>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} className={`w-4 h-4 ${j < review.rating ? "text-warning-500 fill-warning-500" : "text-navy-200"}`} />
                      ))}
                    </div>
                  </div>
                </div>
                <Badge className={getStatusColor(review.status)}>{getStatusLabel(review.status)}</Badge>
              </div>
              <p className="text-navy-600 mb-4">{review.comment}</p>
              <div className="flex gap-2">
                {review.status === "pending" && (
                  <Button size="sm" onClick={() => handleApprove(review.id)}>
                    <CheckCircle className="w-4 h-4 ml-1" />
                    اعتماد
                  </Button>
                )}
                {review.status === "approved" && (
                  <Button variant="outline" size="sm" onClick={() => handleHide(review.id)}>
                    <EyeOff className="w-4 h-4 ml-1" />
                    إخفاء
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={() => { deleteReview(review.id); showToast("تم حذف التقييم", "success"); }}>
                  <Trash2 className="w-4 h-4 text-danger-600" />
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
