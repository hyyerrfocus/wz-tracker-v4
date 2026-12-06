// Catalog browser for the wiki — searchable, sortable chest/cosmetic tables
// parsed from the Master Knowledge File v3.8. Display-only.
// Mounts are NOT here — they have their own database table (src/data/mounts.ts).

import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  ACCESSORIES,
  AURA_CHESTS,
  COSMETIC_CHESTS,
  COSTUMES,
  WEAPON_SKINS,
} from '../data/catalogs';
import { MOUNTS } from '../data/mounts';
import DataTable, { RARITY_ORDER } from './DataTable';

// ---- raw shapes (the generated data files use inferred literal types) ---

interface ChestItem {
  name: string;
  rate: string;
  rarity: string;
}
interface ChestTable {
  name: string;
  year: string;
  cost: string;
  category: string;
  items: ChestItem[];
}
interface GenericTable {
  title: string;
  category: string;
  columns: string[];
  items: Record<string, string>[];
}

// ---- normalized table model --------------------------------------------

interface NormTable {
  title: string;
  subtitle: string;
  columns: string[];
  rows: string[][];
  nameIdx: number;
  rarityIdx: number;
  rateIdx: number;
}

function colIdx(columns: string[], re: RegExp): number {
  return columns.findIndex((c) => re.test(c));
}

function normChest(t: ChestTable): NormTable {
  return {
    title: t.name,
    subtitle: [t.year, t.cost ? `${t.cost} crystals` : '', t.category, `${t.items.length} items`]
      .filter(Boolean)
      .join(' · '),
    columns: ['Item', 'Rarity', 'Drop Rate'],
    rows: t.items.map((i) => [i.name, i.rarity, i.rate]),
    nameIdx: 0,
    rarityIdx: 1,
    rateIdx: 2,
  };
}

function normGeneric(t: GenericTable): NormTable {
  const keys = t.columns.map((c) => {
    const k = c.toLowerCase().replace(/ /g, '_');
    return k === 'weapon_type' ? 'group' : k;
  });
  const columns = t.columns;
  return {
    title: t.title,
    subtitle: [t.category, `${t.items.length} items`].filter(Boolean).join(' · '),
    columns,
    rows: t.items.map((it) => keys.map((k) => it[k] ?? '')),
    nameIdx: Math.max(0, colIdx(columns, /name|item|costume|mount|accessory/i)),
    rarityIdx: colIdx(columns, /rarity/i),
    rateIdx: Math.max(0, colIdx(columns, /drop|price|cost/i)),
  };
}

interface Dataset {
  label: string;
  tables: NormTable[];
  totalItems: number;
}

const DATASETS: Record<string, Dataset> = {
  chests: {
    label: 'Cosmetic Chests',
    tables: (COSMETIC_CHESTS as unknown as ChestTable[]).map(normChest),
    totalItems: (COSMETIC_CHESTS as unknown as ChestTable[]).reduce((n, t) => n + t.items.length, 0),
  },
  auras: {
    label: 'Aura Chests',
    tables: (AURA_CHESTS as unknown as ChestTable[]).map(normChest),
    totalItems: (AURA_CHESTS as unknown as ChestTable[]).reduce((n, t) => n + t.items.length, 0),
  },
  costumes: {
    label: 'Costumes',
    tables: (COSTUMES as unknown as GenericTable[]).map(normGeneric),
    totalItems: (COSTUMES as unknown as GenericTable[]).reduce((n, t) => n + t.items.length, 0),
  },
  skins: {
    label: 'Weapon Skins',
    tables: (WEAPON_SKINS as unknown as GenericTable[]).map(normGeneric),
    totalItems: (WEAPON_SKINS as unknown as GenericTable[]).reduce((n, t) => n + t.items.length, 0),
  },
  accessories: {
    label: 'Accessories',
    tables: (ACCESSORIES as unknown as GenericTable[]).map(normGeneric),
    totalItems: (ACCESSORIES as unknown as GenericTable[]).reduce((n, t) => n + t.items.length, 0),
  },
};

export function catalogItemCount(): number {
  return Object.values(DATASETS).reduce((n, d) => n + d.totalItems, 0);
}

export interface CatalogHit {
  name: string;
  table: string;
  dataset: string;
  datasetKey: string;
  rarity: string;
  rate: string;
}

/** Search every catalog dataset plus the mounts database. Used by the wiki's global search. */
export function searchCatalogs(q: string): CatalogHit[] {
  const query = q.trim().toLowerCase();
  if (!query) return [];
  const hits: CatalogHit[] = [];
  for (const [key, ds] of Object.entries(DATASETS)) {
    for (const t of ds.tables) {
      for (const row of t.rows) {
        if (row.join(' ').toLowerCase().includes(query)) {
          hits.push({
            name: row[t.nameIdx] ?? row[0],
            table: t.title,
            dataset: ds.label,
            datasetKey: key,
            rarity: t.rarityIdx >= 0 ? row[t.rarityIdx] ?? '' : '',
            rate: t.rateIdx >= 0 ? row[t.rateIdx] ?? '' : '',
          });
        }
      }
    }
  }
  for (const m of MOUNTS) {
    if (`${m.name} ${m.source} ${m.cost}`.toLowerCase().includes(query)) {
      hits.push({
        name: m.name,
        table: 'Mounts',
        dataset: 'Mounts',
        datasetKey: 'mounts',
        rarity: '',
        rate: m.cost,
      });
    }
  }
  return hits;
}

