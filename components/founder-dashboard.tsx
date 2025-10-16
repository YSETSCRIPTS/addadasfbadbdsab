"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Key, Copy, Check, Sparkles, Users, Activity, TrendingUp, Clock, Shield } from "lucide-react"

interface FounderDashboardProps {
  userKey: string | null
  onBackToChoice: () => void
}

interface GeneratedKey {
  key: string
  type: "free" | "pro"
  generatedAt: string
  expiresAt: string | null
}

export default function FounderDashboard({ userKey, onBackToChoice }: FounderDashboardProps) {
  const [selectedKeyType, setSelectedKeyType] = useState<"free" | "pro">("free")
  const [generatedKeys, setGeneratedKeys] = useState<GeneratedKey[]>([])
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const generateKey = async () => {
    setIsGenerating(true)

    // Simulate key generation
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const prefix = selectedKeyType === "free" ? "FREE" : "PRO"
    const randomPart = Math.random().toString(36).substring(2, 10).toUpperCase()
    const newKey = `${prefix}-${randomPart}`

    const now = new Date()
    const expiresAt = selectedKeyType === "free" ? new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString() : null

    const generatedKey: GeneratedKey = {
      key: newKey,
      type: selectedKeyType,
      generatedAt: now.toISOString(),
      expiresAt,
    }

    setGeneratedKeys([generatedKey, ...generatedKeys])
    setIsGenerating(false)
  }

  const copyToClipboard = (key: string) => {
    navigator.clipboard.writeText(key)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  const stats = [
    { label: "Total Users", value: "1,247", icon: Users, color: "text-[#2962ff]", bg: "bg-[#2962ff]/10" },
    { label: "Active Sessions", value: "342", icon: Activity, color: "text-[#22c55e]", bg: "bg-[#22c55e]/10" },
    {
      label: "Keys Generated",
      value: generatedKeys.length.toString(),
      icon: Key,
      color: "text-[#f7931a]",
      bg: "bg-[#f7931a]/10",
    },
    { label: "Platform Uptime", value: "99.9%", icon: TrendingUp, color: "text-[#8b5cf6]", bg: "bg-[#8b5cf6]/10" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#131722] to-[#0a0e1a]">
      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-[#1e222d]/80 backdrop-blur-xl border-b border-[#2a2e39] sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBackToChoice} className="text-[#d1d4dc] hover:bg-[#2a2e39]">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div className="h-6 w-px bg-[#2a2e39]" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#f7931a] to-[#f7931a]/70 rounded-lg flex items-center justify-center">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <div>
                <h1 className="text-white font-semibold">Founder Dashboard</h1>
                <p className="text-xs text-[#787b86]">Admin Control Panel</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-[#131722] px-3 py-1.5 rounded-lg border border-[#2a2e39]">
            <div className="w-2 h-2 bg-[#22c55e] rounded-full animate-pulse" />
            <span className="text-sm text-[#d1d4dc]">Online</span>
          </div>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            >
              <Card className="bg-[#1e222d] border-[#2a2e39] p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <motion.div
                    animate={{ rotate: [0, 5, 0, -5, 0] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  >
                    <Sparkles className="h-4 w-4 text-[#787b86]" />
                  </motion.div>
                </div>
                <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-[#787b86]">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Key Generator */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <Card className="bg-[#1e222d] border-[#2a2e39] p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-[#2962ff] to-[#1e53e5] rounded-lg flex items-center justify-center">
                  <Key className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Key Generator</h2>
                  <p className="text-sm text-[#787b86]">Generate access keys for users</p>
                </div>
              </div>

              {/* Key Type Selection */}
              <div className="mb-6">
                <label className="text-sm text-[#d1d4dc] font-medium mb-3 block">Select Key Type</label>
                <div className="grid grid-cols-2 gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedKeyType("free")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedKeyType === "free"
                        ? "border-[#2962ff] bg-[#2962ff]/10"
                        : "border-[#2a2e39] bg-[#131722] hover:border-[#2a2e39]/60"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          selectedKeyType === "free" ? "bg-[#2962ff]" : "bg-[#2a2e39]"
                        }`}
                      >
                        <Clock className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-left">
                        <p className="text-white font-semibold">Free Key</p>
                        <p className="text-xs text-[#787b86]">24 hours access</p>
                      </div>
                    </div>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedKeyType("pro")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedKeyType === "pro"
                        ? "border-[#f7931a] bg-[#f7931a]/10"
                        : "border-[#2a2e39] bg-[#131722] hover:border-[#2a2e39]/60"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          selectedKeyType === "pro" ? "bg-[#f7931a]" : "bg-[#2a2e39]"
                        }`}
                      >
                        <Sparkles className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-left">
                        <p className="text-white font-semibold">Pro Key</p>
                        <p className="text-xs text-[#787b86]">Unlimited access</p>
                      </div>
                    </div>
                  </motion.button>
                </div>
              </div>

              {/* Generate Button */}
              <Button
                onClick={generateKey}
                disabled={isGenerating}
                className="w-full h-12 bg-gradient-to-r from-[#2962ff] to-[#1e53e5] hover:from-[#1e53e5] hover:to-[#2962ff] text-white font-semibold"
              >
                {isGenerating ? (
                  <motion.div className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                    <span>Generating Key...</span>
                  </motion.div>
                ) : (
                  <span>Generate {selectedKeyType === "free" ? "Free" : "Pro"} Key</span>
                )}
              </Button>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
            <Card className="bg-[#1e222d] border-[#2a2e39] p-6">
              <h3 className="text-lg font-bold text-white mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { action: "User logged in", time: "2m ago", color: "bg-[#22c55e]" },
                  { action: "Key generated", time: "5m ago", color: "bg-[#2962ff]" },
                  { action: "Signal triggered", time: "12m ago", color: "bg-[#f7931a]" },
                  { action: "User registered", time: "18m ago", color: "bg-[#8b5cf6]" },
                ].map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-3 p-3 bg-[#131722] rounded-lg"
                  >
                    <div className={`w-2 h-2 ${activity.color} rounded-full`} />
                    <div className="flex-1">
                      <p className="text-sm text-[#d1d4dc]">{activity.action}</p>
                      <p className="text-xs text-[#787b86]">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Generated Keys List */}
        {generatedKeys.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6"
          >
            <Card className="bg-[#1e222d] border-[#2a2e39] p-6">
              <h3 className="text-lg font-bold text-white mb-4">Generated Keys</h3>
              <div className="space-y-3">
                <AnimatePresence>
                  {generatedKeys.map((keyData, index) => (
                    <motion.div
                      key={keyData.key}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="bg-[#131722] border border-[#2a2e39] rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span
                              className={`px-2 py-1 rounded text-xs font-semibold ${
                                keyData.type === "free"
                                  ? "bg-[#2962ff]/20 text-[#2962ff]"
                                  : "bg-[#f7931a]/20 text-[#f7931a]"
                              }`}
                            >
                              {keyData.type.toUpperCase()}
                            </span>
                            <span className="text-sm text-[#787b86]">
                              Generated {new Date(keyData.generatedAt).toLocaleTimeString()}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <code className="text-white font-mono text-sm bg-[#0a0e1a] px-3 py-1 rounded">
                              {keyData.key}
                            </code>
                            {keyData.expiresAt && (
                              <span className="text-xs text-[#787b86]">
                                Expires: {new Date(keyData.expiresAt).toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(keyData.key)}
                          className="text-[#d1d4dc] hover:bg-[#2a2e39]"
                        >
                          {copiedKey === keyData.key ? (
                            <Check className="h-4 w-4 text-[#22c55e]" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}
