"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, Camera, FileImage, Zap, CheckCircle } from "lucide-react"

interface AnalysisResult {
  signals: any[]
  chartData: any[]
  analysisTime: string
  detectedPair: string
  timeframe: string
  marketCondition: "TRENDING" | "RANGING" | "VOLATILE"
  overallBias: "BULLISH" | "BEARISH" | "NEUTRAL"
}

interface ChartUploadAnalyzerProps {
  onAnalysis: (file: File) => void
  isAnalyzing: boolean
  analysisResult: AnalysisResult | null
}

export default function ChartUploadAnalyzer({ onAnalysis, isAnalyzing, analysisResult }: ChartUploadAnalyzerProps) {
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
    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file")
      return
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert("File size must be less than 10MB")
      return
    }

    // Display uploaded image
    const reader = new FileReader()
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string)
    }
    reader.readAsDataURL(file)

    // Start analysis with progress steps
    startAnalysisWithSteps(file)
  }

  const startAnalysisWithSteps = async (file: File) => {
    const steps = [
      "🔍 Processing chart image...",
      "📊 Extracting candlestick data...",
      "🧠 Analyzing chart patterns...",
      "📈 Calculating technical indicators...",
      "⚡ Generating 5-minute signals...",
      "✅ Analysis complete!",
    ]

    setAnalysisSteps([])

    for (let i = 0; i < steps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 600))
      setAnalysisSteps((prev) => [...prev, steps[i]])
    }

    // Start actual analysis
    onAnalysis(file)
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Upload className="h-5 w-5 text-blue-400" />
            Chart Screenshot Upload
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive ? "border-blue-400 bg-blue-400/10" : "border-slate-600 hover:border-slate-500"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileInput} className="hidden" />

            {uploadedImage ? (
              <div className="space-y-4">
                <img
                  src={uploadedImage || "/placeholder.svg"}
                  alt="Uploaded chart"
                  className="max-w-full max-h-64 mx-auto rounded-lg border border-slate-600"
                />
                <div className="flex items-center justify-center gap-2 text-green-400">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Chart uploaded successfully</span>
                </div>
                <Button
                  onClick={openFileDialog}
                  variant="outline"
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                >
                  Upload Different Chart
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-center">
                  <div className="p-4 bg-slate-700/50 rounded-full">
                    <FileImage className="h-12 w-12 text-slate-400" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">Upload Trading Chart</h3>
                  <p className="text-slate-400 text-sm">Drag and drop your chart screenshot here, or click to browse</p>
                  <p className="text-xs text-slate-500">Supports: PNG, JPG, JPEG (Max 10MB)</p>
                </div>
                <Button onClick={openFileDialog} className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Camera className="h-4 w-4 mr-2" />
                  Choose Chart Image
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Analysis Progress */}
      {(isAnalyzing || analysisSteps.length > 0) && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-400" />
              AI Analysis Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analysisSteps.map((step, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    {index === analysisSteps.length - 1 && isAnalyzing ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-400" />
                    ) : (
                      <CheckCircle className="h-4 w-4 text-green-400" />
                    )}
                  </div>
                  <span className="text-slate-300 text-sm">{step}</span>
                </div>
              ))}

              {isAnalyzing && (
                <div className="mt-4 p-3 bg-blue-900/30 border border-blue-600/50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="animate-pulse w-2 h-2 bg-blue-400 rounded-full" />
                    <span className="text-blue-200 text-sm">Advanced AI algorithms are analyzing your chart...</span>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Analysis Summary */}
      {analysisResult && !isAnalyzing && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              Analysis Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-slate-400 text-sm">Detected Pair</span>
                <div className="text-white font-semibold">{analysisResult.detectedPair}</div>
              </div>

              <div className="space-y-1">
                <span className="text-slate-400 text-sm">Timeframe</span>
                <div className="text-white font-semibold">{analysisResult.timeframe}</div>
              </div>

              <div className="space-y-1">
                <span className="text-slate-400 text-sm">Market Condition</span>
                <div
                  className={`font-semibold ${
                    analysisResult.marketCondition === "TRENDING"
                      ? "text-blue-400"
                      : analysisResult.marketCondition === "VOLATILE"
                        ? "text-red-400"
                        : "text-yellow-400"
                  }`}
                >
                  {analysisResult.marketCondition}
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-slate-400 text-sm">Overall Bias</span>
                <div
                  className={`font-semibold ${
                    analysisResult.overallBias === "BULLISH"
                      ? "text-green-400"
                      : analysisResult.overallBias === "BEARISH"
                        ? "text-red-400"
                        : "text-yellow-400"
                  }`}
                >
                  {analysisResult.overallBias}
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-700">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Analysis completed at:</span>
                <span className="text-white font-mono">{analysisResult.analysisTime}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tips */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white text-sm">📋 Upload Tips</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs text-slate-300">
          <div className="flex items-start gap-2">
            <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
            <span>Use clear, high-resolution chart screenshots</span>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
            <span>Ensure candlesticks are clearly visible</span>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
            <span>Include at least 20-50 candles for better analysis</span>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
            <span>Screenshots from MT4, MT5, TradingView work best</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