function rateValue(v: string): number | null {
  const inMatch = v.match(/1 in ([\d,]+)/i);
  if (inMatch) return parseFloat(inMatch[1].replace(/,/g, ''));
  const m = v.replace(/,/g, '').match(/-?\d+(\.\d+)?/);
  return m ? parseFloat(m[0]) : null;
}

// ---- component ----------------------------------------------------------

interface CatalogBrowserProps {
  /** 'auras' shows only aura chests; 'cosmetics' shows chests, costumes, skins, accessories. */
  kind: 'auras' | 'cosmetics';
  /** When set, seeds the browser's search box (from the wiki's global search). */
  seedQuery?: string;
  seedNonce?: number;
}

export default function CatalogBrowser({ kind, seedQuery, seedNonce }: CatalogBrowserProps) {
  const datasetKeys = kind === 'auras' ? ['auras'] : ['chests', 'costumes', 'skins', 'accessories'];
  const [dataset, setDataset] = useState(datasetKeys[0]);
  const [tableIdx, setTableIdx] = useState(0);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'rarity' | 'rate'>('rarity');

  useEffect(() => {
    if (seedQuery) setQuery(seedQuery);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seedNonce]);

  const ds = DATASETS[dataset];
  const table = ds.tables[Math.min(tableIdx, ds.tables.length - 1)];
  const q = query.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!q) return null;
    const hits: CatalogHit[] = [];
    for (const t of ds.tables) {
      for (const row of t.rows) {
        if (row.join(' ').toLowerCase().includes(q)) {
          hits.push({
            name: row[t.nameIdx] ?? row[0],
            table: t.title,
            dataset: ds.label,
            datasetKey: dataset,
            rarity: t.rarityIdx >= 0 ? row[t.rarityIdx] ?? '' : '',
            rate: t.rateIdx >= 0 ? row[t.rateIdx] ?? '' : '',
          });
        }
      }
    }
    return hits;
  }, [q, ds, dataset]);

  const sortedSearch = useMemo(() => {
    if (!searchResults) return null;
    const arr = [...searchResults];
    if (sortBy === 'name') arr.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'rarity')
      arr.sort((a, b) => (RARITY_ORDER[a.rarity.toLowerCase()] ?? 99) - (RARITY_ORDER[b.rarity.toLowerCase()] ?? 99));
    else if (sortBy === 'rate') {
      arr.sort((a, b) => {
        const av = rateValue(a.rate);
        const bv = rateValue(b.rate);
        if (av !== null && bv !== null) return av - bv;
        return a.rate.localeCompare(b.rate);
      });
    }
    return arr;
  }, [searchResults, sortBy]);

  const switchDataset = (key: string) => {
    setDataset(key);
    setTableIdx(0);
  };

  return (
    <div className="mt-2">
      <h4 className="text-sm font-bold text-yellow-200 mb-2">Catalog browser</h4>

      {datasetKeys.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {datasetKeys.map((key) => (
            <button
              key={key}
              onClick={() => switchDataset(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
                dataset === key
                  ? 'bg-yellow-500 text-black border-yellow-500'
                  : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/10'
              }`}
            >
              {DATASETS[key].label} · {DATASETS[key].totalItems}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-2 mb-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${ds.label.toLowerCase()} — try “Cerberus”, “Phoenix”…`}
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-black/50 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className="text-gray-500 text-xs font-semibold">Sort:</span>
          {(
            [
              ['rarity', 'Rarest first'],
              ['name', 'Name A–Z'],
              ['rate', 'Rate / price'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSortBy(key)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
                sortBy === key
                  ? 'bg-yellow-500 text-black border-yellow-500'
                  : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {q && sortedSearch ? (
        <div>
          <p className="text-gray-400 text-xs mb-2">
            {sortedSearch.length} result{sortedSearch.length === 1 ? '' : 's'} in {ds.label}
            {sortedSearch.length > 100 ? ' — showing the first 100' : ''}
          </p>
          {sortedSearch.length === 0 ? (
            <p className="text-gray-400 text-sm bg-black/20 rounded-lg px-4 py-3 border border-white/5">
              Nothing in {ds.label} matches “{query}”. Try a shorter word, or switch datasets.
            </p>
          ) : (
            <DataTable
              columns={['Item', 'Table', 'Rarity', 'Rate / Price']}
              rows={sortedSearch.slice(0, 100).map((h) => [h.name, h.table, h.rarity, h.rate])}
              maxHeight="480px"
            />
          )}
        </div>
      ) : (
        <div>
          {/* Flat table list — tap a table to open it. No dropdown. */}
          <div className="flex flex-wrap gap-1.5 mb-2">
            {ds.tables.map((t, i) => (
              <button
                key={t.title}
                onClick={() => setTableIdx(i)}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors border ${
                  table && t.title === table.title
                    ? 'bg-yellow-500 text-black border-yellow-500'
                    : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/10'
                }`}
              >
                {t.title}
              </button>
            ))}
          </div>
          <p className="text-gray-500 text-xs mb-2">
            {ds.tables.length} tables · {ds.totalItems} items
          </p>
          {table && (
            <div>
              <p className="text-gray-500 text-xs mb-2">{table.subtitle}</p>
              <DataTable columns={table.columns} rows={table.rows} imageCol={table.nameIdx} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
