import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  CORN_VARIETIES,
  CornVariety,
  VarietyCategory,
} from '../data/cornExpertSystem';
import { CornImage } from './CornImage';

const FILTER_CATEGORIES: ('Semua' | VarietyCategory)[] = [
  'Semua',
  'Hibrida',
  'Manis',
  'Pulut',
  'Komposit',
];

export function VarietasView({ onStartDiagnosa }: { onStartDiagnosa: () => void }) {
  const [category, setCategory] = useState<'Semua' | VarietyCategory>('Semua');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<CornVariety | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CORN_VARIETIES.filter((v) => {
      const matchCat = category === 'Semua' || v.category === category;
      const matchQuery =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.summary.toLowerCase().includes(q) ||
        v.diseaseResistance.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, search]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#526056] mb-1.5">
            Basis Pengetahuan Agronomi
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#152019]">
            Katalog Varietas Jagung
          </h1>
          <p className="text-sm text-[#526056] mt-1.5 max-w-2xl">
            Referensi karakter adaptasi, potensi hasil, ketahanan penyakit, dan panduan budidaya dari 9 varietas jagung di Indonesia.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartDiagnosa}
          className="px-4 py-2 text-xs font-semibold text-white bg-[#1F6E3D] hover:bg-[#185730] rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          Cocokkan dengan Lahan
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E9EDE7] rounded-lg w-fit"
          role="tablist"
          aria-label="Filter kategori varietas"
        >
          {FILTER_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#152019] shadow-xs'
                    : 'text-[#526056] hover:text-[#152019]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-[#7D8A80] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama atau ketahanan..."
            aria-label="Cari varietas jagung"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E6E0] rounded-lg text-[#152019] placeholder:text-[#7D8A80] focus:outline-none focus:ring-2 focus:ring-[#1F6E3D]/25 focus:border-[#1F6E3D]"
          />
        </div>
      </div>

      {/* Variety Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E2E6E0] rounded-xl p-10 text-center">
          <p className="text-sm text-[#526056]">
            Tidak ditemukan varietas yang sesuai dengan pencarian Anda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelected(item)}
              className="group bg-white border border-[#E2E6E0] hover:border-[#1F6E3D]/50 rounded-xl overflow-hidden cursor-pointer transition-colors flex flex-col"
            >
              <div className="aspect-[4/3] bg-[#ECEFE9] overflow-hidden">
                <CornImage
                  src={item.image}
                  alt={`Foto jagung ${item.name}`}
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  fallbackTitle={item.name}
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="text-xs text-[#526056] mb-1 tabular-nums">
                    <span>{item.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.harvestDays}</span>
                  </div>
                  <h2 className="text-lg font-bold text-[#152019] mb-1.5">
                    {item.name}
                  </h2>
                  <p className="text-sm text-[#526056] leading-relaxed line-clamp-2">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2E6E0] flex items-center justify-between text-xs">
                  <span className="font-mono tabular-nums text-[#152019] font-medium">
                    {item.elevationRange}
                  </span>
                  <span className="font-semibold text-[#1F6E3D] group-hover:underline">
                    Detail
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#0D1710]/55 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="variety-modal-title"
        >
          <div
            className="bg-white border border-[#E2E6E0] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] max-h-64 w-full bg-[#ECEFE9] relative overflow-hidden">
              <CornImage
                src={selected.image}
                alt={`Foto jagung ${selected.name}`}
                className="w-full h-full object-cover"
                fallbackTitle={selected.name}
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Tutup detail varietas"
                className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-white/95 hover:bg-white text-[#152019] flex items-center justify-center border border-[#E2E6E0]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 lg:p-7 space-y-5">
              <div>
                <div className="text-xs text-[#526056] mb-1 tabular-nums">
                  <span>{selected.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{selected.elevationRange}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{selected.harvestDays}</span>
                </div>
                <h2
                  id="variety-modal-title"
                  className="text-2xl font-bold text-[#152019] mb-2"
                >
                  {selected.name}
                </h2>
                <p className="text-sm text-[#526056] leading-relaxed">
                  {selected.summary}
                </p>
              </div>

              <dl className="divide-y divide-[#E2E6E0] text-sm border-y border-[#E2E6E0]">
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#526056]">Potensi Hasil</dt>
                  <dd className="font-medium text-[#152019] tabular-nums">{selected.yieldPotential}</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#526056]">Ketahanan Penyakit</dt>
                  <dd className="font-medium text-[#152019] sm:text-right">{selected.diseaseResistance}</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#526056]">Jarak Tanam</dt>
                  <dd className="font-medium text-[#152019] tabular-nums">{selected.spacing}</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#526056]">Panduan Pupuk</dt>
                  <dd className="font-medium text-[#152019] sm:text-right">{selected.fertilizerGuide}</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#526056]">Kebutuhan Air</dt>
                  <dd className="font-medium text-[#152019] sm:text-right">{selected.waterNeeds}</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#526056]">Keterangan</dt>
                  <dd className="font-medium text-[#152019] sm:text-right">{selected.originNote}</dd>
                </div>
              </dl>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 text-xs font-medium text-[#526056] hover:text-[#152019] rounded-lg"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(null);
                    onStartDiagnosa();
                  }}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1F6E3D] hover:bg-[#185730] rounded-lg transition-colors whitespace-nowrap"
                >
                  Uji Kecocokan Lahan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
