// Game Wiki tab — the full World Zero wiki inside the tracker.
// Display-only: holds no state in localStorage and never reads or writes
// any hyyerr_* key, so it cannot affect saved season history.
// Rich UI: sticky search with live results (sections + catalog items),
// sidebar/pill navigation, cards, sortable tables, rarity badges,
// verified item images (Fandom wiki, with graceful fallback), and a
// "last updated" footer.

import { useMemo, useState } from 'react';
import { AlertTriangle, BookOpen, ExternalLink, Info, Lightbulb, Search, X } from 'lucide-react';
import { GAME_INFO, WIKI_LAST_UPDATED, type InfoSection } from '../data/gameInfo';
import { itemImage } from '../data/images';
import DataTable, { RarityBadge } from './DataTable';
import CatalogBrowser, { catalogItemCount, searchCatalogs, type CatalogHit } from './CatalogBrowser';

const CALLOUT_STYLES: Record<string, { border: string; bg: string; icon: typeof Info; label: string }> = {
  warn: { border: 'border-amber-500/50', bg: 'bg-amber-500/10', icon: AlertTriangle, label: 'Flagged' },
  info: { border: 'border-sky-500/50', bg: 'bg-sky-500/10', icon: Info, label: 'Note' },
  tip: { border: 'border-emerald-500/50', bg: 'bg-emerald-500/10', icon: Lightbulb, label: 'Tip' },
};

function sectionMatches(s: InfoSection, q: string): boolean {
  if (s.title.toLowerCase().includes(q) || s.subtitle.toLowerCase().includes(q)) return true;
  if (s.intro && s.intro.toLowerCase().includes(q)) return true;
  if (s.items && s.items.some((i) => i.toLowerCase().includes(q))) return true;
  if (s.cards && s.cards.some((c) => `${c.title} ${c.subtitle ?? ''} ${c.body ?? ''}`.toLowerCase().includes(q))) return true;
  if (s.tables && JSON.stringify(s.tables).toLowerCase().includes(q)) return true;
  return false;
}

