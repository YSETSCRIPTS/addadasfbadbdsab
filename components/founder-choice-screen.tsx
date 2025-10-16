"use client"

import { motion } from "framer-motion"
import { BarChart3, Settings, ArrowRight } from "lucide-react"

interface FounderChoiceScreenProps {
  onChoice: (choice: "dashboard" | "trading") => void
}

export default function FounderChoiceScreen({ onChoice }: FounderChoiceScreenProps) {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#0a0e1a] via-[#131722] to-[#0a0e1a] flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-px bg-[#2962ff]"
            initial={{
              x: typeof window !== "undefined" ? Math.random() * window.innerWidth : Math.random() * 1920,
              y: typeof window !== "undefined" ? Math.random() * window.innerHeight : Math.random() * 1080,
              scale: 0,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-6xl px-6">
        {/* Title */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#f7931a]/20 to-[#f7931a]/10 border border-[#f7931a]/30 rounded-full px-4 py-2 mb-4"
          >
            <div className="w-2 h-2 bg-[#f7931a] rounded-full animate-pulse" />
            <span className="text-[#f7931a] text-sm font-semibold">FOUNDER ACCESS</span>
          </motion.div>
          <h1 className="text-4xl font-bold text-white mb-2">Welcome, Founder</h1>
          <p className="text-[#787b86] text-lg">Choose your destination</p>
        </motion.div>

        {/* 3D Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Founder Dashboard Card */}
          <motion.div
            initial={{ opacity: 0, x: -50, rotateY: -15 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{
              scale: 1.05,
              rotateY: 5,
              z: 50,
              transition: { duration: 0.3 },
            }}
            onClick={() => onChoice("dashboard")}
            className="cursor-pointer group"
            style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
          >
            <div className="relative bg-gradient-to-br from-[#1e222d] to-[#131722] border-2 border-[#f7931a]/30 rounded-2xl p-8 h-80 overflow-hidden shadow-2xl transition-all duration-300 group-hover:shadow-[#f7931a]/20 group-hover:border-[#f7931a]/50">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#f7931a]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Icon */}
              <motion.div
                className="relative z-10 w-16 h-16 bg-gradient-to-br from-[#f7931a] to-[#f7931a]/70 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-[#f7931a]/30"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Settings className="h-8 w-8 text-white" />
              </motion.div>

              {/* Content */}
              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-white mb-3">Founder Dashboard</h2>
                <p className="text-[#787b86] mb-6 leading-relaxed">
                  Access admin controls, generate access keys, manage users, and monitor platform analytics.
                </p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-[#d1d4dc]">
                    <div className="w-1.5 h-1.5 bg-[#f7931a] rounded-full" />
                    <span>Key Generation System</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#d1d4dc]">
                    <div className="w-1.5 h-1.5 bg-[#f7931a] rounded-full" />
                    <span>User Management</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#d1d4dc]">
                    <div className="w-1.5 h-1.5 bg-[#f7931a] rounded-full" />
                    <span>Platform Analytics</span>
                  </div>
                </div>

                <motion.div
                  className="flex items-center gap-2 text-[#f7931a] font-semibold"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                >
                  <span>Enter Dashboard</span>
                  <ArrowRight className="h-5 w-5" />
                </motion.div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-[#f7931a]/10 rounded-full blur-3xl" />
            </div>
          </motion.div>

          {/* Trading Platform Card */}
          <motion.div
            initial={{ opacity: 0, x: 50, rotateY: 15 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{
              scale: 1.05,
              rotateY: -5,
              z: 50,
              transition: { duration: 0.3 },
            }}
            onClick={() => onChoice("trading")}
            className="cursor-pointer group"
            style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
          >
            <div className="relative bg-gradient-to-br from-[#1e222d] to-[#131722] border-2 border-[#2962ff]/30 rounded-2xl p-8 h-80 overflow-hidden shadow-2xl transition-all duration-300 group-hover:shadow-[#2962ff]/20 group-hover:border-[#2962ff]/50">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#2962ff]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Icon */}
              <motion.div
                className="relative z-10 w-16 h-16 bg-gradient-to-br from-[#2962ff] to-[#1e53e5] rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-[#2962ff]/30"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <BarChart3 className="h-8 w-8 text-white" />
              </motion.div>

              {/* Content */}
              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-white mb-3">Trading Platform</h2>
                <p className="text-[#787b86] mb-6 leading-relaxed">
                  Access the full trading platform with advanced analytics, signals, and professional tools.
                </p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-[#d1d4dc]">
                    <div className="w-1.5 h-1.5 bg-[#2962ff] rounded-full" />
                    <span>17+ Trading Strategies</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#d1d4dc]">
                    <div className="w-1.5 h-1.5 bg-[#2962ff] rounded-full" />
                    <span>Real-time Signals</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#d1d4dc]">
                    <div className="w-1.5 h-1.5 bg-[#2962ff] rounded-full" />
                    <span>Advanced Analytics</span>
                  </div>
                </div>

                <motion.div
                  className="flex items-center gap-2 text-[#2962ff] font-semibold"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                >
                  <span>Start Trading</span>
                  <ArrowRight className="h-5 w-5" />
                </motion.div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-[#2962ff]/10 rounded-full blur-3xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
