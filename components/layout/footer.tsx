"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Stethoscope, Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from "lucide-react"

const footerLinks = {
  clinic: [
    { label: "من نحن", href: "/about" },
    { label: "فريقنا الطبي", href: "/doctors" },
    { label: "خدماتنا", href: "/services" },
    { label: "تواصل معنا", href: "/contact" },
  ],
  services: [
    { label: "استشارة طب الأطفال", href: "/services/s1" },
    { label: "رعاية حديثي الولادة", href: "/services/s2" },
    { label: "التطعيمات", href: "/services/s3" },
    { label: "متابعة النمو", href: "/services/s4" },
  ],
  resources: [
    { label: "الأسئلة الشائعة", href: "/faq" },
    { label: "سياسة الخصوصية", href: "/privacy" },
    { label: "الشروط والأحكام", href: "/terms" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-medical-600 rounded-xl flex items-center justify-center">
                <Stethoscope className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold">عيادة النخبة</span>
                <span className="block text-xs text-navy-300">رعاية طبية متخصصة للأطفال</span>
              </div>
            </Link>
            <p className="text-navy-300 text-sm leading-relaxed mb-6">
              نقدم رعاية طبية متكاملة للأطفال بأحدث التقنيات الطبية وفريق من أفضل الأطباء المتخصصين.
            </p>
            <div className="flex items-center gap-3">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <motion.a
                  key={i}
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#"
                  className="w-10 h-10 bg-navy-800 rounded-xl flex items-center justify-center hover:bg-medical-600 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold mb-6">العيادة</h3>
            <ul className="space-y-3">
              {footerLinks.clinic.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-navy-300 hover:text-medical-400 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold mb-6">خدماتنا</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-navy-300 hover:text-medical-400 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-lg font-bold mb-6">تواصل معنا</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-medical-400 mt-0.5" />
                <span className="text-navy-300 text-sm">01001234567</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-medical-400 mt-0.5" />
                <span className="text-navy-300 text-sm">info@clinic.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-medical-400 mt-0.5" />
                <span className="text-navy-300 text-sm">المعادي، القاهرة، مصر</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-medical-400 mt-0.5" />
                <span className="text-navy-300 text-sm">السبت - الخميس: 9:00 ص - 9:00 م</span>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="mt-12 pt-8 border-t border-navy-800 text-center">
          <p className="text-navy-400 text-sm">
            جميع الحقوق محفوظة © {new Date().getFullYear()} عيادة النخبة
          </p>
        </div>
      </div>
    </footer>
  )
}
