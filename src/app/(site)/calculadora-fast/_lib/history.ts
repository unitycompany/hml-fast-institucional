import type { CalculationResult, CalculatorHistoryEntry } from "./types";

const STORAGE_KEY = "fast:calculadora:history:v1";
const MAX_ENTRIES = 30;

function readHistory(): CalculatorHistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as CalculatorHistoryEntry[];
  } catch {
    return [];
  }
}

function writeHistory(entries: CalculatorHistoryEntry[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)));
  } catch {
    // silently fail on quota
  }
}

export function saveToHistory(result: CalculationResult): CalculatorHistoryEntry {
  const entry: CalculatorHistoryEntry = {
    id: result.id,
    result,
    createdAt: Date.now(),
  };
  const current = readHistory();
  // Deduplicate by id
  const filtered = current.filter((e) => e.id !== entry.id);
  writeHistory([entry, ...filtered]);
  return entry;
}

export function getHistory(): CalculatorHistoryEntry[] {
  return readHistory();
}

export function removeFromHistory(id: string): void {
  const current = readHistory();
  writeHistory(current.filter((e) => e.id !== id));
}

export function clearHistory(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
