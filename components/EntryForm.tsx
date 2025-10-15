"use client";

import { useEffect, useMemo, useState } from 'react';
import type { EnergyEntry, EnergyLevel, FocusLevel, RecoveryLevel } from '@lib/types';
import { loadEntries, saveEntries } from '@lib/storage';
import { toISODate } from '@lib/date';

const energyColors: Record<EnergyLevel, string> = {
  High: '#34d399',
  Medium: '#5b9cff',
  Low: '#ef4444'
};

export function EntryForm({ date, onSaved }: { date: Date; onSaved: (entry: EnergyEntry) => void }) {
  const dateISO = useMemo(() => toISODate(date), [date]);
  const [entries, setEntries] = useState<Record<string, EnergyEntry>>({});
  const [energy, setEnergy] = useState<EnergyLevel>('Medium');
  const [focus, setFocus] = useState<FocusLevel>('Steady');
  const [recovery, setRecovery] = useState<RecoveryLevel>('Okay');
  const [notes, setNotes] = useState('');
  const [tags, setTags] = useState<string>('');

  useEffect(() => {
    const loaded = loadEntries();
    setEntries(loaded);
    const existing = loaded[dateISO];
    if (existing) {
      setEnergy(existing.energy);
      setFocus(existing.focus);
      setRecovery(existing.recovery);
      setNotes(existing.notes ?? '');
      setTags((existing.tags ?? []).join(', '));
    }
  }, [dateISO]);

  function handleSave() {
    const entry: EnergyEntry = {
      dateISO,
      energy,
      focus,
      recovery,
      notes: notes.trim() || undefined,
      tags: tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    };
    const next = { ...entries, [dateISO]: entry };
    setEntries(next);
    saveEntries(next);
    onSaved(entry);
  }

  return (
    <div className="form">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        <label>
          <div className="section-title">Energy</div>
          <select className="select" value={energy} onChange={(e) => setEnergy(e.target.value as EnergyLevel)}>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </label>
        <label>
          <div className="section-title">Focus</div>
          <select className="select" value={focus} onChange={(e) => setFocus(e.target.value as FocusLevel)}>
            <option>Deep</option>
            <option>Steady</option>
            <option>Distracted</option>
          </select>
        </label>
        <label>
          <div className="section-title">Recovery</div>
          <select className="select" value={recovery} onChange={(e) => setRecovery(e.target.value as RecoveryLevel)}>
            <option>Great</option>
            <option>Okay</option>
            <option>Poor</option>
          </select>
        </label>
      </div>

      <label>
        <div className="section-title">Tags</div>
        <input className="input" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="e.g. gym, caffeine, meetings" />
      </label>

      <label>
        <div className="section-title">Notes</div>
        <textarea className="textarea" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="What influenced your energy today?" />
      </label>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <button className="button" onClick={() => handleSave()}>Save</button>
        <span className="badge"><span className="dot" style={{ backgroundColor: energyColors[energy] }} /> {dateISO}</span>
      </div>
    </div>
  );
}
