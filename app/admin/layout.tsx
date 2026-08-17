"use client"

// import { AdminSidebar } from "@/components/layout/admin-sidebar"
import { useUIStore } from "@/store"
import { cn } from "@/lib/utils"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { sidebarOpen } = useUIStore()

  return (
    <div className="min-h-screen bg-soft-gray">
      {/* <AdminSidebar /> */}
      <main className={cn("transition-all duration-300 min-h-screen", sidebarOpen ? "mr-[280px]" : "mr-[80px]")}>
        <div className="p-6 lg:p-8">{children}</div>
      </main>
    </div>
  )
}
