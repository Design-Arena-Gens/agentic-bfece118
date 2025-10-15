export type EnergyLevel = 'Low' | 'Medium' | 'High';
export type FocusLevel = 'Distracted' | 'Steady' | 'Deep';
export type RecoveryLevel = 'Poor' | 'Okay' | 'Great';

export interface EnergyEntry {
  dateISO: string; // YYYY-MM-DD
  energy: EnergyLevel;
  focus: FocusLevel;
  recovery: RecoveryLevel;
  notes?: string;
  tags?: string[];
}

export interface EnergySummary {
  avgEnergy: number; // 1..3
  avgFocus: number; // 1..3
  avgRecovery: number; // 1..3
  highDays: number;
  lowDays: number;
  streak: number;
}
