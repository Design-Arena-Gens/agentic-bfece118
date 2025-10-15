"use client";

import { useMemo } from 'react';
import type { EnergyEntry } from '@lib/types';

function average(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function mapEnergyToScore(level: string): number {
  switch (level) {
    case 'High':
    case 'Great':
    case 'Deep':
      return 3;
    case 'Medium':
    case 'Okay':
    case 'Steady':
      return 2;
    default:
      return 1;
  }
}

export function StatsPanel({ entries }: { entries: Record<string, EnergyEntry> }) {
  const summary = useMemo(() => {
    const all = Object.values(entries);
    const energyAvg = average(all.map((e) => mapEnergyToScore(e.energy))).toFixed(2);
    const focusAvg = average(all.map((e) => mapEnergyToScore(e.focus))).toFixed(2);
    const recoveryAvg = average(all.map((e) => mapEnergyToScore(e.recovery))).toFixed(2);
    const highDays = all.filter((e) => e.energy === 'High').length;
    const lowDays = all.filter((e) => e.energy === 'Low').length;

    // naive streak calc: consecutive days ending today with entry
    let streak = 0;
    let cursor = new Date();
    while (true) {
      const iso = cursor.toISOString().slice(0, 10);
      if (entries[iso]) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }

    return { energyAvg, focusAvg, recoveryAvg, highDays, lowDays, streak };
  }, [entries]);

  const recos: string[] = useMemo(() => {
    const r: string[] = [];
    const values = Object.values(entries);
    if (values.length === 0) return [
      'Start tracking for a week to unlock insights.',
      'Tag your entries (e.g., sleep, gym, caffeine, meetings).'
    ];
    if (values.filter((e) => e.energy === 'Low').length > values.length * 0.4) {
      r.push('High low-energy frequency. Consider earlier bedtime and morning sunlight.');
    }
    if (values.filter((e) => e.focus === 'Distracted').length > values.length * 0.3) {
      r.push('Frequent distraction. Try time-blocking and turning off notifications.');
    }
    if (values.filter((e) => e.recovery === 'Poor').length > values.length * 0.25) {
      r.push('Recovery needs attention. Add a rest day or deload workouts.');
    }
    if (values.some((e) => (e.tags ?? []).includes('caffeine'))) {
      r.push('Caffeine tag detected. Avoid late afternoon caffeine to improve sleep.');
    }
    if (r.length === 0) {
      r.push('Great balance! Keep reinforcing the habits on high-energy days.');
    }
    return r;
  }, [entries]);

  return (
    <div className="card" id="stats">
      <div className="section-title">Insights</div>
      <div className="kpis">
        <div className="kpi"><h4>Avg Energy</h4><div className="value">{summary.energyAvg}</div></div>
        <div className="kpi"><h4>Avg Focus</h4><div className="value">{summary.focusAvg}</div></div>
        <div className="kpi"><h4>Avg Recovery</h4><div className="value">{summary.recoveryAvg}</div></div>
      </div>
      <div className="kpis" style={{ marginTop: 10 }}>
        <div className="kpi"><h4>High Energy Days</h4><div className="value">{summary.highDays}</div></div>
        <div className="kpi"><h4>Low Energy Days</h4><div className="value">{summary.lowDays}</div></div>
        <div className="kpi"><h4>Current Streak</h4><div className="value">{summary.streak}</div></div>
      </div>
      <div className="section-title" style={{ marginTop: 12 }}>Recommendations</div>
      <div className="reco">
        {recos.map((text, i) => (
          <div className="item" key={i}>{text}</div>
        ))}
      </div>
    </div>
  );
}
