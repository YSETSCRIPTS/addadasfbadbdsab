"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { DollarSign, Shield, AlertTriangle } from "lucide-react"

interface MoneyManagementPanelProps {
  analysisResult: any
  dailyStats: any
}

export default function MoneyManagementPanel({ analysisResult, dailyStats }: MoneyManagementPanelProps) {
  const signal = analysisResult?.signals?.[0]

  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-green-400" />
          Money Management
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Risk Per Trade */}
        {signal?.moneyManagement && (
          <div className="space-y-3">
            <h4 className="text-slate-300 font-semibold">Risk Management</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-slate-400 text-sm">Recommended Risk</span>
                <div className="text-green-400 font-bold">{signal.moneyManagement.recommendedRisk.toFixed(1)}%</div>
              </div>

              <div className="space-y-1">
                <span className="text-slate-400 text-sm">Position Size</span>
                <div className="text-white font-bold">{(signal.moneyManagement.positionSize * 100).toFixed(1)}%</div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">Daily Risk Used</span>
                <span className="text-white font-semibold">{(dailyStats.tradesCount * 2).toFixed(1)}% / 6%</span>
              </div>
              <Progress value={((dailyStats.tradesCount * 2) / 6) * 100} className="h-2" />
            </div>
          </div>
        )}

        {/* Trade Quality */}
        {signal?.moneyManagement && (
          <div className="space-y-2">
            <span className="text-slate-300 font-semibold">Trade Quality Assessment</span>
            <div
              className={`p-3 rounded-lg border ${
                signal.moneyManagement.tradeQuality === "EXCELLENT"
                  ? "bg-green-900/20 border-green-600/50"
                  : signal.moneyManagement.tradeQuality === "GOOD"
                    ? "bg-blue-900/20 border-blue-600/50"
                    : signal.moneyManagement.tradeQuality === "AVERAGE"
                      ? "bg-yellow-900/20 border-yellow-600/50"
                      : "bg-red-900/20 border-red-600/50"
              }`}
            >
              <div
                className={`font-semibold ${
                  signal.moneyManagement.tradeQuality === "EXCELLENT"
                    ? "text-green-400"
                    : signal.moneyManagement.tradeQuality === "GOOD"
                      ? "text-blue-400"
                      : signal.moneyManagement.tradeQuality === "AVERAGE"
                        ? "text-yellow-400"
                        : "text-red-400"
                }`}
              >
                {signal.moneyManagement.tradeQuality}
              </div>
            </div>
          </div>
        )}

        {/* Money Management Rules */}
        <div className="space-y-3">
          <h4 className="text-slate-300 font-semibold">Professional Rules</h4>
          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Shield className="h-3 w-3 text-green-400" />
              <span>Max 2% risk per trade</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-3 w-3 text-blue-400" />
              <span>Max 6% daily risk limit</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-3 w-3 text-yellow-400" />
              <span>Stop after 3 consecutive losses</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-3 w-3 text-purple-400" />
              <span>No martingale strategy</span>
            </div>
          </div>
        </div>

        {/* Daily P&L */}
        <div className="space-y-2">
          <span className="text-slate-300 font-semibold">Daily Performance</span>
          <div
            className={`p-3 rounded-lg ${
              dailyStats.dailyPnL > 0
                ? "bg-green-900/20 border border-green-600/50"
                : dailyStats.dailyPnL < 0
                  ? "bg-red-900/20 border border-red-600/50"
                  : "bg-slate-700/30"
            }`}
          >
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Daily P&L</span>
              <span
                className={`font-bold ${
                  dailyStats.dailyPnL > 0
                    ? "text-green-400"
                    : dailyStats.dailyPnL < 0
                      ? "text-red-400"
                      : "text-slate-400"
                }`}
              >
                {dailyStats.dailyPnL > 0 ? "+" : ""}
                {dailyStats.dailyPnL.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>

        {/* Warning */}
        <div className="p-3 bg-orange-900/20 border border-orange-600/50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-4 w-4 text-orange-400" />
            <span className="text-orange-200 font-semibold text-sm">Risk Warning</span>
          </div>
          <div className="text-xs text-orange-100">
            Never risk more than you can afford to lose. Professional trading requires strict discipline and proper risk
            management.
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
