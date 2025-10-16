"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Brain, FileImage, Zap, CheckCircle, TrendingUp } from "lucide-react"

interface ProfessionalAnalysis {
  signals: any[]
  chartData: any[]
  analysisTime: string
  detectedPair: string
  timeframe: string
  overallAnalysis: any
  professionalInsights: any
  riskAssessment: any
}

interface ProfessionalChartAnalyzerProps {
  onAnalysis: (file: File) => void
  isAnalyzing: boolean
  analysisResult: ProfessionalAnalysis | null
}

export default function ProfessionalChartAnalyzer({
  onAnalysis,
  isAnalyzing,
  analysisResult,
}: ProfessionalChartAnalyzerProps) {
  const [dragActive, setDragActive] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [analysisSteps, setAnalysisSteps] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file")
      return
    }

    if (file.size > 15 * 1024 * 1024) {
      alert("File size must be less than 15MB")
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string)
    }
    reader.readAsDataURL(file)

    startProfessionalAnalysis(file)
  }

  const startProfessionalAnalysis = async (file: File) => {
    const steps = [
      "🧠 Initializing Professional AI Engine...",
      "📊 Advanced Chart Pattern Recognition...",
      "🏛️ Applying Institutional Trading Strategies...",
      "💰 Smart Money Concepts Analysis...",
      "⚡ ICT Methodology Implementation...",
      "📈 Multi-Timeframe Confluence Analysis...",
      "🎯 Volume Profile & Order Flow Analysis...",
      "🔍 Market Structure & Sentiment Analysis...",
      "⚖️ Professional Risk Assessment...",
      "✅ Professional Analysis Complete!",
    ]

    setAnalysisSteps([])

    for (let i = 0; i < steps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 800))
      setAnalysisSteps((prev) => [...prev, steps[i]])
    }

    onAnalysis(file)
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-6">
      {/* Professional Upload Area */}
      <Card className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-400" />
            Professional Chart Analysis Engine
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 ${
              dragActive
                ? "border-purple-400 bg-purple-400/10 scale-105"
                : "border-slate-600 hover:border-purple-500/50 hover:bg-slate-800/30"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileInput} className="hidden" />

            {uploadedImage ? (
              <div className="space-y-4">
                <div className="relative">
                  <img
                    src={uploadedImage || "/placeholder.svg"}
                    alt="Professional chart analysis"
                    className="max-w-full max-h-64 mx-auto rounded-lg border-2 border-purple-500/30 shadow-lg"
                  />
                  <div className="absolute top-2 right-2 bg-green-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    PROFESSIONAL
                  </div>
                </div>
                <div className="flex items-center justify-center gap-2 text-green-400">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm font-semibold">Chart Ready for Professional Analysis</span>
                </div>
                <Button
                  onClick={openFileDialog}
                  variant="outline"
                  size="sm"
                  className="border-purple-500/50 text-purple-300 hover:bg-purple-900/30 bg-transparent"
                >
                  Upload Different Chart
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex justify-center">
                  <div className="p-6 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-full">
                    <FileImage className="h-16 w-16 text-purple-400" />
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-white">Professional Chart Analysis</h3>
                  <p className="text-slate-300">
                    Upload your trading chart for institutional-grade analysis using advanced AI
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-xs text-slate-400 max-w-md mx-auto">
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-green-400" />
                      <span>ICT Methodology</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-blue-400" />
                      <span>Smart Money Concepts</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-purple-400" />
                      <span>Volume Profile</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-yellow-400" />
                      <span>Market Structure</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500">
                    Supports: PNG, JPG, JPEG (Max 15MB) • Best with MT4/MT5/TradingView charts
                  </p>
                </div>
                <Button
                  onClick={openFileDialog}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold px-8 py-3"
                  size="lg"
                >
                  <Brain className="h-5 w-5 mr-2" />
                  Start Professional Analysis
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Professional Analysis Progress */}
      {(isAnalyzing || analysisSteps.length > 0) && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-400" />
              Professional AI Analysis in Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analysisSteps.map((step, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    {index === analysisSteps.length - 1 && isAnalyzing ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-400" />
                    ) : (
                      <CheckCircle className="h-4 w-4 text-green-400" />
                    )}
                  </div>
                  <span className="text-slate-300 text-sm">{step}</span>
                </div>
              ))}

              {isAnalyzing && (
                <div className="mt-6 p-4 bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-600/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="animate-pulse w-3 h-3 bg-purple-400 rounded-full" />
                    <div className="space-y-1">
                      <span className="text-purple-200 text-sm font-semibold">
                        Advanced Professional Algorithms Active
                      </span>
                      <p className="text-xs text-slate-400">
                        Analyzing with institutional-grade precision using multiple professional methodologies
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Professional Analysis Summary */}
      {analysisResult && !isAnalyzing && (
        <Card className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border-green-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              Professional Analysis Complete
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-slate-400 text-sm">Detected Pair</span>
                <div className="text-white font-bold text-lg">{analysisResult.detectedPair}</div>
              </div>

              <div className="space-y-1">
                <span className="text-slate-400 text-sm">Market Regime</span>
                <div
                  className={`font-bold text-lg ${
                    analysisResult.overallAnalysis?.marketRegime === "TRENDING"
                      ? "text-blue-400"
                      : analysisResult.overallAnalysis?.marketRegime === "VOLATILE"
                        ? "text-red-400"
                        : analysisResult.overallAnalysis?.marketRegime === "BREAKOUT"
                          ? "text-purple-400"
                          : "text-yellow-400"
                  }`}
                >
                  {analysisResult.overallAnalysis?.marketRegime}
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-slate-400 text-sm">Primary Trend</span>
                <div
                  className={`font-bold text-lg ${
                    analysisResult.overallAnalysis?.primaryTrend === "BULLISH"
                      ? "text-green-400"
                      : analysisResult.overallAnalysis?.primaryTrend === "BEARISH"
                        ? "text-red-400"
                        : "text-yellow-400"
                  }`}
                >
                  {analysisResult.overallAnalysis?.primaryTrend}
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-slate-400 text-sm">Risk Level</span>
                <div
                  className={`font-bold text-lg ${
                    analysisResult.riskAssessment?.overallRisk === "LOW"
                      ? "text-green-400"
                      : analysisResult.riskAssessment?.overallRisk === "MEDIUM"
                        ? "text-yellow-400"
                        : analysisResult.riskAssessment?.overallRisk === "HIGH"
                          ? "text-orange-400"
                          : "text-red-400"
                  }`}
                >
                  {analysisResult.riskAssessment?.overallRisk}
                </div>
              </div>
            </div>

            {/* Professional Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-700">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">
                  {analysisResult.overallAnalysis?.trendStrength?.toFixed(1)}%
                </div>
                <div className="text-xs text-slate-400">Trend Strength</div>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">
                  {analysisResult.overallAnalysis?.marketEfficiency?.toFixed(1)}%
                </div>
                <div className="text-xs text-slate-400">Market Efficiency</div>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">
                  {
                    analysisResult.signals?.filter((s: any) => s.strength === "VERY_STRONG" || s.strength === "STRONG")
                      .length
                  }
                  /5
                </div>
                <div className="text-xs text-slate-400">Strong Signals</div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-700">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Professional Analysis completed at:</span>
                <span className="text-white font-mono">{analysisResult.analysisTime}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Professional Features */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white text-sm">🏆 Professional Features</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs text-slate-300">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-start gap-2">
              <div className="w-1 h-1 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
              <span>ICT Order Blocks & Fair Value Gaps</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
              <span>Smart Money Concepts (BOS/CHoCH)</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1 h-1 bg-green-400 rounded-full mt-2 flex-shrink-0" />
              <span>Volume Profile & POC Analysis</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1 h-1 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
              <span>Market Structure & Liquidity</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1 h-1 bg-red-400 rounded-full mt-2 flex-shrink-0" />
              <span>Fibonacci & Elliott Wave</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1 h-1 bg-indigo-400 rounded-full mt-2 flex-shrink-0" />
              <span>Institutional Sentiment Analysis</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
