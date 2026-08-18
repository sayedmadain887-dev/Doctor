"use client"

import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface ButtonProps {
  children?: React.ReactNode
  className?: string
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger"
  size?: "sm" | "md" | "lg"
  isLoading?: boolean
  disabled?: boolean
  type?: "button" | "submit" | "reset"
  onClick?: React.MouseEventHandler<HTMLButtonElement>
}
export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled,
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-medical-600 text-white hover:bg-medical-700 shadow-sm",
    secondary: "bg-navy-800 text-white hover:bg-navy-900 shadow-sm",
    outline: "border-2 border-medical-600 text-medical-600 hover:bg-medical-50",
    ghost: "text-navy-700 hover:bg-navy-50",
    danger: "bg-danger-500 text-white hover:bg-danger-600 shadow-sm",
  }

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-8 py-3 text-lg",
  }

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      whileHover={{ scale: 1.02 }}
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin ml-2" />
      ) : null}
      {children}
    </motion.button>
  )
}
