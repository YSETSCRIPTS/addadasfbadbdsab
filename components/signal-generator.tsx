"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Target, Clock, Zap, AlertCircle } from "lucide-react"

interface TradingSignal {
  direction: "UP" | "DOWN"
  confidence: number
  entryTime: string
  expiryTime: string
  strategy: string
  indicators: {
    rsi: number
    macd: number
    sma: number
    ema: number
  }
}

interface SignalGeneratorProps {
  onGenerate: () => void
  isGenerating: boolean
  signal: TradingSignal | null
}

export default function SignalGenerator({ onGenerate, isGenerating, signal }: SignalGeneratorProps) {
  return (
    <div className="space-y-6">
      {/* Generate Signal Button */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Target className="h-5 w-5 text-blue-400" />
            Signal Generator
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            onClick={onGenerate}
            disabled={isGenerating}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3"
            size="lg"
          >
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Analyzing Market...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4 mr-2" />
                Generate Trading Signal
              </>
            )}
          </Button>

          <div className="mt-4 p-3 bg-yellow-900/30 border border-yellow-600/50 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-yellow-400 mt-0.5 flex-shrink-0" />
              <div className="text-xs text-yellow-200">
                <p className="font-semibold mb-1">Educational Tool Only</p>
                <p>This generates simulated signals for learning purposes. Real trading involves significant risk.</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Signal */}
      {signal && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              {signal.direction === "UP" ? (
                <TrendingUp className="h-5 w-5 text-green-400" />
              ) : (
                <TrendingDown className="h-5 w-5 text-red-400" />
              )}
              Trading Signal
            </CardTitle>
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
                {signal.direction === "UP" ? "↗ CALL (UP)" : "↘ PUT (DOWN)"}
              </Badge>

              <div className="text-2xl font-bold text-white">1 Minute Expiry</div>
            </div>

            {/* Confidence */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Confidence Level</span>
                <span className="text-white font-semibold">{signal.confidence}%</span>
              </div>
              <Progress value={signal.confidence} className="h-2" />
              <div className="text-xs text-slate-400 text-center">Based on multiple technical indicators</div>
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
              <span className="text-slate-300 text-sm">Primary Strategy</span>
              <div className="bg-slate-700/50 p-2 rounded text-white text-sm">{signal.strategy}</div>
            </div>

            {/* Indicator Values */}
            <div className="space-y-3">
              <span className="text-slate-300 text-sm">Supporting Indicators</span>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-700/30 p-2 rounded">
                  <div className="text-slate-400">RSI</div>
                  <div className="text-white font-mono">{signal.indicators.rsi.toFixed(1)}</div>
                </div>

                <div className="bg-slate-700/30 p-2 rounded">
                  <div className="text-slate-400">MACD</div>
                  <div className="text-white font-mono">{(signal.indicators.macd * 1000).toFixed(2)}</div>
                </div>

                <div className="bg-slate-700/30 p-2 rounded">
                  <div className="text-slate-400">SMA</div>
                  <div className="text-white font-mono">{signal.indicators.sma.toFixed(4)}</div>
                </div>

                <div className="bg-slate-700/30 p-2 rounded">
                  <div className="text-slate-400">EMA</div>
                  <div className="text-white font-mono">{signal.indicators.ema.toFixed(4)}</div>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-4 p-2 bg-red-900/30 border border-red-600/50 rounded text-xs text-red-200">
              <strong>Disclaimer:</strong> This is a simulated signal for educational purposes. Real market conditions
              may vary significantly. Always do your own research.
            </div>
          </CardContent>
        </Card>
      )}

      {/* Trading Tips */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white text-sm">Trading Tips</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs text-slate-300">
          <div className="flex items-start gap-2">
            <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
            <span>Wait for multiple indicators to align before entering trades</span>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
            <span>Consider market volatility and news events</span>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
            <span>Practice with demo accounts before real trading</span>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
            <span>Never risk more than you can afford to lose</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