export default function InfoTab() {
  const [query, setQuery] = useState('');
  const [activeSection, setActiveSection] = useState('start');
  const [catalogSeed, setCatalogSeed] = useState<{ query: string; nonce: number } | null>(null);

  const q = query.trim().toLowerCase();

  const matchedSections = useMemo(() => {
    if (!q) return [];
    return GAME_INFO.filter((s) => sectionMatches(s, q));
  }, [q]);

  const catalogHits = useMemo(() => {
    if (!q) return [];
    return searchCatalogs(q).slice(0, 40);
  }, [q]);

  const active = GAME_INFO.find((s) => s.id === activeSection) || GAME_INFO[0];
  const totalCatalogItems = useMemo(() => catalogItemCount(), []);

  const jumpToSection = (id: string) => {
    setActiveSection(id);
    setQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToCatalogHit = (hit: CatalogHit) => {
    setActiveSection(hit.datasetKey === 'auras' ? 'auras' : 'mounts');
    setCatalogSeed({ query: hit.name, nonce: Date.now() });
    setQuery('');
  };

  const navButton = (s: InfoSection, activeStyle: boolean) => (
    <button
      key={s.id}
      onClick={() => setActiveSection(s.id)}
      className={`text-left px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
        activeStyle
          ? 'bg-yellow-500 text-black'
          : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
      }`}
    >
      {s.title}
    </button>
  );

  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-4 md:p-6 mb-4 shadow-xl border border-white/10">
      {/* Header */}
      <div className="flex flex-col gap-2 mb-4">
        <div className="flex items-center gap-2 flex-wrap">
          <BookOpen className="text-yellow-400 shrink-0" size={24} />
          <h2 className="text-2xl font-bold text-white">Game Wiki</h2>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/40">
            Updated {WIKI_LAST_UPDATED}
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/5 text-gray-300 border border-white/10">
            {GAME_INFO.length} sections · {totalCatalogItems.toLocaleString()} catalog items
          </span>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed">
          Classes, levelling, gear, perks, pets, dungeons, mounts, auras, guild seasons,
          battlepass, prestige, codes and events — from the HYYRR Master Knowledge File
          v3.8 and the May 2025 CommunityOne guide. No trading values are listed.
          Mount images are real icons from the World Zero Fandom wiki.
        </p>
        {/* Sticky search */}
        <div className="relative sticky top-2 z-10">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the wiki — try “Cerberus”, “Glass”, “Crusader”, “Nightmare”…"
            className="w-full pl-10 pr-10 py-3 rounded-lg bg-zinc-900/95 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm shadow-lg"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
              title="Clear search"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Live search results */}
      {q && (
        <div className="mb-5">
          {matchedSections.length === 0 && catalogHits.length === 0 && (
            <p className="text-gray-400 text-sm bg-black/20 rounded-lg px-4 py-3 border border-white/5">
              Nothing in the wiki matches “{query}”. Try a shorter word — item names work best.
            </p>
          )}
          {matchedSections.length > 0 && (
            <div className="mb-4">
              <h3 className="text-sm font-bold text-yellow-200 mb-2">Sections</h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {matchedSections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => jumpToSection(s.id)}
                    className="text-left bg-black/20 rounded-lg px-4 py-3 border border-white/5 hover:border-yellow-500/50 transition-colors"
                  >
                    <span className="block text-white text-sm font-semibold">{s.title}</span>
                    <span className="block text-gray-400 text-xs mt-0.5">{s.subtitle}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {catalogHits.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-yellow-200 mb-2">
                Catalog items {catalogHits.length >= 40 ? '(first 40)' : ''}
              </h3>
              <div className="overflow-x-auto rounded-lg border border-white/10">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-white/5 text-left">
                      <th className="px-3 py-2 font-semibold text-gray-300">Item</th>
                      <th className="px-3 py-2 font-semibold text-gray-300">Table</th>
                      <th className="px-3 py-2 font-semibold text-gray-300">Rarity</th>
                      <th className="px-3 py-2 font-semibold text-gray-300">Rate / Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {catalogHits.map((h, i) => (
                      <tr
                        key={i}
                        className="border-t border-white/5 hover:bg-white/5 cursor-pointer"
                        onClick={() => jumpToCatalogHit(h)}
                      >
                        <td className="px-3 py-2 text-gray-200">
                          <span className="inline-flex items-center gap-2">
                            {itemImage(h.name) && (
                              <img
                                src={itemImage(h.name)}
                                alt=""
                                loading="lazy"
                                className="h-7 w-7 object-contain rounded shrink-0"
                                onError={(e) => {
                                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                                }}
                              />
                            )}
                            {h.name}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-gray-400">
                          {h.table} <span className="text-gray-600">({h.dataset})</span>
                        </td>
                        <td className="px-3 py-2">{h.rarity ? <RarityBadge value={h.rarity} /> : '—'}</td>
                        <td className="px-3 py-2 text-gray-300">{h.rate || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-gray-500 text-xs mt-2">Tap a row to open its catalog table.</p>
            </div>
          )}
        </div>
      )}

      {/* Content (hidden while searching) */}
      {!q && (
        <div className="lg:flex lg:gap-6">
          {/* Desktop sidebar nav */}
          <aside className="hidden lg:block w-60 shrink-0">
            <div className="sticky top-20 flex flex-col gap-1.5">
              {GAME_INFO.map((s) => navButton(s, s.id === active.id))}
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            {/* Mobile pill nav */}
            <div className="flex flex-wrap gap-2 mb-5 lg:hidden">
              {GAME_INFO.map((s) => navButton(s, s.id === active.id))}
            </div>

            <div key={active.id}>
              <h3 className="text-xl font-bold text-white mb-1">{active.title}</h3>
              <p className="text-yellow-200/70 text-sm mb-4">{active.subtitle}</p>

              {active.intro && <p className="text-gray-300 text-sm leading-relaxed mb-4">{active.intro}</p>}

              {active.callouts && active.callouts.map((c, i) => {
                const style = CALLOUT_STYLES[c.tone];
                const Icon = style.icon;
                return (
                  <div key={i} className={`flex gap-2 rounded-lg border px-4 py-3 mb-3 ${style.border} ${style.bg}`}>
                    <Icon size={16} className="shrink-0 mt-0.5 text-white" />
                    <p className="text-gray-200 text-sm leading-relaxed">
                      <span className="font-bold">{style.label}: </span>
                      {c.text}
                    </p>
                  </div>
                );
              })}

              {active.cards && (
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 mb-5">
                  {active.cards.map((card, i) => {
                    const img = itemImage(card.image ?? card.title);
                    return (
                      <div key={i} className="bg-black/20 rounded-lg px-4 py-3 border border-white/5">
                        <div className="flex items-start gap-3">
                          {img && (
                            <img
                              src={img}
                              alt={card.title}
                              loading="lazy"
                              className="h-14 w-14 object-contain rounded shrink-0 bg-white/5"
                              onError={(e) => {
                                (e.currentTarget as HTMLImageElement).style.display = 'none';
                              }}
                            />
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-white text-sm font-bold">{card.title}</span>
                              {card.badge && (
                                <span
                                  className="text-[11px] font-semibold px-2 py-0.5 rounded-full border"
                                  style={{
                                    color: card.badgeColor ?? '#facc15',
                                    borderColor: card.badgeColor ?? '#facc15',
                                    backgroundColor: 'rgba(255,255,255,0.05)',
                                  }}
                                >
                                  {card.badge}
                                </span>
                              )}
                            </div>
                            {card.subtitle && <p className="text-gray-400 text-xs mt-1">{card.subtitle}</p>}
                          </div>
                        </div>
                        {card.body && <p className="text-gray-300 text-sm leading-relaxed mt-2">{card.body}</p>}
                      </div>
                    );
                  })}
                </div>
              )}

              {active.items && (
                <ul className="space-y-3 mb-5">
                  {active.items.map((item, i) => (
                    <li
                      key={i}
                      className="text-gray-300 text-sm leading-relaxed bg-black/20 rounded-lg px-4 py-3 border border-white/5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {active.tables && active.tables.map((t, i) => (
                <div key={i}>
                  <DataTable title={t.title} columns={t.columns} rows={t.rows} note={t.note} />
                </div>
              ))}

              {active.catalog && (
                <div className="mb-5">
                  <CatalogBrowser
                    kind={active.catalog === 'auras' ? 'auras' : 'all'}
                    seedQuery={catalogSeed?.query}
                    seedNonce={catalogSeed?.nonce}
                  />
                </div>
              )}

              {active.links && (
                <ul className="space-y-2 mb-5">
                  {active.links.map((l, i) => (
                    <li key={i} className="bg-black/20 rounded-lg px-4 py-3 border border-white/5">
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-yellow-300 text-sm font-semibold hover:text-yellow-200 inline-flex items-center gap-1.5"
                      >
                        {l.label}
                        <ExternalLink size={13} />
                      </a>
                      {l.note && <p className="text-gray-500 text-xs mt-1">{l.note}</p>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <p className="text-gray-500 text-xs mt-6 pt-4 border-t border-white/5 leading-relaxed">
        Sources: Master Knowledge File v3.8 (Nov 15, 2026) · May 2025 CommunityOne guide ·
        Sep 2026 community guides · World Zero Fandom wiki (item images, verified Dec 6, 2026).
        Class tier notes are September 2026 consensus and predate Crusader and the Oct 30,
        2026 balance changes. Codes expire fast — a code only counts as working once it
        redeems in-game. This wiki is display-only and never touches your tracker data.
        Last updated {WIKI_LAST_UPDATED}.
      </p>
    </div>
  );
}
