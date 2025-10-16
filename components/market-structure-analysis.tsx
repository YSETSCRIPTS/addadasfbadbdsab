"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, BarChart3, Shield, AlertTriangle, Target } from "lucide-react"

interface ProfessionalAnalysis {
  overallAnalysis: {
    marketRegime: "TRENDING" | "RANGING" | "VOLATILE" | "BREAKOUT"
    primaryTrend: "BULLISH" | "BEARISH" | "NEUTRAL"
    trendStrength: number
    volatilityIndex: number
    marketEfficiency: number
  }
  professionalInsights: {
    keyLevels: Array<{ price: number; type: string; strength: number }>
    patterns: Array<{ name: string; reliability: number; target: number }>
    divergences: Array<{ type: string; strength: number }>
    anomalies: Array<{ description: string; impact: string }>
  }
  riskAssessment: {
    overallRisk: "LOW" | "MEDIUM" | "HIGH" | "EXTREME"
    volatilityRisk: number
    liquidityRisk: number
    newsRisk: number
    correlationRisk: number
  }
}

interface MarketStructureAnalysisProps {
  analysisResult: ProfessionalAnalysis
}

export default function MarketStructureAnalysis({ analysisResult }: MarketStructureAnalysisProps) {
  const { overallAnalysis, professionalInsights, riskAssessment } = analysisResult

  return (
    <div className="space-y-6">
      {/* Market Regime Analysis */}
      <Card className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border-blue-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-400" />
            Market Structure & Regime Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Market Regime */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="text-slate-300 font-semibold">Market Regime</h4>
              <Badge
                variant="outline"
                className={`text-lg px-4 py-2 border-2 ${
                  overallAnalysis.marketRegime === "TRENDING"
                    ? "border-blue-500 text-blue-400 bg-blue-900/20"
                    : overallAnalysis.marketRegime === "VOLATILE"
                      ? "border-red-500 text-red-400 bg-red-900/20"
                      : overallAnalysis.marketRegime === "BREAKOUT"
                        ? "border-purple-500 text-purple-400 bg-purple-900/20"
                        : "border-yellow-500 text-yellow-400 bg-yellow-900/20"
                }`}
              >
                {overallAnalysis.marketRegime}
              </Badge>
              <p className="text-xs text-slate-400">
                {overallAnalysis.marketRegime === "TRENDING" && "Market shows clear directional movement"}
                {overallAnalysis.marketRegime === "RANGING" && "Price moving within defined boundaries"}
                {overallAnalysis.marketRegime === "VOLATILE" && "High price fluctuations and uncertainty"}
                {overallAnalysis.marketRegime === "BREAKOUT" && "Price breaking key levels"}
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-slate-300 font-semibold">Primary Trend</h4>
              <div className="flex items-center gap-3">
                {overallAnalysis.primaryTrend === "BULLISH" ? (
                  <TrendingUp className="h-8 w-8 text-green-400" />
                ) : overallAnalysis.primaryTrend === "BEARISH" ? (
                  <TrendingDown className="h-8 w-8 text-red-400" />
                ) : (
                  <BarChart3 className="h-8 w-8 text-yellow-400" />
                )}
                <Badge
                  variant="outline"
                  className={`text-lg px-4 py-2 border-2 ${
                    overallAnalysis.primaryTrend === "BULLISH"
                      ? "border-green-500 text-green-400 bg-green-900/20"
                      : overallAnalysis.primaryTrend === "BEARISH"
                        ? "border-red-500 text-red-400 bg-red-900/20"
                        : "border-yellow-500 text-yellow-400 bg-yellow-900/20"
                  }`}
                >
                  {overallAnalysis.primaryTrend}
                </Badge>
              </div>
            </div>
          </div>

          {/* Market Metrics */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-300 text-sm">Trend Strength</span>
                <span className="text-white font-semibold">{overallAnalysis.trendStrength.toFixed(1)}%</span>
              </div>
              <Progress value={overallAnalysis.trendStrength} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-300 text-sm">Volatility Index</span>
                <span className="text-white font-semibold">{overallAnalysis.volatilityIndex.toFixed(1)}%</span>
              </div>
              <Progress value={overallAnalysis.volatilityIndex} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-300 text-sm">Market Efficiency</span>
                <span className="text-white font-semibold">{overallAnalysis.marketEfficiency.toFixed(1)}%</span>
              </div>
              <Progress value={overallAnalysis.marketEfficiency} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Professional Insights */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Target className="h-5 w-5 text-purple-400" />
            Professional Market Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Key Levels */}
          <div className="space-y-3">
            <h4 className="text-slate-300 font-semibold">Key Price Levels</h4>
            <div className="space-y-2">
              {professionalInsights.keyLevels.map((level, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        level.type === "Resistance"
                          ? "border-red-500 text-red-400"
                          : level.type === "Support"
                            ? "border-green-500 text-green-400"
                            : "border-blue-500 text-blue-400"
                      }`}
                    >
                      {level.type}
                    </Badge>
                    <span className="text-white font-mono">{level.price.toFixed(5)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={level.strength * 100} className="w-16 h-2" />
                    <span className="text-xs text-slate-400">{(level.strength * 100).toFixed(0)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chart Patterns */}
          <div className="space-y-3">
            <h4 className="text-slate-300 font-semibold">Detected Patterns</h4>
            <div className="grid grid-cols-1 gap-3">
              {professionalInsights.patterns.map((pattern, index) => (
                <div key={index} className="p-3 bg-slate-700/30 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-semibold">{pattern.name}</span>
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        pattern.reliability > 0.8
                          ? "border-green-500 text-green-400"
                          : pattern.reliability > 0.6
                            ? "border-yellow-500 text-yellow-400"
                            : "border-red-500 text-red-400"
                      }`}
                    >
                      {(pattern.reliability * 100).toFixed(0)}% Reliability
                    </Badge>
                  </div>
                  <div className="text-xs text-slate-400">
                    Target: <span className="text-white font-mono">{pattern.target.toFixed(5)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Divergences */}
          <div className="space-y-3">
            <h4 className="text-slate-300 font-semibold">Technical Divergences</h4>
            <div className="space-y-2">
              {professionalInsights.divergences.map((divergence, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                  <span className="text-white">{divergence.type}</span>
                  <div className="flex items-center gap-2">
                    <Progress value={divergence.strength * 100} className="w-16 h-2" />
                    <span className="text-xs text-slate-400">{(divergence.strength * 100).toFixed(0)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Market Anomalies */}
          <div className="space-y-3">
            <h4 className="text-slate-300 font-semibold">Market Anomalies</h4>
            <div className="space-y-2">
              {professionalInsights.anomalies.map((anomaly, index) => (
                <div key={index} className="p-3 bg-yellow-900/20 border border-yellow-600/50 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="h-4 w-4 text-yellow-400" />
                    <span className="text-yellow-200 font-semibold">{anomaly.description}</span>
                  </div>
                  <div className="text-xs text-yellow-300">
                    Impact: <span className="font-semibold">{anomaly.impact}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Risk Assessment */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Shield className="h-5 w-5 text-orange-400" />
            Professional Risk Assessment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Overall Risk */}
          <div className="text-center space-y-3">
            <Badge
              variant="outline"
              className={`text-xl px-6 py-3 border-2 ${
                riskAssessment.overallRisk === "LOW"
                  ? "border-green-500 text-green-400 bg-green-900/20"
                  : riskAssessment.overallRisk === "MEDIUM"
                    ? "border-yellow-500 text-yellow-400 bg-yellow-900/20"
                    : riskAssessment.overallRisk === "HIGH"
                      ? "border-orange-500 text-orange-400 bg-orange-900/20"
                      : "border-red-500 text-red-400 bg-red-900/20"
              }`}
            >
              {riskAssessment.overallRisk} RISK
            </Badge>
            <p className="text-xs text-slate-400">Overall market risk assessment based on multiple factors</p>
          </div>

          {/* Risk Breakdown */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-300 text-sm">Volatility Risk</span>
                <span className="text-white font-semibold">{riskAssessment.volatilityRisk.toFixed(1)}%</span>
              </div>
              <Progress value={riskAssessment.volatilityRisk} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-300 text-sm">Liquidity Risk</span>
                <span className="text-white font-semibold">{riskAssessment.liquidityRisk.toFixed(1)}%</span>
              </div>
              <Progress value={riskAssessment.liquidityRisk} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-300 text-sm">News Risk</span>
                <span className="text-white font-semibold">{riskAssessment.newsRisk.toFixed(1)}%</span>
              </div>
              <Progress value={riskAssessment.newsRisk} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-300 text-sm">Correlation Risk</span>
                <span className="text-white font-semibold">{riskAssessment.correlationRisk.toFixed(1)}%</span>
              </div>
              <Progress value={riskAssessment.correlationRisk} className="h-2" />
            </div>
          </div>

          {/* Risk Management Recommendations */}
          <div className="p-4 bg-orange-900/20 border border-orange-600/50 rounded-lg">
            <h5 className="text-orange-200 font-semibold mb-2">Risk Management Recommendations</h5>
            <div className="space-y-1 text-xs text-orange-100">
              {riskAssessment.overallRisk === "LOW" && (
                <>
                  <div>• Standard position sizing (1-2% risk per trade)</div>
                  <div>• Normal stop loss distances</div>
                  <div>• Consider slightly larger positions</div>
                </>
              )}
              {riskAssessment.overallRisk === "MEDIUM" && (
                <>
                  <div>• Moderate position sizing (1-1.5% risk per trade)</div>
                  <div>• Tighter stop losses recommended</div>
                  <div>• Monitor market conditions closely</div>
                </>
              )}
              {riskAssessment.overallRisk === "HIGH" && (
                <>
                  <div>• Reduced position sizing (0.5-1% risk per trade)</div>
                  <div>• Very tight stop losses</div>
                  <div>• Consider avoiding trades in volatile periods</div>
                </>
              )}
              {riskAssessment.overallRisk === "EXTREME" && (
                <>
                  <div>• Minimal position sizing (0.25-0.5% risk per trade)</div>
                  <div>• Extremely tight risk management</div>
                  <div>• Consider staying out of the market</div>
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
