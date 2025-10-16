"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BarChart3, Key, Lock, Shield } from "lucide-react"

interface LoginScreenProps {
  onLogin: (key: string, keyType: "free" | "pro" | "founder") => void
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [accessKey, setAccessKey] = useState("")
  const [error, setError] = useState("")
  const [isValidating, setIsValidating] = useState(false)

  const handleLogin = async () => {
    if (!accessKey.trim()) {
      setError("Please enter an access key")
      return
    }

    setIsValidating(true)
    setError("")

    // Simulate key validation
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Check key type
    if (accessKey === "FOUNDER-777") {
      onLogin(accessKey, "founder")
    } else if (accessKey.startsWith("PRO-")) {
      onLogin(accessKey, "pro")
    } else if (accessKey.startsWith("FREE-")) {
      onLogin(accessKey, "free")
    } else {
      setError("Invalid access key. Please check your key and try again.")
      setIsValidating(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#0a0e1a] via-[#131722] to-[#0a0e1a] flex items-center justify-center">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(41, 98, 255, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 80% 80%, rgba(41, 98, 255, 0.2) 0%, transparent 50%)`,
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md px-6"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="flex justify-center mb-8"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-[#2962ff] to-[#1e53e5] rounded-2xl flex items-center justify-center shadow-lg shadow-[#2962ff]/20">
            <BarChart3 className="h-10 w-10 text-white" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-[#787b86]">Enter your access key to continue</p>
        </motion.div>

        {/* Login card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#1e222d] border border-[#2a2e39] rounded-xl p-8 shadow-2xl"
        >
          <div className="space-y-6">
            {/* Key input */}
            <div className="space-y-2">
              <label className="text-sm text-[#d1d4dc] font-medium flex items-center gap-2">
                <Key className="h-4 w-4 text-[#2962ff]" />
                Access Key
              </label>
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Enter your access key"
                  value={accessKey}
                  onChange={(e) => {
                    setAccessKey(e.target.value.toUpperCase())
                    setError("")
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                  className="bg-[#131722] border-[#2a2e39] text-white placeholder:text-[#787b86] h-12 pl-10"
                  disabled={isValidating}
                />
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#787b86]" />
              </div>
              {error && (
                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-sm text-red-400 flex items-center gap-2"
                >
                  <Shield className="h-4 w-4" />
                  {error}
                </motion.p>
              )}
            </div>

            {/* Login button */}
            <Button
              onClick={handleLogin}
              disabled={isValidating}
              className="w-full h-12 bg-gradient-to-r from-[#2962ff] to-[#1e53e5] hover:from-[#1e53e5] hover:to-[#2962ff] text-white font-semibold transition-all duration-300"
            >
              {isValidating ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                />
              ) : (
                "Access Platform"
              )}
            </Button>
          </div>

          {/* Key types info */}
          <div className="mt-6 pt-6 border-t border-[#2a2e39]">
            <p className="text-xs text-[#787b86] text-center mb-3">Key Types</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#787b86]">FREE-XXXX</span>
                <span className="text-[#d1d4dc]">24 hours access</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#787b86]">PRO-XXXX</span>
                <span className="text-[#2962ff]">Unlimited access</span>
              </div>
            </div>
          </div>

          {/* Discord link */}
          <div className="mt-6 text-center">
            <p className="text-xs text-[#787b86]">
              Don't have a key?{" "}
              <a
                href="https://discord.gg/amB2FtwsMD"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2962ff] hover:underline"
              >
                Join our Discord
              </a>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
