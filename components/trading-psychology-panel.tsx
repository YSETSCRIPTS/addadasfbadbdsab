"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Brain } from "lucide-react"

interface TradingPsychologyPanelProps {
  analysisResult: any
  dailyStats: any
}

export default function TradingPsychologyPanel({ analysisResult, dailyStats }: TradingPsychologyPanelProps) {
  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Brain className="h-5 w-5 text-purple-400" />
          Trading Psychology
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Daily Performance */}
        <div className="space-y-3">
          <h4 className="text-slate-300 font-semibold">Daily Performance</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <span className="text-slate-400 text-sm">Trades Today</span>
              <div className="text-white font-bold">{dailyStats.tradesCount}/5</div>
              <Progress value={(dailyStats.tradesCount / 5) * 100} className="h-2" />
            </div>

            <div className="space-y-1">
              <span className="text-slate-400 text-sm">Win Rate</span>
              <div
                className={`font-bold ${dailyStats.winRate >= 70 ? "text-green-400" : dailyStats.winRate >= 50 ? "text-yellow-400" : "text-red-400"}`}
              >
                {dailyStats.winRate}%
              </div>
            </div>
          </div>
        </div>

        {/* Market Sentiment */}
        {analysisResult?.signals?.[0]?.tradingPsychology && (
          <div className="space-y-3">
            <h4 className="text-slate-300 font-semibold">Market Psychology</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">Market Sentiment</span>
                <span
                  className={`font-semibold ${
                    analysisResult.signals[0].tradingPsychology.marketSentiment === "GREED"
                      ? "text-red-400"
                      : analysisResult.signals[0].tradingPsychology.marketSentiment === "FEAR"
                        ? "text-yellow-400"
                        : "text-green-400"
                  }`}
                >
                  {analysisResult.signals[0].tradingPsychology.marketSentiment}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">Volatility Stress</span>
                <span className="text-white font-semibold">
                  {analysisResult.signals[0].tradingPsychology.volatilityStress.toFixed(1)}%
                </span>
              </div>
              <Progress value={analysisResult.signals[0].tradingPsychology.volatilityStress} className="h-2" />
            </div>
          </div>
        )}

        {/* Trading Rules */}
        <div className="space-y-3">
          <h4 className="text-slate-300 font-semibold">Professional Rules</h4>
          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${dailyStats.tradesCount < 3 ? "bg-green-400" : "bg-red-400"}`} />
              <span>Max 3 losses per day rule</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${!dailyStats.maxRiskReached ? "bg-green-400" : "bg-red-400"}`} />
              <span>Daily risk limit (6%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-400" />
              <span>No revenge trading</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-400" />
              <span>Focus on quality over quantity</span>
            </div>
          </div>
        </div>

        {/* Emotional State */}
        <div className="p-3 bg-purple-900/20 border border-purple-600/50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="h-4 w-4 text-purple-400" />
            <span className="text-purple-200 font-semibold text-sm">Emotional Control</span>
          </div>
          <div className="text-xs text-purple-100">
            Stay disciplined. Trade only when conditions are optimal. Remember: Professional traders focus on process,
            not profits.
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
