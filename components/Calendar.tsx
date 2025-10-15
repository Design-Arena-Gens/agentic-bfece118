"use client";

import { useMemo, useState } from 'react';
import { getMonthMatrix, isSameDay, monthLabel, toISODate } from '@lib/date';
import type { EnergyEntry, EnergyLevel } from '@lib/types';

const energyColorByLevel: Record<EnergyLevel, string> = {
  High: '#34d399',
  Medium: '#5b9cff',
  Low: '#ef4444'
};

export function Calendar({
  year,
  monthIndex0,
  entries,
  onSelectDate
}: {
  year: number;
  monthIndex0: number; // 0..11
  entries: Record<string, EnergyEntry>;
  onSelectDate: (date: Date) => void;
}) {
  const days = useMemo(() => getMonthMatrix(year, monthIndex0), [year, monthIndex0]);
  const today = new Date();
  const [selected, setSelected] = useState<Date>(today);

  function handleSelect(day: Date) {
    setSelected(day);
    onSelectDate(day);
  }

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div>
      <div className="calendar-header">
        <div className="section-title">{monthLabel(year, monthIndex0)}</div>
        <div className="calendar-nav">
          <a className="button" href={`?y=${year}&m=${monthIndex0}`}>Today</a>
        </div>
      </div>

      <div className="calendar-grid">
        {weekdays.map((w) => (
          <div key={w} className="weekday">{w}</div>
        ))}
        {days.map((d, idx) => {
          const outside = d.getMonth() !== monthIndex0;
          const key = `${toISODate(d)}-${idx}`;
          const entry = entries[toISODate(d)];
          return (
            <button
              key={key}
              className={`day ${outside ? 'outside' : ''} ${isSameDay(selected, d) ? 'selected' : ''}`}
              onClick={() => handleSelect(d)}
            >
              <div className="date">{d.getDate()}</div>
              {entry && (
                <div className="badge">
                  <span className="dot" style={{ backgroundColor: energyColorByLevel[entry.energy] }} />
                  <span>{entry.energy}</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
