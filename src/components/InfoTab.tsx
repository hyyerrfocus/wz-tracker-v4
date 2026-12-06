import React, { useMemo, useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import { INFO_SECTIONS, INFO_UPDATED } from '../data/gameInfo';

// Info tab: a searchable, read-only game guide built from the Master
// Knowledge File v3.8. It holds no state in localStorage and never reads
// or writes any hyyerr_* key, so it cannot affect saved season history.

export default function InfoTab() {
  const [query, setQuery] = useState('');
  const [activeSection, setActiveSection] = useState('start');

  const q = query.trim().toLowerCase();
  const visibleSections = useMemo(() => {
    if (!q) return INFO_SECTIONS;
    return INFO_SECTIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q) ||
        s.items.some((item) => item.toLowerCase().includes(q))
    );
  }, [q]);

  const active = visibleSections.find((s) => s.id === activeSection) || visibleSections[0];

  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-4 md:p-6 mb-4 shadow-xl border border-white/10">
      <div className="flex flex-col gap-3 mb-4">
        <div className="flex items-center gap-2">
          <BookOpen className="text-yellow-400 shrink-0" size={24} />
          <h2 className="text-2xl font-bold text-white">Game Info</h2>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed">
          Classes, levelling, pets, towers, Nightmare, mounts, guild seasons and codes —
          from the HYYRR Master Knowledge File v3.8, updated {INFO_UPDATED}. No trading
          values are listed — values were removed from the file because the old value
          database was outdated.
        </p>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the guide — try “Nightmare”, “Crusader”, “candy”…"
            className="w-full pl-10 pr-4 py-3 rounded-lg bg-black/50 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {visibleSections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
              active && s.id === active.id
                ? 'bg-yellow-500 text-black'
                : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
            }`}
          >
            {s.title}
          </button>
        ))}
        {visibleSections.length === 0 && (
          <p className="text-gray-400 text-sm">No sections match “{query}”. Try a shorter word.</p>
        )}
      </div>

      {active && (
        <div key={active.id}>
          <h3 className="text-xl font-bold text-white mb-1">{active.title}</h3>
          <p className="text-yellow-200/70 text-sm mb-4">{active.subtitle}</p>
          <ul className="space-y-3">
            {active.items.map((item, i) => (
              <li
                key={i}
                className="text-gray-300 text-sm leading-relaxed bg-black/20 rounded-lg px-4 py-3 border border-white/5"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="text-gray-500 text-xs mt-5 leading-relaxed">
            Source: Master Knowledge File v3.8 ({INFO_UPDATED}). Class tier notes are
            September 2026 community consensus and predate Crusader and the Oct 30, 2026
            balance changes. Codes expire fast — a code listed here only counts as working
            once it redeems in-game.
          </p>
        </div>
      )}
    </div>
  );
}
