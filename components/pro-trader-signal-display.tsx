"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Zap, Target, Timer } from "lucide-react"

interface ProTraderSignal {
  minute: number
  direction: "UP" | "DOWN"
  confidence: number
  entryTime: string
  expiryTime: string
  primaryStrategy: string
  confluences: string[]
  strength: "WEAK" | "MODERATE" | "STRONG" | "VERY_STRONG" | "ELITE"
  riskReward: number
  recommendedTimeframe: "10s" | "15s" | "30s" | "1M"
  timeframeReason: string
  strategies: any
}

interface ProTraderAnalysis {
  signals: ProTraderSignal[]
}

interface ProTraderSignalDisplayProps {
  analysisResult: ProTraderAnalysis | null
  isAnalyzing: boolean
}

export default function ProTraderSignalDisplay({ analysisResult, isAnalyzing }: ProTraderSignalDisplayProps) {
  if (isAnalyzing) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="bg-[#1e222d] border-[#2a2e39]">
          <CardHeader className="border-b border-[#2a2e39]">
            <CardTitle className="text-white text-base font-semibold flex items-center gap-2 font-sans">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="rounded-full h-4 w-4 border-2 border-[#2962ff] border-t-transparent"
              />
              Analyzing Chart
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="text-center py-4">
              <p className="text-[#787b86] text-sm font-sans">Processing chart data...</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  if (!analysisResult) {
    return (
      <Card className="bg-[#1e222d] border-[#2a2e39]">
        <CardHeader className="border-b border-[#2a2e39]">
          <CardTitle className="text-white text-base font-semibold font-sans">Signal</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <div className="text-center space-y-4 py-8">
            <div className="p-4 bg-[#131722] rounded-full w-16 h-16 mx-auto flex items-center justify-center">
              <Target className="h-8 w-8 text-[#787b86]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-white font-sans">No Signal Yet</h3>
              <p className="text-[#787b86] text-sm font-sans">Upload a chart to receive trading signal</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const { signals } = analysisResult

  const signal = signals[0]

  if (!signal) {
    return null
  }

  return (
    <Card className="bg-[#1e222d] border-[#2a2e39] hover:border-[#363a45] transition-colors">
      <CardHeader className="border-b border-[#2a2e39] p-3">
        <div className="flex items-center justify-between">
          <span className="text-white text-sm font-semibold font-sans">Trading Signal</span>
          <Badge
            variant="default"
            className={`text-xs font-sans ${
              signal.strength === "ELITE"
                ? "bg-[#2962ff]"
                : signal.strength === "VERY_STRONG"
                  ? "bg-[#9c27b0]"
                  : "bg-[#787b86]"
            }`}
          >
            {signal.strength}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-3 space-y-3">
        {/* Signal Direction */}
        <div className="text-center space-y-2">
          <Badge
            variant={signal.direction === "UP" ? "default" : "destructive"}
            className={`text-base px-4 py-1 font-sans ${
              signal.direction === "UP" ? "bg-[#4ade80] hover:bg-[#4ade80]" : "bg-[#ef5350] hover:bg-[#ef5350]"
            }`}
          >
            {signal.direction === "UP" ? (
              <>
                <TrendingUp className="h-4 w-4 mr-1" />
                CALL
              </>
            ) : (
              <>
                <TrendingDown className="h-4 w-4 mr-1" />
                PUT
              </>
            )}
          </Badge>

          <div className="space-y-1">
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#787b86] font-sans">Confidence</span>
              <span className="text-white font-semibold font-sans">{signal.confidence}%</span>
            </div>
            <Progress value={signal.confidence} className="h-2" />
          </div>
        </div>

        {/* Recommended Timeframe */}
        <div className="bg-gradient-to-r from-[#2962ff]/20 to-[#2962ff]/10 border border-[#2962ff]/30 rounded p-3 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Timer className="h-4 w-4 text-[#2962ff]" />
              <span className="text-white text-sm font-semibold font-sans">Recommended Timeframe</span>
            </div>
            <Badge className="bg-[#2962ff] hover:bg-[#2962ff] text-white font-bold text-base px-3 py-1 font-sans">
              {signal.recommendedTimeframe}
            </Badge>
          </div>
          <div className="text-xs text-[#d1d4dc] leading-relaxed font-sans">{signal.timeframeReason}</div>
        </div>

        {/* Primary Strategy */}
        <div className="space-y-1">
          <span className="text-[#787b86] text-xs font-sans">Primary Strategy</span>
          <div className="bg-[#131722] p-2 rounded border border-[#2a2e39]">
            <div className="text-[#d1d4dc] text-sm font-sans">{signal.primaryStrategy}</div>
          </div>
        </div>

        {/* Confluences */}
        {signal.confluences.length > 0 && (
          <div className="space-y-1">
            <span className="text-[#787b86] text-xs font-sans">Confluences ({signal.confluences.length})</span>
            <div className="space-y-1">
              {signal.confluences.slice(0, 3).map((confluence, index) => (
                <div
                  key={index}
                  className="bg-[#131722] p-1.5 rounded text-xs text-[#787b86] border border-[#2a2e39] font-sans"
                >
                  <Zap className="h-3 w-3 inline mr-1 text-[#2962ff]" />
                  {confluence}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Risk Reward */}
        <div className="p-2 bg-[#131722] rounded border border-[#2a2e39]">
          <div className="flex justify-between items-center text-sm">
            <span className="text-[#787b86] font-sans">Risk:Reward</span>
            <span className={`font-semibold font-sans ${signal.riskReward >= 2 ? "text-[#26a69a]" : "text-[#f7931a]"}`}>
              1:{signal.riskReward}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
