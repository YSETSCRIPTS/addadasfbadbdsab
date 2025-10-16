"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Zap } from "lucide-react"
import { useEffect, useRef } from "react"

interface AnalysisProgressModalProps {
  isOpen: boolean
  analysisSteps: string[]
  isAnalyzing: boolean
  onComplete?: () => void
}

export default function AnalysisProgressModal({
  isOpen,
  analysisSteps,
  isAnalyzing,
  onComplete,
}: AnalysisProgressModalProps) {
  const stepsContainerRef = useRef<HTMLDivElement>(null)
  const hasCompletedRef = useRef(false)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    if (isOpen) {
      hasCompletedRef.current = false
    }
  }, [isOpen])

  useEffect(() => {
    const lastStep = analysisSteps[analysisSteps.length - 1]

    if (lastStep && lastStep.includes("COMPLETE") && onCompleteRef.current && !hasCompletedRef.current) {
      hasCompletedRef.current = true
      onCompleteRef.current()
    }
  }, [analysisSteps])

  useEffect(() => {
    if (stepsContainerRef.current && analysisSteps.length > 0) {
      stepsContainerRef.current.scrollTop = stepsContainerRef.current.scrollHeight
    }
  }, [analysisSteps])

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={(e) => e.stopPropagation()}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: 0.95,
              y: -10,
              transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] },
            }}
            transition={{ type: "spring", damping: 30, stiffness: 400, duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <Card className="bg-[#1e222d] border-[#2a2e39] w-full max-w-2xl pointer-events-auto shadow-2xl">
              <CardHeader className="border-b border-[#2a2e39] bg-gradient-to-r from-[#2962ff]/10 to-transparent">
                <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
                  <CardTitle className="text-white text-lg font-semibold flex items-center gap-3">
                    <div>
                      <Zap className="h-6 w-6 text-[#2962ff]" />
                    </div>
                    <span>TradieSnap Analysis</span>
                  </CardTitle>
                </motion.div>
              </CardHeader>
              <CardContent className="p-6">
                <div ref={stepsContainerRef} className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                  {analysisSteps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{
                        type: "spring",
                        damping: 20,
                        stiffness: 300,
                        delay: index * 0.05,
                      }}
                      className="flex items-start gap-4 p-3 bg-[#131722] rounded-lg border border-[#2a2e39] hover:border-[#2962ff]/30 transition-colors"
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        {index === analysisSteps.length - 1 && isAnalyzing ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                            className="rounded-full h-5 w-5 border-2 border-[#2962ff] border-t-transparent"
                          />
                        ) : (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", damping: 15, stiffness: 300, delay: index * 0.05 + 0.2 }}
                          >
                            <CheckCircle className="h-5 w-5 text-[#26a69a]" />
                          </motion.div>
                        )}
                      </div>
                      <div className="flex-1">
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.05 + 0.1 }}
                          className={`text-sm ${
                            index === analysisSteps.length - 1 && step.includes("COMPLETE")
                              ? "text-[#26a69a] font-semibold"
                              : "text-[#d1d4dc]"
                          }`}
                        >
                          {step}
                        </motion.span>
                      </div>
                      {index === analysisSteps.length - 1 && isAnalyzing && (
                        <motion.div
                          animate={{
                            opacity: [0.3, 1, 0.3],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "easeInOut",
                          }}
                          className="flex gap-1"
                        >
                          <div className="w-1.5 h-1.5 bg-[#2962ff] rounded-full" />
                          <div className="w-1.5 h-1.5 bg-[#2962ff] rounded-full" />
                          <div className="w-1.5 h-1.5 bg-[#2962ff] rounded-full" />
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </div>

                {isAnalyzing && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-6 space-y-2"
                  >
                    <div className="flex justify-between text-xs text-[#787b86]">
                      <span>Processing...</span>
                      <span>{Math.round((analysisSteps.length / 15) * 100)}%</span>
                    </div>
                    <div className="h-2 bg-[#131722] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(analysisSteps.length / 15) * 100}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-[#2962ff] to-[#1e53e5] rounded-full"
                      />
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
