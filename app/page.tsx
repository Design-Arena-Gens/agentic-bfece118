"use client";

import { useEffect, useMemo, useState } from 'react';
import { Calendar } from '@components/Calendar';
import { EntryForm } from '@components/EntryForm';
import { Legend } from '@components/Legend';
import { loadEntries, saveEntries } from '@lib/storage';
import { toISODate } from '@lib/date';
import type { EnergyEntry } from '@lib/types';
import Link from 'next/link';

export default function Page() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [monthIndex0, setMonthIndex0] = useState(now.getMonth());
  const [selectedDate, setSelectedDate] = useState<Date>(now);
  const [entries, setEntries] = useState<Record<string, EnergyEntry>>({});

  useEffect(() => {
    setEntries(loadEntries());
  }, []);

  const headerControls = useMemo(() => (
    <div style={{ display: 'flex', gap: 8 }}>
      <button className="button" onClick={() => setMonthIndex0((m) => (m === 0 ? 11 : m - 1))}>Prev</button>
      <button className="button" onClick={() => { setYear(now.getFullYear()); setMonthIndex0(now.getMonth()); setSelectedDate(now); }}>Today</button>
      <button className="button" onClick={() => setMonthIndex0((m) => (m === 11 ? 0 : m + 1))}>Next</button>
    </div>
  ), [now]);

  function handleSaved(entry: EnergyEntry) {
    const next = { ...entries, [entry.dateISO]: entry };
    setEntries(next);
    saveEntries(next);
  }

  return (
    <main className="grid">
      <div className="card">
        <div className="calendar-header">
          <div>
            <div className="section-title">Month</div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="button" onClick={() => setYear((y) => y - 1)}>−1Y</button>
              <div className="badge">{year}</div>
              <button className="button" onClick={() => setYear((y) => y + 1)}>+1Y</button>
            </div>
          </div>
          {headerControls}
        </div>
        <Calendar year={year} monthIndex0={monthIndex0} entries={entries} onSelectDate={setSelectedDate} />
        <div style={{ marginTop: 12 }}><Legend /></div>
      </div>

      <div className="card">
        <div className="section-title">Entry for {toISODate(selectedDate)}</div>
        <EntryForm date={selectedDate} onSaved={handleSaved} />
        <div style={{ marginTop: 16 }}>
          <div className="section-title">Export / Import</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Link className="button" href={`data:application/json,${encodeURIComponent(JSON.stringify(entries, null, 2))}`} download={`energy-entries.json`}>
              Download JSON
            </Link>
            <label className="button" style={{ cursor: 'pointer' }}>
              Import JSON
              <input type="file" accept="application/json" style={{ display: 'none' }} onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const text = await file.text();
                try {
                  const obj = JSON.parse(text) as Record<string, EnergyEntry>;
                  setEntries(obj);
                  saveEntries(obj);
                } catch {}
              }} />
            </label>
          </div>
        </div>
      </div>

      <div style={{ gridColumn: '1 / -1' }}>
        {/* Stats */}
      </div>
    </main>
  );
}
