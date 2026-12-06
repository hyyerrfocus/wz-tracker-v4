// Sortable data table with rarity color badges and optional item thumbnails.
// Shared by the wiki guide tables and the catalog browser.

import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react';
import { itemImage } from '../data/images';

export const RARITY_ORDER: Record<string, number> = {
  'very common': 0,
  common: 1,
  uncommon: 2,
  rare: 3,
  'very rare': 4,
  'ultra rare': 5,
};

const RARITY_COLORS: Record<string, string> = {
  'very common': 'bg-slate-500/20 text-slate-300 border-slate-500/40',
  common: 'bg-gray-500/20 text-gray-300 border-gray-500/40',
  uncommon: 'bg-green-500/20 text-green-300 border-green-500/40',
  rare: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
  'very rare': 'bg-purple-500/20 text-purple-300 border-purple-500/40',
  'ultra rare': 'bg-amber-500/20 text-amber-300 border-amber-500/40',
};

export function isRarity(value: string): boolean {
  return value.trim().toLowerCase() in RARITY_ORDER;
}

export function RarityBadge({ value }: { value: string }) {
  const key = value.trim().toLowerCase();
  const cls = RARITY_COLORS[key] || 'bg-white/10 text-gray-300 border-white/20';
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold border whitespace-nowrap ${cls}`}>
      {value}
    </span>
  );
}

function sortValue(v: string): { num: number | null; str: string } {
  const lower = v.trim().toLowerCase();
  if (lower in RARITY_ORDER) return { num: RARITY_ORDER[lower], str: lower };
  const inMatch = v.match(/1 in ([\d,]+)/i);
  if (inMatch) return { num: parseFloat(inMatch[1].replace(/,/g, '')), str: lower };
  const m = v.replace(/,/g, '').match(/-?\d+(\.\d+)?/);
  if (m) return { num: parseFloat(m[0]), str: lower };
  return { num: null, str: lower };
}

interface DataTableProps {
  columns: string[];
  rows: string[][];
  title?: string;
  note?: string;
  /** Show a thumbnail next to the first-column value when a verified image exists. */
  showImages?: boolean;
  /** Which column holds the item name (thumbnails render there). Defaults to 0. */
  imageCol?: number;
  /** Cap the visible height with a scroll (for long result lists). */
  maxHeight?: string;
}

export default function DataTable({ columns, rows, title, note, showImages = true, maxHeight, imageCol = 0 }: DataTableProps) {
  const [sort, setSort] = useState<{ col: number; dir: 1 | -1 } | null>(null);

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const { col, dir } = sort;
    return [...rows].sort((a, b) => {
      const av = sortValue(a[col] ?? '');
      const bv = sortValue(b[col] ?? '');
      if (av.num !== null && bv.num !== null) return (av.num - bv.num) * dir;
      return av.str.localeCompare(bv.str) * dir;
    });
  }, [rows, sort]);

  const toggleSort = (col: number) => {
    setSort((prev) =>
      prev && prev.col === col ? { col, dir: prev.dir === 1 ? -1 : 1 } : { col, dir: 1 }
    );
  };

  return (
    <div className="mb-5">
      {title && <h4 className="text-sm font-bold text-yellow-200 mb-2">{title}</h4>}
      <div className="overflow-x-auto rounded-lg border border-white/10" style={maxHeight ? { maxHeight, overflowY: 'auto' } : undefined}>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-white/5 text-left">
              {columns.map((c, i) => (
                <th key={i} className="px-3 py-2 font-semibold text-gray-300 whitespace-nowrap">
                  <button
                    onClick={() => toggleSort(i)}
                    className="inline-flex items-center gap-1 hover:text-yellow-300 transition-colors"
                    title="Click to sort"
                  >
                    {c}
                    {sort && sort.col === i ? (
                      sort.dir === 1 ? <ArrowUp size={12} /> : <ArrowDown size={12} />
                    ) : (
                      <ChevronsUpDown size={12} className="text-gray-600" />
                    )}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, ri) => (
              <tr key={ri} className="border-t border-white/5 hover:bg-white/5">
                {row.map((cell, ci) => (
                  <td key={ci} className="px-3 py-2 text-gray-300 align-middle">
                    {ci === imageCol && showImages && itemImage(cell) ? (
                      <span className="inline-flex items-center gap-2">
                        <img
                          src={itemImage(cell)}
                          alt=""
                          loading="lazy"
                          className="h-7 w-7 object-contain rounded shrink-0"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).style.display = 'none';
                          }}
                        />
                        <span>{cell}</span>
                      </span>
                    ) : isRarity(cell) ? (
                      <RarityBadge value={cell} />
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="text-gray-500 text-xs mt-2 leading-relaxed">{note}</p>}
    </div>
  );
}
