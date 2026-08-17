export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-soft-gray">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-medical-200 border-t-medical-600 rounded-full animate-spin" />
        <p className="text-navy-500 text-sm">جاري التحميل...</p>
      </div>
    </div>
  )
}
