"use client";
import { clsx } from "clsx";
import { motion } from "framer-motion";
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  hoverable?: boolean
  delay?: number
}

export function Card({ children, className, hoverable = false, delay = 0, ...props }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={clsx(
        "rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 shadow-lg backdrop-blur-sm",
        hoverable && "transition-all duration-200 hover:border-neutral-700 hover:bg-neutral-900/80",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}
