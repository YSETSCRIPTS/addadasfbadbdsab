"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, X, ChevronRight, Lightbulb } from "lucide-react"
import { strategyExplanations, tradingTips } from "@/lib/educational-content"

interface EducationCenterProps {
  onClose: () => void
}

export default function EducationCenter({ onClose }: EducationCenterProps) {
  const [selectedStrategy, setSelectedStrategy] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<"strategies" | "tips">("strategies")

  const strategy = selectedStrategy ? strategyExplanations[selectedStrategy] : null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#1e222d] border border-[#2a2e39] rounded-lg max-w-4xl w-full max-h-[85vh] overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between p-4 border-b border-[#2a2e39]">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-[#2962ff]" />
            <h2 className="text-lg font-semibold text-white">Education Center</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="text-[#787b86] hover:text-white">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex border-b border-[#2a2e39]">
          <button
            onClick={() => {
              setActiveTab("strategies")
              setSelectedStrategy(null)
            }}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === "strategies"
                ? "text-[#2962ff] border-b-2 border-[#2962ff]"
                : "text-[#787b86] hover:text-white"
            }`}
          >
            Trading Strategies
          </button>
          <button
            onClick={() => {
              setActiveTab("tips")
              setSelectedStrategy(null)
            }}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === "tips" ? "text-[#2962ff] border-b-2 border-[#2962ff]" : "text-[#787b86] hover:text-white"
            }`}
          >
            Trading Tips
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {activeTab === "strategies" && !selectedStrategy && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {Object.entries(strategyExplanations).map(([key, strat]) => (
                <Card
                  key={key}
                  className="bg-[#131722] border-[#2a2e39] p-4 cursor-pointer hover:border-[#2962ff] transition-colors"
                  onClick={() => setSelectedStrategy(key)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-white">{strat.name}</h3>
                    <ChevronRight className="h-5 w-5 text-[#787b86]" />
                  </div>
                  <p className="text-sm text-[#787b86] line-clamp-2">{strat.description}</p>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "strategies" && strategy && (
            <div className="space-y-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedStrategy(null)}
                className="text-[#2962ff] hover:bg-[#2962ff]/20"
              >
                ← Back to Strategies
              </Button>

              <Card className="bg-[#131722] border-[#2a2e39] p-6">
                <h2 className="text-2xl font-bold text-white mb-4">{strategy.name}</h2>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-[#2962ff] mb-2">Description</h3>
                    <p className="text-[#d1d4dc]">{strategy.description}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#2962ff] mb-2">How It Works</h3>
                    <p className="text-[#d1d4dc]">{strategy.howItWorks}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#2962ff] mb-2">Best Used When</h3>
                    <p className="text-[#d1d4dc]">{strategy.bestUsedWhen}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-[#4ade80]/10 border border-[#4ade80]/30 rounded p-3">
                      <h4 className="text-sm font-semibold text-[#4ade80] mb-2">Bullish Signal</h4>
                      <p className="text-sm text-[#d1d4dc]">{strategy.signals.bullish}</p>
                    </div>
                    <div className="bg-[#ef5350]/10 border border-[#ef5350]/30 rounded p-3">
                      <h4 className="text-sm font-semibold text-[#ef5350] mb-2">Bearish Signal</h4>
                      <p className="text-sm text-[#d1d4dc]">{strategy.signals.bearish}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#2962ff] mb-2">Pro Tips</h3>
                    <ul className="space-y-2">
                      {strategy.tips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-2 text-[#d1d4dc]">
                          <span className="text-[#2962ff] mt-1">•</span>
                          <span className="text-sm">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {activeTab === "tips" && (
            <div className="space-y-4">
              {tradingTips.map((section) => (
                <Card key={section.category} className="bg-[#131722] border-[#2a2e39] p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="h-5 w-5 text-[#f7931a]" />
                    <h3 className="font-semibold text-white">{section.category}</h3>
                  </div>
                  <ul className="space-y-2">
                    {section.tips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-2 text-[#d1d4dc]">
                        <Badge variant="outline" className="border-[#2a2e39] text-[#787b86] mt-0.5">
                          {index + 1}
                        </Badge>
                        <span className="text-sm">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
