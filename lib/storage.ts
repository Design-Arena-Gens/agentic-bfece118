import { EnergyEntry } from './types';

const STORAGE_KEY = 'energy-calendar:v1';

export function loadEntries(): Record<string, EnergyEntry> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, EnergyEntry>;
    return parsed ?? {};
  } catch {
    return {};
  }
}

export function saveEntries(entries: Record<string, EnergyEntry>): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}
