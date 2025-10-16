export interface JournalEntry {
  id: string
  timestamp: number
  signalId?: string
  pair: string
  direction: "UP" | "DOWN"
  entryPrice?: number
  exitPrice?: number
  outcome?: "win" | "loss" | "breakeven"
  profitLoss?: number
  notes: string
  emotions?: string[]
  lessonsLearned?: string
  tags?: string[]
}

const JOURNAL_KEY = "tradiesnap_trading_journal"

export function saveJournalEntry(entry: Omit<JournalEntry, "id" | "timestamp">): JournalEntry {
  const newEntry: JournalEntry = {
    ...entry,
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: Date.now(),
  }

  const entries = getJournalEntries()
  entries.unshift(newEntry)
  localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries))

  return newEntry
}

export function getJournalEntries(): JournalEntry[] {
  try {
    const data = localStorage.getItem(JOURNAL_KEY)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error("Error loading journal entries:", error)
    return []
  }
}

export function updateJournalEntry(id: string, updates: Partial<JournalEntry>): void {
  const entries = getJournalEntries()
  const index = entries.findIndex((e) => e.id === id)

  if (index !== -1) {
    entries[index] = { ...entries[index], ...updates }
    localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries))
  }
}

export function deleteJournalEntry(id: string): void {
  const entries = getJournalEntries()
  const filtered = entries.filter((e) => e.id !== id)
  localStorage.setItem(JOURNAL_KEY, JSON.stringify(filtered))
}
