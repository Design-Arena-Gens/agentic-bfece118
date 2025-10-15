"use client";

import { useEffect, useState } from 'react';
import { StatsPanel } from '@components/StatsPanel';
import type { EnergyEntry } from '@lib/types';
import { loadEntries } from '@lib/storage';

export default function StatsPage() {
  const [entries, setEntries] = useState<Record<string, EnergyEntry>>({});
  useEffect(() => {
    setEntries(loadEntries());
  }, []);
  return (
    <main>
      <StatsPanel entries={entries} />
    </main>
  );
}
