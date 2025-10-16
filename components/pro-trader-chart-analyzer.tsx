"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileImage, Zap, CheckCircle, TrendingUp, Clock, Target, Upload } from "lucide-react"

interface ProTraderAnalysis {
  signals: any[]
  sessionAnalysis: any
  tradingRecommendations: any
}

interface ProTraderChartAnalyzerProps {
  onAnalysis: (file: File) => void
  isAnalyzing: boolean
  analysisResult: ProTraderAnalysis | null
  onAnalysisStepsUpdate: (steps: string[]) => void
}

export default function ProTraderChartAnalyzer({
  onAnalysis,
  isAnalyzing,
  analysisResult,
  onAnalysisStepsUpdate,
}: ProTraderChartAnalyzerProps) {
  const [dragActive, setDragActive] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const isAnalysisRunningRef = useRef(false)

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

    if (file.size > 20 * 1024 * 1024) {
      alert("File size must be less than 20MB")
      return
    }

    if (isAnalysisRunningRef.current) {
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string)
    }
    reader.readAsDataURL(file)

    startProTraderAnalysis(file)
  }

  const startProTraderAnalysis = async (file: File) => {
    if (isAnalysisRunningRef.current) {
      return
    }

    isAnalysisRunningRef.current = true

    const steps = [
      "Initializing TradieSnap Engine...",
      "Phase 1: Candle Psychology Analysis...",
      "Phase 2: OTC Pattern Repetition Matching...",
      "Phase 3: Trendline Breakout Detection...",
      "Phase 4: EMA Crossover Strategy...",
      "Phase 5: RSI Overbought/Oversold Analysis...",
      "Phase 6: MACD Divergence Detection...",
      "Phase 7: Volume-Based Confirmation...",
      "Phase 8: Order Block Identification...",
      "Phase 9: Smart Money Concepts (BOS/CHoCH)...",
      "Phase 10: Time-Based Pattern Analysis...",
      "Phase 11: 2-Candle Rejection Patterns...",
      "Phase 12: Trading Psychology Assessment...",
      "Phase 13: Risk Assessment & Session Analysis...",
      "TradieSnap ANALYSIS COMPLETE!",
    ]

    onAnalysisStepsUpdate([])
    onAnalysis(file)

    for (let i = 0; i < steps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 625))
      onAnalysisStepsUpdate(steps.slice(0, i + 1))
    }

    isAnalysisRunningRef.current = false
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-4">
      <Card className="bg-[#1e222d] border-[#2a2e39]">
        <CardHeader className="border-b border-[#2a2e39]">
          <CardTitle className="text-white text-base font-semibold flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-[#2962ff]" />
            Chart Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <div
            className={`relative border-2 border-dashed rounded transition-all duration-300 ${
              dragActive ? "border-[#2962ff] bg-[#2962ff]/10" : "border-[#2a2e39] hover:border-[#363a45]"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileInput} className="hidden" />

            {uploadedImage ? (
              <div className="space-y-4 p-4">
                <div className="relative">
                  <img
                    src={uploadedImage || "/placeholder.svg"}
                    alt="Chart analysis"
                    className="max-w-full max-h-96 mx-auto rounded border border-[#2a2e39]"
                  />
                  <div className="absolute top-2 right-2 bg-[#2962ff] text-white px-3 py-1 rounded text-xs font-semibold">
                    READY
                  </div>
                </div>
                <div className="flex items-center justify-center gap-2 text-[#2962ff]">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm font-semibold">Chart Ready for Analysis</span>
                </div>
                <Button
                  onClick={openFileDialog}
                  variant="outline"
                  size="sm"
                  className="w-full border-[#2a2e39] text-[#d1d4dc] hover:bg-[#2a2e39] hover:text-white bg-transparent"
                >
                  Upload Different Chart
                </Button>
              </div>
            ) : (
              <div className="space-y-6 p-8">
                <div className="flex justify-center">
                  <div className="p-6 bg-[#131722] rounded-full">
                    <FileImage className="h-16 w-16 text-[#787b86]" />
                  </div>
                </div>
                <div className="space-y-3 text-center">
                  <h3 className="text-xl font-semibold text-white">Upload Chart for Analysis</h3>
                  <p className="text-[#787b86] text-sm">
                    Upload your OTC chart screenshot for professional AI analysis
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-xs text-[#787b86] max-w-md mx-auto pt-4">
                    <div className="flex items-center gap-2 p-2 bg-[#131722] rounded">
                      <TrendingUp className="h-4 w-4 text-[#2962ff]" />
                      <span>17+ Strategies</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-[#131722] rounded">
                      <Target className="h-4 w-4 text-[#2962ff]" />
                      <span>Pattern Matching</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-[#131722] rounded">
                      <Clock className="h-4 w-4 text-[#2962ff]" />
                      <span>Time Analysis</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-[#131722] rounded">
                      <Zap className="h-4 w-4 text-[#2962ff]" />
                      <span>Real-time Signals</span>
                    </div>
                  </div>
                </div>
                <Button
                  onClick={openFileDialog}
                  className="w-full bg-[#2962ff] hover:bg-[#1e53e5] text-white font-semibold"
                  size="lg"
                >
                  <Upload className="h-5 w-5 mr-2" />
                  Upload Chart
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
