"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { TrendingUp, Activity, BarChart3 } from "lucide-react"

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [loadingText, setLoadingText] = useState("Initializing TradieSnap")

  useEffect(() => {
    const texts = [
      "Initializing TradieSnap",
      "Loading Market Data",
      "Connecting to Trading Servers",
      "Analyzing Market Conditions",
      "Preparing Trading Strategies",
      "Ready to Trade",
    ]

    let currentIndex = 0
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 2
        if (next >= 100) {
          clearInterval(progressInterval)
          setTimeout(onComplete, 500)
          return 100
        }
        return next
      })
    }, 50)

    const textInterval = setInterval(() => {
      currentIndex = (currentIndex + 1) % texts.length
      setLoadingText(texts[currentIndex])
    }, 1000)

    return () => {
      clearInterval(progressInterval)
      clearInterval(textInterval)
    }
  }, [onComplete])

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#0a0e1a] via-[#131722] to-[#0a0e1a] flex items-center justify-center z-50">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(41, 98, 255, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(41, 98, 255, 0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
            animation: "gridMove 20s linear infinite",
          }}
        />
      </div>

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#2962ff] rounded-full"
          initial={{
            x: typeof window !== "undefined" ? Math.random() * window.innerWidth : Math.random() * 1920,
            y: typeof window !== "undefined" ? Math.random() * window.innerHeight : Math.random() * 1080,
            opacity: 0,
          }}
          animate={{
            y: [null, typeof window !== "undefined" ? Math.random() * window.innerHeight : Math.random() * 1080],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo with pulse animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="relative"
        >
          <motion.div
            animate={{
              boxShadow: [
                "0 0 20px rgba(41, 98, 255, 0.3)",
                "0 0 60px rgba(41, 98, 255, 0.6)",
                "0 0 20px rgba(41, 98, 255, 0.3)",
              ],
            }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="w-24 h-24 bg-gradient-to-br from-[#2962ff] to-[#1e53e5] rounded-2xl flex items-center justify-center"
          >
            <BarChart3 className="h-12 w-12 text-white" />
          </motion.div>
        </motion.div>

        {/* Brand name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-white mb-2">TradieSnap</h1>
          <p className="text-[#787b86] text-sm">Professional Trading Platform</p>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="w-80"
        >
          <div className="relative h-2 bg-[#1e222d] rounded-full overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#2962ff] to-[#1e53e5]"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="absolute inset-y-0 left-0 bg-white opacity-30"
              style={{ width: `${progress}%` }}
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />
          </div>
          <div className="flex items-center justify-between mt-3">
            <motion.p
              key={loadingText}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm text-[#d1d4dc]"
            >
              {loadingText}
            </motion.p>
            <span className="text-sm text-[#2962ff] font-mono">{progress}%</span>
          </div>
        </motion.div>

        {/* Trading indicators animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex gap-6 mt-4"
        >
          {[
            { icon: TrendingUp, label: "Market Analysis" },
            { icon: Activity, label: "Live Data" },
            { icon: BarChart3, label: "Strategies" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-10 h-10 bg-[#1e222d] rounded-lg flex items-center justify-center">
                <item.icon className="h-5 w-5 text-[#2962ff]" />
              </div>
              <span className="text-xs text-[#787b86]">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes gridMove {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(50px, 50px);
          }
        }
      `}</style>
    </div>
  )
}
