"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Clock, Target, Brain, Shield, Zap, DollarSign, BarChart3 } from "lucide-react"

interface ProfessionalSignal {
  minute: number
  direction: "UP" | "DOWN"
  confidence: number
  entryTime: string
  expiryTime: string
  primaryStrategy: string
  confluences: string[]
  strength: "WEAK" | "MODERATE" | "STRONG" | "VERY_STRONG"
  riskReward: number
  stopLoss: number
  takeProfit: number
  marketStructure: any
  technicalAnalysis: any
  volumeProfile: any
  sentimentAnalysis: any
}

interface ProfessionalAnalysis {
  signals: ProfessionalSignal[]
  overallAnalysis: any
  riskAssessment: any
}

interface AdvancedSignalDisplayProps {
  analysisResult: ProfessionalAnalysis | null
  isAnalyzing: boolean
}

export default function AdvancedSignalDisplay({ analysisResult, isAnalyzing }: AdvancedSignalDisplayProps) {
  if (isAnalyzing) {
    return (
      <Card className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-400" />
            Professional Analysis Engine
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="text-center text-slate-300">
              <p className="text-lg font-semibold">Advanced AI Processing</p>
              <p className="text-purple-400 font-bold">5 Professional Trading Signals</p>
            </div>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((minute) => (
                <div
                  key={minute}
                  className="flex items-center gap-3 p-4 bg-gradient-to-r from-slate-700/30 to-slate-600/30 rounded-lg border border-slate-600/50"
                >
                  <div className="animate-pulse w-5 h-5 bg-purple-600 rounded-full" />
                  <div className="space-y-1">
                    <span className="text-white font-semibold">Minute {minute} Professional Signal</span>
                    <div className="text-xs text-slate-400">Applying institutional strategies...</div>
                  </div>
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
            <Brain className="h-5 w-5 text-purple-400" />
            Professional Trading Signals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center space-y-6 py-8">
            <div className="p-6 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-full w-20 h-20 mx-auto flex items-center justify-center">
              <BarChart3 className="h-10 w-10 text-purple-400" />
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-white">Professional Analysis Ready</h3>
              <p className="text-slate-400 text-sm">
                Upload your chart to receive institutional-grade analysis with 5 professional trading signals
              </p>
              <div className="text-xs text-slate-500">Powered by ICT, Smart Money Concepts, and Advanced AI</div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const { signals } = analysisResult

  return (
    <div className="space-y-6">
      {/* Professional Signal Overview */}
      <Card className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-400" />
            Professional Signal Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Signal Distribution */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gradient-to-br from-green-900/30 to-green-800/20 border border-green-600/50 rounded-lg">
                <div className="text-3xl font-bold text-green-400">
                  {signals.filter((s) => s.direction === "UP").length}
                </div>
                <div className="text-xs text-green-300 font-semibold">CALL Signals</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-red-900/30 to-red-800/20 border border-red-600/50 rounded-lg">
                <div className="text-3xl font-bold text-red-400">
                  {signals.filter((s) => s.direction === "DOWN").length}
                </div>
                <div className="text-xs text-red-300 font-semibold">PUT Signals</div>
              </div>
            </div>

            {/* Professional Metrics */}
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                <div className="text-lg font-bold text-blue-400">
                  {Math.round(signals.reduce((sum, s) => sum + s.confidence, 0) / signals.length)}%
                </div>
                <div className="text-xs text-slate-400">Avg Confidence</div>
              </div>

              <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                <div className="text-lg font-bold text-purple-400">
                  {signals.filter((s) => s.strength === "VERY_STRONG" || s.strength === "STRONG").length}
                </div>
                <div className="text-xs text-slate-400">Strong Signals</div>
              </div>

              <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                <div className="text-lg font-bold text-yellow-400">
                  {(signals.reduce((sum, s) => sum + s.riskReward, 0) / signals.length).toFixed(1)}
                </div>
                <div className="text-xs text-slate-400">Avg R:R</div>
              </div>
            </div>

            {/* Overall Confidence */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-300 text-sm font-semibold">Professional Confidence</span>
                <span className="text-white font-bold">
                  {Math.round(signals.reduce((sum, s) => sum + s.confidence, 0) / signals.length)}%
                </span>
              </div>
              <Progress value={signals.reduce((sum, s) => sum + s.confidence, 0) / signals.length} className="h-3" />
              <div className="text-xs text-slate-400 text-center">
                Based on institutional-grade analysis • Maximum realistic confidence: 85%
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Individual Professional Signals */}
      {signals.map((signal) => (
        <Card key={signal.minute} className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-colors">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white flex items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                    signal.strength === "VERY_STRONG"
                      ? "bg-gradient-to-r from-purple-600 to-pink-600"
                      : signal.strength === "STRONG"
                        ? "bg-gradient-to-r from-blue-600 to-purple-600"
                        : signal.strength === "MODERATE"
                          ? "bg-gradient-to-r from-green-600 to-blue-600"
                          : "bg-gradient-to-r from-gray-600 to-slate-600"
                  }`}
                >
                  {signal.minute}
                </div>
                Professional Signal #{signal.minute}
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge
                  variant={signal.strength === "VERY_STRONG" || signal.strength === "STRONG" ? "default" : "secondary"}
                  className={`${
                    signal.strength === "VERY_STRONG"
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                      : signal.strength === "STRONG"
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        : signal.strength === "MODERATE"
                          ? "bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                          : "bg-slate-600 hover:bg-slate-700"
                  }`}
                >
                  {signal.strength.replace("_", " ")}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Signal Direction & Confidence */}
            <div className="text-center space-y-3">
              <Badge
                variant={signal.direction === "UP" ? "default" : "destructive"}
                className={`text-xl px-6 py-3 ${
                  signal.direction === "UP"
                    ? "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    : "bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700"
                }`}
              >
                {signal.direction === "UP" ? (
                  <>
                    <TrendingUp className="h-5 w-5 mr-2" />
                    CALL (UP)
                  </>
                ) : (
                  <>
                    <TrendingDown className="h-5 w-5 mr-2" />
                    PUT (DOWN)
                  </>
                )}
              </Badge>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300 text-sm">Professional Confidence</span>
                  <span className="text-white font-bold text-lg">{signal.confidence}%</span>
                </div>
                <Progress value={signal.confidence} className="h-3" />
                <div className="text-xs text-slate-400">
                  Based on {signal.confluences.length} professional confluences
                </div>
              </div>
            </div>

            {/* Risk Management */}
            <div className="grid grid-cols-3 gap-4 p-4 bg-slate-700/30 rounded-lg">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-slate-400 text-xs mb-1">
                  <DollarSign className="h-3 w-3" />
                  Entry
                </div>
                <div className="text-white font-mono text-sm">Market</div>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-red-400 text-xs mb-1">
                  <Shield className="h-3 w-3" />
                  Stop Loss
                </div>
                <div className="text-red-400 font-mono text-sm">{signal.stopLoss.toFixed(5)}</div>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-green-400 text-xs mb-1">
                  <Target className="h-3 w-3" />
                  Take Profit
                </div>
                <div className="text-green-400 font-mono text-sm">{signal.takeProfit.toFixed(5)}</div>
              </div>
            </div>

            {/* Timing */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-slate-300 text-sm">
                  <Clock className="h-3 w-3" />
                  Entry Time
                </div>
                <div className="font-mono text-green-400 text-sm bg-green-900/20 p-2 rounded">{signal.entryTime}</div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1 text-slate-300 text-sm">
                  <Clock className="h-3 w-3" />
                  Expiry Time
                </div>
                <div className="font-mono text-red-400 text-sm bg-red-900/20 p-2 rounded">{signal.expiryTime}</div>
              </div>
            </div>

            {/* Primary Strategy */}
            <div className="space-y-2">
              <span className="text-slate-300 text-sm font-semibold">Primary Strategy</span>
              <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 p-3 rounded-lg border border-purple-600/30">
                <div className="text-white font-semibold">{signal.primaryStrategy}</div>
              </div>
            </div>

            {/* Confluences */}
            <div className="space-y-3">
              <span className="text-slate-300 text-sm font-semibold">Professional Confluences</span>
              <div className="grid grid-cols-2 gap-2">
                {signal.confluences.map((confluence, index) => (
                  <div
                    key={index}
                    className="bg-slate-700/40 p-2 rounded text-xs text-slate-300 border border-slate-600/50"
                  >
                    <Zap className="h-3 w-3 inline mr-1 text-yellow-400" />
                    {confluence}
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Analysis Summary */}
            <div className="space-y-3">
              <span className="text-slate-300 text-sm font-semibold">Technical Analysis</span>

              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="bg-slate-700/30 p-3 rounded">
                  <div className="text-slate-400 mb-1">RSI</div>
                  <div className="text-white font-mono">{signal.technicalAnalysis.rsi.toFixed(1)}</div>
                  <div
                    className={`text-xs mt-1 ${
                      signal.technicalAnalysis.rsi < 30
                        ? "text-green-400"
                        : signal.technicalAnalysis.rsi > 70
                          ? "text-red-400"
                          : "text-yellow-400"
                    }`}
                  >
                    {signal.technicalAnalysis.rsi < 30
                      ? "Oversold"
                      : signal.technicalAnalysis.rsi > 70
                        ? "Overbought"
                        : "Neutral"}
                  </div>
                </div>

                <div className="bg-slate-700/30 p-3 rounded">
                  <div className="text-slate-400 mb-1">MACD</div>
                  <div className="text-white font-mono">{(signal.technicalAnalysis.macd * 1000).toFixed(2)}</div>
                  <div
                    className={`text-xs mt-1 ${signal.technicalAnalysis.macd > 0 ? "text-green-400" : "text-red-400"}`}
                  >
                    {signal.technicalAnalysis.macd > 0 ? "Bullish" : "Bearish"}
                  </div>
                </div>

                <div className="bg-slate-700/30 p-3 rounded">
                  <div className="text-slate-400 mb-1">R:R Ratio</div>
                  <div className="text-white font-mono">{signal.riskReward}</div>
                  <div className={`text-xs mt-1 ${signal.riskReward >= 2 ? "text-green-400" : "text-yellow-400"}`}>
                    {signal.riskReward >= 2 ? "Excellent" : "Good"}
                  </div>
                </div>
              </div>
            </div>

            {/* Market Structure */}
            <div className="space-y-2">
              <span className="text-slate-300 text-sm font-semibold">Market Structure</span>
              <div className="bg-slate-700/30 p-3 rounded">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400">Trend: </span>
                    <span
                      className={`font-semibold ${
                        signal.marketStructure.trend === "BULLISH"
                          ? "text-green-400"
                          : signal.marketStructure.trend === "BEARISH"
                            ? "text-red-400"
                            : "text-yellow-400"
                      }`}
                    >
                      {signal.marketStructure.trend}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Key Level: </span>
                    <span className="text-white font-mono">{signal.marketStructure.keyLevel.toFixed(5)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ICT & SMC Analysis */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <span className="text-slate-300 text-sm font-semibold">ICT Analysis</span>
                <div className="bg-blue-900/20 p-3 rounded border border-blue-600/30">
                  <div className="text-xs">
                    <div className="text-blue-400 font-semibold">{signal.technicalAnalysis.ict.concept}</div>
                    <div className="text-slate-300 mt-1">Bias: {signal.technicalAnalysis.ict.bias}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-slate-300 text-sm font-semibold">Smart Money</span>
                <div className="bg-purple-900/20 p-3 rounded border border-purple-600/30">
                  <div className="text-xs">
                    <div className="text-purple-400 font-semibold">{signal.technicalAnalysis.smc.structure}</div>
                    <div className="text-slate-300 mt-1">
                      {signal.technicalAnalysis.smc.orderBlock && "Order Block ✓"}
                      {signal.technicalAnalysis.smc.fairValueGap && " FVG ✓"}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Professional Warning */}
            <div className="mt-4 p-3 bg-yellow-900/30 border border-yellow-600/50 rounded text-xs text-yellow-200">
              <strong>Professional Signal #{signal.minute}:</strong> This analysis uses institutional-grade
              methodologies. Market conditions can change rapidly. Use proper risk management and never risk more than
              2-3% per trade.
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Professional Trading Guidelines */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white text-sm">🎯 Professional Trading Guidelines</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs text-slate-300">
          <div className="grid grid-cols-1 gap-2">
            <div className="flex items-start gap-2">
              <div className="w-1 h-1 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
              <span>Focus on VERY_STRONG and STRONG signals with 75%+ confidence</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
              <span>Wait for multiple confluences to align before entering trades</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1 h-1 bg-green-400 rounded-full mt-2 flex-shrink-0" />
              <span>Always use stop losses and maintain minimum 1:2 risk-reward ratio</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1 h-1 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
              <span>Consider market structure and overall trend direction</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1 h-1 bg-red-400 rounded-full mt-2 flex-shrink-0" />
              <span>Never risk more than 2-3% of account per signal</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
