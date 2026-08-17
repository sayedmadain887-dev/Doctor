import type { Metadata } from "next"
import { Cairo } from "next/font/google"
import "./globals.css"

const cairo = Cairo({ 
  subsets: ["arabic"],
  variable: "--font-cairo",
  display: "swap",
})

export const metadata: Metadata = {
  title: "عيادة النخبة - رعاية طبية متخصصة للأطفال",
  description: "منصة طبية متخصصة في طب الأطفال وحجز مواعيد الأطباء",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="font-sans antialiased bg-soft-gray text-navy-900">
        {children}
      </body>
    </html>
  )
}
