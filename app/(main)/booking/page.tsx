"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { useAuthStore, useDataStore, useBookingStore, useUIStore } from "@/store"
import { mockDoctors, mockServices } from "@/data/mock"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { generateBookingId } from "@/lib/utils"
import { ChevronLeft, ChevronRight, CheckCircle, Calendar, Clock, User, Stethoscope, FileText, Star, MapPin } from "lucide-react"

export default function BookingPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const { addAppointment } = useDataStore()
  const { bookingStep, bookingData, setBookingStep, setBookingData, resetBooking } = useBookingStore()
  const { showToast } = useUIStore()

  const [formData, setFormData] = useState({
    fullName: user?.fullName || "",
    childName: user?.childName || "",
    childAge: user?.childAge?.toString() || "",
    phone: user?.phone || "",
    email: user?.email || "",
    notes: "",
  })

  const steps = [
    { number: 1, title: "اختيار الطبيب", icon: User },
    { number: 2, title: "اختيار الخدمة", icon: Stethoscope },
    { number: 3, title: "التاريخ", icon: Calendar },
    { number: 4, title: "الوقت", icon: Clock },
    { number: 5, title: "البيانات", icon: FileText },
    { number: 6, title: "التأكيد", icon: CheckCircle },
  ]

  const selectedDoctor = mockDoctors.find((d) => d.id === bookingData.doctorId)
  const selectedService = mockServices.find((s) => s.id === bookingData.serviceId)

  const handleNext = () => {
    if (bookingStep < 6) setBookingStep(bookingStep + 1)
  }

  const handleBack = () => {
    if (bookingStep > 1) setBookingStep(bookingStep - 1)
  }

  const handleConfirm = () => {
    const appointment = {
      id: `a${Date.now()}`,
      bookingId: generateBookingId(),
      patientId: user?.id || "guest",
      patientName: formData.fullName,
      doctorId: bookingData.doctorId!,
      doctorName: selectedDoctor?.name || "",
      serviceId: bookingData.serviceId!,
      serviceName: selectedService?.name || "",
      date: bookingData.date!,
      time: bookingData.time!,
      status: "upcoming" as const,
      childName: formData.childName,
      childAge: parseInt(formData.childAge) || 0,
      phone: formData.phone,
      email: formData.email,
      notes: formData.notes,
      createdAt: new Date().toISOString(),
      paymentStatus: "pending" as const,
    }
    addAppointment(appointment)
    showToast("تم حجز الموعد بنجاح!", "success")
    setTimeout(() => {
      resetBooking()
      router.push("/dashboard/appointments")
    }, 2000)
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-soft-gray">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold text-navy-900 mb-4">يجب تسجيل الدخول أولاً</h1>
          <Button onClick={() => router.push("/login")}>تسجيل الدخول</Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-3xl font-bold text-navy-900 mb-2">حجز موعد جديد</h1>
          <p className="text-navy-500">اتبع الخطوات التالية لحجز موعدك</p>
        </motion.div>

        {/* Steps */}
        <div className="flex items-center justify-between mb-10 overflow-x-auto pb-4">
          {steps.map((step, i) => (
            <div key={step.number} className="flex items-center">
              <div className={`flex flex-col items-center ${i < steps.length - 1 ? "mr-4 lg:mr-8" : ""}`}>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-2 transition-colors ${
                  bookingStep >= step.number ? "bg-medical-600 text-white" : "bg-navy-100 text-navy-400"
                }`}>
                  <step.icon className="w-5 h-5" />
                </div>
                <span className={`text-xs font-medium whitespace-nowrap ${bookingStep >= step.number ? "text-medical-600" : "text-navy-400"}`}>
                  {step.title}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`w-8 lg:w-16 h-0.5 mb-6 mr-2 ${bookingStep > step.number ? "bg-medical-600" : "bg-navy-200"}`} />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={bookingStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <Card className="p-8">
              {/* Step 1: Choose Doctor */}
              {bookingStep === 1 && (
                <div>
                  <h2 className="text-xl font-bold text-navy-900 mb-6">اختر طبيبك</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {mockDoctors.map((doctor) => (
                      <button
                        key={doctor.id}
                        onClick={() => { setBookingData({ doctorId: doctor.id }); handleNext(); }}
                        className={`flex items-center gap-4 p-4 rounded-xl border-2 text-right transition-all ${
                          bookingData.doctorId === doctor.id ? "border-medical-600 bg-medical-50" : "border-navy-100 hover:border-medical-300"
                        }`}
                      >
                        <img src={doctor.image} alt={doctor.name} className="w-16 h-16 rounded-xl object-cover" />
                        <div className="flex-1">
                          <h3 className="font-bold text-navy-900">{doctor.name}</h3>
                          <p className="text-sm text-medical-600">{doctor.specialty}</p>
                          <div className="flex items-center gap-1 mt-1">
                            <Star className="w-4 h-4 text-warning-500 fill-warning-500" />
                            <span className="text-sm">{doctor.rating}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Choose Service */}
              {bookingStep === 2 && (
                <div>
                  <h2 className="text-xl font-bold text-navy-900 mb-6">اختر الخدمة</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {mockServices.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => { setBookingData({ serviceId: service.id }); handleNext(); }}
                        className={`p-4 rounded-xl border-2 text-right transition-all ${
                          bookingData.serviceId === service.id ? "border-medical-600 bg-medical-50" : "border-navy-100 hover:border-medical-300"
                        }`}
                      >
                        <h3 className="font-bold text-navy-900">{service.name}</h3>
                        <p className="text-sm text-navy-500 mt-1">{service.description}</p>
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-medical-600 font-bold">{service.price} ج.م</span>
                          <span className="text-sm text-navy-400">{service.duration} دقيقة</span>
                        </div>
                      </button>
                    ))}
                  </div>
                  <Button variant="outline" className="mt-6" onClick={handleBack}>
                    <ChevronRight className="w-4 h-4 mr-2" />
                    السابق
                  </Button>
                </div>
              )}

              {/* Step 3: Choose Date */}
              {bookingStep === 3 && selectedDoctor && (
                <div>
                  <h2 className="text-xl font-bold text-navy-900 mb-6">اختر التاريخ</h2>
                  <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                    {selectedDoctor.availability.map((a) => (
                      <button
                        key={a.day}
                        onClick={() => { setBookingData({ date: a.day }); handleNext(); }}
                        className={`p-4 rounded-xl border-2 text-center transition-all ${
                          bookingData.date === a.day ? "border-medical-600 bg-medical-50 text-medical-700" : "border-navy-100 hover:border-medical-300"
                        }`}
                      >
                        <Calendar className="w-6 h-6 mx-auto mb-2" />
                        <span className="font-medium">{a.day}</span>
                      </button>
                    ))}
                  </div>
                  <Button variant="outline" className="mt-6" onClick={handleBack}>
                    <ChevronRight className="w-4 h-4 mr-2" />
                    السابق
                  </Button>
                </div>
              )}

              {/* Step 4: Choose Time */}
              {bookingStep === 4 && selectedDoctor && (
                <div>
                  <h2 className="text-xl font-bold text-navy-900 mb-6">اختر الوقت</h2>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                    {selectedDoctor.availability.find((a) => a.day === bookingData.date)?.slots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => { setBookingData({ time: slot }); handleNext(); }}
                        className={`p-3 rounded-xl border-2 text-center transition-all ${
                          bookingData.time === slot ? "border-medical-600 bg-medical-50 text-medical-700" : "border-navy-100 hover:border-medical-300"
                        }`}
                      >
                        <Clock className="w-5 h-5 mx-auto mb-1" />
                        <span className="text-sm font-medium">{slot}</span>
                      </button>
                    ))}
                  </div>
                  <Button variant="outline" className="mt-6" onClick={handleBack}>
                    <ChevronRight className="w-4 h-4 mr-2" />
                    السابق
                  </Button>
                </div>
              )}

              {/* Step 5: Patient Info */}
              {bookingStep === 5 && (
                <div>
                  <h2 className="text-xl font-bold text-navy-900 mb-6">بيانات المريض</h2>
                  <div className="space-y-4 max-w-xl">
                    <Input label="الاسم الكامل" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} required />
                    <div className="grid grid-cols-2 gap-4">
                      <Input label="اسم الطفل" value={formData.childName} onChange={(e) => setFormData({ ...formData, childName: e.target.value })} />
                      <Input label="عمر الطفل" type="number" value={formData.childAge} onChange={(e) => setFormData({ ...formData, childAge: e.target.value })} />
                    </div>
                    <Input label="رقم الهاتف" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
                    <Input label="البريد الإلكتروني" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">ملاحظات</label>
                      <textarea value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} rows={3} className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-white focus:outline-none focus:ring-2 focus:ring-medical-500 resize-none" />
                    </div>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <Button variant="outline" onClick={handleBack}>
                      <ChevronRight className="w-4 h-4 mr-2" />
                      السابق
                    </Button>
                    <Button onClick={handleNext}>التالي <ChevronLeft className="w-4 h-4 mr-2" /></Button>
                  </div>
                </div>
              )}

              {/* Step 6: Confirmation */}
              {bookingStep === 6 && (
                <div className="text-center">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-success-600" />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-navy-900 mb-2">تم تأكيد الحجز!</h2>
                  <p className="text-navy-500 mb-8">تم حجز موعدك بنجاح</p>

                  <Card className="p-6 max-w-md mx-auto mb-8 text-right">
                    <div className="space-y-3">
                      <div className="flex justify-between"><span className="text-navy-500">رقم الحجز:</span><span className="font-bold text-navy-900">{generateBookingId()}</span></div>
                      <div className="flex justify-between"><span className="text-navy-500">الطبيب:</span><span className="font-bold text-navy-900">{selectedDoctor?.name}</span></div>
                      <div className="flex justify-between"><span className="text-navy-500">الخدمة:</span><span className="font-bold text-navy-900">{selectedService?.name}</span></div>
                      <div className="flex justify-between"><span className="text-navy-500">التاريخ:</span><span className="font-bold text-navy-900">{bookingData.date}</span></div>
                      <div className="flex justify-between"><span className="text-navy-500">الوقت:</span><span className="font-bold text-navy-900">{bookingData.time}</span></div>
                      <div className="flex justify-between"><span className="text-navy-500">المريض:</span><span className="font-bold text-navy-900">{formData.fullName}</span></div>
                    </div>
                  </Card>

                  <Button onClick={handleConfirm}>تأكيد الحجز</Button>
                </div>
              )}
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
