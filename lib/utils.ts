import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9)
}

export function generateBookingId(): string {
  const date = new Date()
  const year = date.getFullYear()
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, "0")
  return `BK-${year}-${random}`
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function formatTime(timeString: string): string {
  const [hours, minutes] = timeString.split(":")
  const hour = parseInt(hours)
  const ampm = hour >= 12 ? "م" : "ص"
  const hour12 = hour % 12 || 12
  return `${hour12}:${minutes} ${ampm}`
}

export function getStatusColor(status: string): string {
  switch (status) {
    case "upcoming":
    case "active":
    case "approved":
    case "paid":
      return "bg-success-100 text-success-600 border-success-200"
    case "completed":
      return "bg-medical-100 text-medical-600 border-medical-200"
    case "cancelled":
    case "inactive":
      return "bg-danger-100 text-danger-600 border-danger-200"
    case "pending":
    case "unpaid":
      return "bg-warning-100 text-warning-600 border-warning-200"
    default:
      return "bg-soft-gray text-navy-600 border-navy-200"
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case "upcoming": return "قادم"
    case "completed": return "مكتمل"
    case "cancelled": return "ملغي"
    case "pending": return "معلق"
    case "active": return "نشط"
    case "inactive": return "غير نشط"
    case "approved": return "معتمد"
    case "hidden": return "مخفي"
    case "paid": return "مدفوع"
    case "unpaid": return "غير مدفوع"
    default: return status
  }
}
