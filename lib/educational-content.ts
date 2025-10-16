export interface StrategyExplanation {
  name: string
  description: string
  howItWorks: string
  bestUsedWhen: string
  signals: {
    bullish: string
    bearish: string
  }
  tips: string[]
}

export const strategyExplanations: Record<string, StrategyExplanation> = {
  "EMA Crossover": {
    name: "EMA Crossover",
    description:
      "Exponential Moving Average crossover identifies trend changes by comparing short and long-term price averages.",
    howItWorks:
      "When a faster EMA crosses above a slower EMA, it signals upward momentum. When it crosses below, it signals downward momentum.",
    bestUsedWhen: "Markets are trending strongly. Less effective in sideways or choppy markets.",
    signals: {
      bullish: "Fast EMA crosses above slow EMA",
      bearish: "Fast EMA crosses below slow EMA",
    },
    tips: [
      "Combine with volume confirmation for stronger signals",
      "Wait for candle close to confirm crossover",
      "Use multiple timeframes for better accuracy",
    ],
  },
  "RSI Divergence": {
    name: "RSI Divergence",
    description: "Relative Strength Index divergence spots potential reversals when price and momentum disagree.",
    howItWorks:
      "When price makes new highs but RSI doesn't, it suggests weakening momentum. The opposite indicates strengthening momentum.",
    bestUsedWhen: "Price is at extremes (overbought/oversold) and showing signs of exhaustion.",
    signals: {
      bullish: "Price makes lower low, RSI makes higher low",
      bearish: "Price makes higher high, RSI makes lower high",
    },
    tips: [
      "Look for divergence at key support/resistance levels",
      "Confirm with other indicators before entering",
      "RSI below 30 or above 70 strengthens the signal",
    ],
  },
  "MACD Signal": {
    name: "MACD Signal",
    description:
      "Moving Average Convergence Divergence tracks momentum and trend direction through moving average relationships.",
    howItWorks:
      "MACD line crossing above signal line indicates bullish momentum. Crossing below indicates bearish momentum.",
    bestUsedWhen: "Identifying trend changes and momentum shifts in trending markets.",
    signals: {
      bullish: "MACD line crosses above signal line",
      bearish: "MACD line crosses below signal line",
    },
    tips: [
      "Histogram size shows momentum strength",
      "Zero line crossovers confirm trend changes",
      "Works best on higher timeframes",
    ],
  },
  "Volume Confirmation": {
    name: "Volume Confirmation",
    description: "Volume analysis validates price movements by measuring trading activity strength.",
    howItWorks: "High volume during price moves confirms strength. Low volume suggests weak moves that may reverse.",
    bestUsedWhen: "Confirming breakouts, reversals, or trend continuations.",
    signals: {
      bullish: "Price rises with increasing volume",
      bearish: "Price falls with increasing volume",
    },
    tips: [
      "Volume should increase in direction of trend",
      "Low volume rallies often fail",
      "Volume spikes can signal exhaustion",
    ],
  },
  "Trendline Break": {
    name: "Trendline Break",
    description:
      "Trendline breaks signal potential trend reversals when price breaks through established support or resistance.",
    howItWorks:
      "When price breaks above a downtrend line, it signals potential uptrend. Breaking below an uptrend line signals potential downtrend.",
    bestUsedWhen: "Price has been respecting a clear trendline for multiple touches.",
    signals: {
      bullish: "Price breaks above downtrend line",
      bearish: "Price breaks below uptrend line",
    },
    tips: [
      "Wait for candle close beyond trendline",
      "Look for volume increase on break",
      "False breaks are common - use confirmation",
    ],
  },
  "Order Block": {
    name: "Order Block",
    description: "Order blocks identify institutional buying/selling zones where large orders were placed.",
    howItWorks:
      "These are areas where price moved sharply away, leaving behind unfilled orders that may act as support/resistance.",
    bestUsedWhen: "Price returns to test previous institutional activity zones.",
    signals: {
      bullish: "Price bounces from bullish order block",
      bearish: "Price rejects from bearish order block",
    },
    tips: [
      "Look for strong moves away from the zone",
      "First test of order block is often strongest",
      "Combine with market structure analysis",
    ],
  },
  "Smart Money Concepts": {
    name: "Smart Money Concepts",
    description:
      "SMC tracks institutional money flow by identifying liquidity grabs, order blocks, and fair value gaps.",
    howItWorks:
      "Institutions create liquidity by triggering stop losses before moving price in the intended direction.",
    bestUsedWhen: "Price is near key liquidity levels or showing manipulation patterns.",
    signals: {
      bullish: "Liquidity grab below support, then rally",
      bearish: "Liquidity grab above resistance, then drop",
    },
    tips: [
      "Watch for stop hunts at obvious levels",
      "Fair value gaps often get filled",
      "Follow the institutional footprint",
    ],
  },
  "2-Candle Rejection": {
    name: "2-Candle Rejection",
    description:
      "Two-candle rejection patterns show strong rejection of price levels through consecutive opposing candles.",
    howItWorks: "First candle tests a level, second candle strongly rejects it, indicating potential reversal.",
    bestUsedWhen: "Price tests key support/resistance levels with clear rejection.",
    signals: {
      bullish: "Down candle followed by strong up candle",
      bearish: "Up candle followed by strong down candle",
    },
    tips: [
      "Second candle should close beyond first candle's open",
      "Larger candles indicate stronger rejection",
      "Works best at key levels",
    ],
  },
  "Pattern Recognition": {
    name: "Pattern Recognition",
    description:
      "Chart patterns like triangles, flags, and head & shoulders predict future price movements based on historical formations.",
    howItWorks:
      "Patterns form as traders react similarly to price action, creating recognizable shapes that often resolve predictably.",
    bestUsedWhen: "Clear pattern has formed with defined boundaries and breakout points.",
    signals: {
      bullish: "Bullish patterns (ascending triangle, bull flag)",
      bearish: "Bearish patterns (descending triangle, bear flag)",
    },
    tips: [
      "Measure pattern height for price targets",
      "Volume should decrease during pattern formation",
      "Breakout volume confirms pattern validity",
    ],
  },
}

export const tradingTips = [
  {
    category: "Risk Management",
    tips: [
      "Never risk more than 1-2% of your account on a single trade",
      "Always use stop losses to protect your capital",
      "Position size based on your stop loss distance, not arbitrary amounts",
      "Keep a risk/reward ratio of at least 1:2 or better",
      "Don't increase position size after losses (revenge trading)",
    ],
  },
  {
    category: "Psychology",
    tips: [
      "Stick to your trading plan - don't trade on emotions",
      "Accept that losses are part of trading",
      "Take breaks after big wins or losses",
      "Don't overtrade - quality over quantity",
      "Keep a trading journal to track your emotional state",
    ],
  },
  {
    category: "Strategy",
    tips: [
      "Wait for multiple confirmations before entering",
      "Trade with the trend for higher probability",
      "Be patient - the best setups are worth waiting for",
      "Don't chase trades that have already moved significantly",
      "Use multiple timeframes to confirm your analysis",
    ],
  },
  {
    category: "Execution",
    tips: [
      "Set your stop loss and take profit before entering",
      "Don't move your stop loss to give a losing trade more room",
      "Take partial profits at key levels",
      "Trail your stop loss on winning trades",
      "Review your trades regularly to improve",
    ],
  },
]
