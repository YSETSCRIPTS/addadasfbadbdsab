"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Clock, Target, Zap, BarChart3 } from "lucide-react"

interface MinuteSignal {
  minute: number
  direction: "UP" | "DOWN"
  confidence: number
  entryTime: string
  expiryTime: string
  strategy: string
  strength: "WEAK" | "MODERATE" | "STRONG"
  indicators: {
    rsi: number
    macd: number
    pattern: string
    support: number
    resistance: number
  }
}

interface AnalysisResult {
  signals: MinuteSignal[]
  chartData: any[]
  analysisTime: string
  detectedPair: string
  timeframe: string
  marketCondition: "TRENDING" | "RANGING" | "VOLATILE"
  overallBias: "BULLISH" | "BEARISH" | "NEUTRAL"
}

interface MultiSignalDisplayProps {
  analysisResult: AnalysisResult | null
  isAnalyzing: boolean
}

export default function MultiSignalDisplay({ analysisResult, isAnalyzing }: MultiSignalDisplayProps) {
  if (isAnalyzing) {
    return (
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-400" />
            Generating Signals...
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="text-center text-slate-300">
              <p>AI is analyzing your chart and generating</p>
              <p className="font-semibold text-blue-400">5 separate 1-minute signals</p>
            </div>
            <div className="space-y-2">
              {[1, 2, 3, 4, 5].map((minute) => (
                <div key={minute} className="flex items-center gap-3 p-3 bg-slate-700/30 rounded-lg">
                  <div className="animate-pulse w-4 h-4 bg-slate-600 rounded" />
                  <span className="text-slate-400">Minute {minute} signal...</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!analysisResult) {
    return (
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Target className="h-5 w-5 text-blue-400" />
            5-Minute Signals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center space-y-4 py-8">
            <div className="p-4 bg-slate-700/30 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
              <BarChart3 className="h-8 w-8 text-slate-400" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-white">Upload Chart to Get Signals</h3>
              <p className="text-slate-400 text-sm">
                Upload your trading chart screenshot to receive 5 separate 1-minute trading signals
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const { signals } = analysisResult

  return (
    <div className="space-y-6">
      {/* Overall Signal Summary */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Zap className="h-5 w-5 text-yellow-400" />
            5-Minute Signal Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Signal Distribution */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-green-900/30 border border-green-600/50 rounded-lg">
                <div className="text-2xl font-bold text-green-400">
                  {signals.filter((s) => s.direction === "UP").length}
                </div>
                <div className="text-xs text-green-300">UP Signals</div>
              </div>
              <div className="text-center p-3 bg-red-900/30 border border-red-600/50 rounded-lg">
                <div className="text-2xl font-bold text-red-400">
                  {signals.filter((s) => s.direction === "DOWN").length}
                </div>
                <div className="text-xs text-red-300">DOWN Signals</div>
              </div>
            </div>

            {/* Average Confidence */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-300 text-sm">Average Confidence</span>
                <span className="text-white font-semibold">
                  {Math.round(signals.reduce((sum, s) => sum + s.confidence, 0) / signals.length)}%
                </span>
              </div>
              <Progress value={signals.reduce((sum, s) => sum + s.confidence, 0) / signals.length} className="h-2" />
            </div>

            {/* Strong Signals Count */}
            <div className="text-center text-sm">
              <span className="text-slate-400">Strong Signals: </span>
              <span className="text-yellow-400 font-semibold">
                {signals.filter((s) => s.strength === "STRONG").length}/5
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Individual Minute Signals */}
      {signals.map((signal) => (
        <Card key={signal.minute} className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-sm font-bold">
                  {signal.minute}
                </div>
                Minute {signal.minute} Signal
              </CardTitle>
              <Badge
                variant={signal.strength === "STRONG" ? "default" : "secondary"}
                className={`${
                  signal.strength === "STRONG"
                    ? "bg-yellow-600 hover:bg-yellow-700"
                    : signal.strength === "MODERATE"
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-slate-600 hover:bg-slate-700"
                }`}
              >
                {signal.strength}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Signal Direction */}
            <div className="text-center space-y-2">
              <Badge
                variant={signal.direction === "UP" ? "default" : "destructive"}
                className={`text-lg px-4 py-2 ${
                  signal.direction === "UP" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {signal.direction === "UP" ? (
                  <>
                    <TrendingUp className="h-4 w-4 mr-1" />
                    CALL (UP)
                  </>
                ) : (
                  <>
                    <TrendingDown className="h-4 w-4 mr-1" />
                    PUT (DOWN)
                  </>
                )}
              </Badge>
            </div>

            {/* Confidence */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-300 text-sm">Confidence Level</span>
                <span className="text-white font-semibold">{signal.confidence}%</span>
              </div>
              <Progress value={signal.confidence} className="h-2" />
            </div>

            {/* Timing */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-slate-300 text-sm">
                  <Clock className="h-3 w-3" />
                  Entry Time
                </div>
                <div className="font-mono text-green-400 text-sm">{signal.entryTime}</div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1 text-slate-300 text-sm">
                  <Clock className="h-3 w-3" />
                  Expiry Time
                </div>
                <div className="font-mono text-red-400 text-sm">{signal.expiryTime}</div>
              </div>
            </div>

            {/* Strategy */}
            <div className="space-y-2">
              <span className="text-slate-300 text-sm">Strategy</span>
              <div className="bg-slate-700/50 p-2 rounded text-white text-sm">{signal.strategy}</div>
            </div>

            {/* Technical Indicators */}
            <div className="space-y-3">
              <span className="text-slate-300 text-sm">Technical Analysis</span>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-700/30 p-2 rounded">
                  <div className="text-slate-400">RSI</div>
                  <div className="text-white font-mono">{signal.indicators.rsi.toFixed(1)}</div>
                  <div
                    className={`text-xs ${
                      signal.indicators.rsi < 30
                        ? "text-green-400"
                        : signal.indicators.rsi > 70
                          ? "text-red-400"
                          : "text-yellow-400"
                    }`}
                  >
                    {signal.indicators.rsi < 30 ? "Oversold" : signal.indicators.rsi > 70 ? "Overbought" : "Neutral"}
                  </div>
                </div>

                <div className="bg-slate-700/30 p-2 rounded">
                  <div className="text-slate-400">MACD</div>
                  <div className="text-white font-mono">{(signal.indicators.macd * 1000).toFixed(2)}</div>
                  <div className={`text-xs ${signal.indicators.macd > 0 ? "text-green-400" : "text-red-400"}`}>
                    {signal.indicators.macd > 0 ? "Bullish" : "Bearish"}
                  </div>
                </div>

                <div className="bg-slate-700/30 p-2 rounded">
                  <div className="text-slate-400">Pattern</div>
                  <div className="text-white text-xs">{signal.indicators.pattern}</div>
                </div>

                <div className="bg-slate-700/30 p-2 rounded">
                  <div className="text-slate-400">S/R Levels</div>
                  <div className="text-white font-mono text-xs">S: {signal.indicators.support.toFixed(4)}</div>
                  <div className="text-white font-mono text-xs">R: {signal.indicators.resistance.toFixed(4)}</div>
                </div>
              </div>
            </div>

            {/* Risk Warning */}
            <div className="mt-4 p-2 bg-yellow-900/30 border border-yellow-600/50 rounded text-xs text-yellow-200">
              <strong>Minute {signal.minute}:</strong> This signal is based on AI analysis of your uploaded chart.
              Market conditions can change rapidly. Use proper risk management.
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Trading Tips */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white text-sm">💡 Multi-Signal Trading Tips</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs text-slate-300">
          <div className="flex items-start gap-2">
            <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
            <span>Focus on STRONG signals with high confidence (80%+)</span>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
            <span>Consider the overall bias when multiple signals align</span>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
            <span>Wait for entry time confirmation before placing trades</span>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
            <span>Never risk more than 2-5% of your account per signal</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
