import { useEffect, useMemo, useState } from 'react';
import { Pencil, Printer, Search, Trash2, X } from 'lucide-react';
import {
  CORN_VARIETIES,
  DiagnosisRecord,
  VarietyCategory,
} from '../data/cornExpertSystem';

interface RiwayatViewProps {
  records: DiagnosisRecord[];
  loading: boolean;
  initialRecord?: DiagnosisRecord | null;
  onClearInitialRecord?: () => void;
  onStartDiagnosa: () => void;
  onUpdateRecord: (id: string, lahanName: string, notes: string) => Promise<void>;
  onDeleteRecord: (id: string) => Promise<void>;
}

const CATEGORIES: ('Semua' | VarietyCategory)[] = ['Semua', 'Hibrida', 'Manis', 'Pulut', 'Komposit'];

export function RiwayatView({
  records,
  loading,
  initialRecord,
  onClearInitialRecord,
  onStartDiagnosa,
  onUpdateRecord,
  onDeleteRecord,
}: RiwayatViewProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'Semua' | VarietyCategory>('Semua');
  const [selected, setSelected] = useState<DiagnosisRecord | null>(initialRecord ?? null);
  const [editing, setEditing] = useState(false);
  const [editLahan, setEditLahan] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [modalError, setModalError] = useState<string | null>(null);

  useEffect(() => {
    if (initialRecord) {
      setSelected(initialRecord);
      setEditing(false);
      onClearInitialRecord?.();
    }
  }, [initialRecord, onClearInitialRecord]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return records.filter((rec) => {
      const matchCat = category === 'Semua' || rec.topCategory === category;
      const matchQ =
        !q ||
        rec.lahanName.toLowerCase().includes(q) ||
        rec.topVarietyName.toLowerCase().includes(q) ||
        rec.notes.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [records, search, category]);

  const formatDateTime = (date: Date | null) => {
    if (!date) return 'Baru saja';
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const openDetail = (rec: DiagnosisRecord) => {
    setSelected(rec);
    setEditing(false);
    setModalError(null);
    setEditLahan(rec.lahanName);
    setEditNotes(rec.notes);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    if (!editLahan.trim()) {
      setModalError('Nama lahan wajib diisi.');
      return;
    }
    setBusy(true);
    setModalError(null);
    try {
      await onUpdateRecord(selected.id, editLahan.trim(), editNotes.trim());
      setSelected({ ...selected, lahanName: editLahan.trim(), notes: editNotes.trim() });
      setEditing(false);
    } catch (err) {
      setModalError(err instanceof Error ? err.message : 'Gagal memperbarui catatan.');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    setBusy(true);
    setModalError(null);
    try {
      await onDeleteRecord(id);
      setConfirmDeleteId(null);
      if (selected?.id === id) {
        setSelected(null);
      }
    } catch (err) {
      setModalError(err instanceof Error ? err.message : 'Gagal menghapus riwayat.');
    } finally {
      setBusy(false);
    }
  };

  const selectedVarietyInfo = selected
    ? CORN_VARIETIES.find((v) => v.id === selected.topVarietyId)
    : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#526056] mb-1.5">
            Arsip Rekomendasi Pribadi
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#152019]">
            Riwayat Diagnosa
          </h1>
          <p className="text-sm text-[#526056] mt-1.5">
            Catatan hasil diagnosa bibit jagung yang tersimpan di akun Anda.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartDiagnosa}
          className="px-4 py-2 text-xs font-semibold text-white bg-[#1F6E3D] hover:bg-[#185730] rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          Diagnosa Baru
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E9EDE7] rounded-lg w-fit"
          role="tablist"
          aria-label="Filter kategori riwayat"
        >
          {CATEGORIES.map((cat) => {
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
            placeholder="Cari lahan atau varietas..."
            aria-label="Cari riwayat diagnosa"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E6E0] rounded-lg text-[#152019] placeholder:text-[#7D8A80] focus:outline-none focus:ring-2 focus:ring-[#1F6E3D]/25 focus:border-[#1F6E3D]"
          />
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white border border-[#E2E6E0] rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">
            {[1, 2, 3, 4].map((row) => (
              <div key={row} className="h-10 bg-[#F1F4EF] rounded animate-pulse" />
            ))}
          </div>
        ) : records.length === 0 ? (
          <div className="p-12 text-center">
            <h2 className="text-base font-semibold text-[#152019] mb-1">
              Belum Ada Riwayat Diagnosa
            </h2>
            <p className="text-sm text-[#526056] max-w-md mx-auto mb-5">
              Setelah Anda menjalankan diagnosa kondisi lahan dan menyimpan hasilnya, daftar rekomendasi akan muncul di sini.
            </p>
            <button
              type="button"
              onClick={onStartDiagnosa}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1F6E3D] hover:bg-[#185730] rounded-lg transition-colors whitespace-nowrap"
            >
              Mulai Diagnosa Pertama
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#526056]">
            Tidak ada riwayat yang cocok dengan filter saat ini.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-[#E2E6E0] bg-[#F7F8F6] text-xs font-medium text-[#526056]">
                  <th className="px-6 py-3">Tanggal</th>
                  <th className="px-6 py-3">Nama Lahan</th>
                  <th className="px-6 py-3">Rekomendasi</th>
                  <th className="px-6 py-3">Kategori</th>
                  <th className="px-6 py-3 text-right">Nilai CF</th>
                  <th className="px-6 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E6E0]">
                {filtered.map((rec) => (
                  <tr
                    key={rec.id}
                    className="hover:bg-[#F7F8F6] transition-colors"
                  >
                    <td className="px-6 py-3.5 text-xs text-[#526056] whitespace-nowrap tabular-nums">
                      {formatDateTime(rec.createdAt)}
                    </td>
                    <td className="px-6 py-3.5">
                      <button
                        type="button"
                        onClick={() => openDetail(rec)}
                        className="font-medium text-[#152019] hover:text-[#1F6E3D] text-left"
                      >
                        {rec.lahanName}
                      </button>
                      {rec.notes && (
                        <div className="text-xs text-[#526056] truncate max-w-[240px]">
                          {rec.notes}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-3.5 font-semibold text-[#1F6E3D] whitespace-nowrap">
                      {rec.topVarietyName}
                    </td>
                    <td className="px-6 py-3.5 text-xs text-[#526056] whitespace-nowrap">
                      {rec.topCategory}
                    </td>
                    <td className="px-6 py-3.5 text-right font-mono font-semibold tabular-nums text-[#152019] whitespace-nowrap">
                      {rec.confidenceScore}%
                    </td>
                    <td className="px-6 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openDetail(rec)}
                          className="text-xs font-medium text-[#1F6E3D] hover:underline px-1.5 py-1"
                        >
                          Detail
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(rec.id)}
                          aria-label={`Hapus riwayat ${rec.lahanName}`}
                          className="text-[#526056] hover:text-[#9C2F27] p-1 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {confirmDeleteId && (
        <div
          className="fixed inset-0 z-50 bg-[#0D1710]/55 flex items-center justify-center p-4"
          onClick={() => !busy && setConfirmDeleteId(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white border border-[#E2E6E0] rounded-xl max-w-sm w-full p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-base font-semibold text-[#152019]">
              Hapus Riwayat Diagnosa?
            </h2>
            <p className="text-sm text-[#526056] leading-relaxed">
              Catatan diagnosa ini akan dihapus permanen dari akun Anda.
            </p>
            {modalError && (
              <p className="text-xs text-[#9C2F27]">{modalError}</p>
            )}
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => setConfirmDeleteId(null)}
                className="px-4 py-2 text-xs font-medium text-[#526056] hover:text-[#152019]"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleDelete(confirmDeleteId)}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#9C2F27] hover:bg-[#7F241D] disabled:opacity-60 rounded-lg"
              >
                {busy ? 'Menghapus...' : 'Hapus'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail / Edit Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#0D1710]/55 flex items-center justify-center p-4"
          onClick={() => !busy && setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="riwayat-detail-title"
        >
          <div
            className="bg-white border border-[#E2E6E0] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 lg:p-7 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs text-[#526056] tabular-nums mb-1">
                  {formatDateTime(selected.createdAt)} · {selected.topCategory}
                </div>
                <h2 id="riwayat-detail-title" className="text-2xl font-bold text-[#152019]">
                  {selected.lahanName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Tutup detail riwayat"
                className="w-8 h-8 rounded-lg hover:bg-[#F7F8F6] text-[#526056] flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-[#F7F8F6] border border-[#E2E6E0] rounded-lg">
              <div>
                <div className="text-xs text-[#526056]">Rekomendasi Utama</div>
                <div className="text-lg font-bold text-[#1F6E3D]">
                  {selected.topVarietyName}
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold font-mono tabular-nums text-[#152019]">
                  {selected.confidenceScore}%
                </div>
                <div className="text-[11px] text-[#526056]">Certainty Factor</div>
              </div>
            </div>

            {editing ? (
              <form onSubmit={handleSaveEdit} className="space-y-4 border border-[#E2E6E0] rounded-lg p-4">
                <div>
                  <label htmlFor="editLahan" className="block text-xs font-medium text-[#152019] mb-1">
                    Nama Lahan
                  </label>
                  <input
                    id="editLahan"
                    type="text"
                    required
                    maxLength={100}
                    value={editLahan}
                    onChange={(e) => setEditLahan(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#F7F8F6] border border-[#E2E6E0] rounded-lg text-[#152019]"
                  />
                </div>
                <div>
                  <label htmlFor="editNotes" className="block text-xs font-medium text-[#152019] mb-1">
                    Catatan
                  </label>
                  <textarea
                    id="editNotes"
                    rows={3}
                    maxLength={500}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#F7F8F6] border border-[#E2E6E0] rounded-lg text-[#152019]"
                  />
                </div>
                {modalError && <p className="text-xs text-[#9C2F27]">{modalError}</p>}
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="px-3.5 py-2 text-xs font-medium text-[#526056]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#1F6E3D] hover:bg-[#185730] disabled:opacity-60 rounded-lg"
                  >
                    {busy ? 'Menyimpan...' : 'Simpan Perubahan'}
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div>
                  <h3 className="text-xs font-semibold text-[#152019] mb-2">
                    Parameter Lahan Tercatat
                  </h3>
                  <dl className="divide-y divide-[#E2E6E0] text-sm border-y border-[#E2E6E0]">
                    {[
                      ['Ketinggian Lahan', selected.inputSummary.ketinggian],
                      ['Curah Hujan', selected.inputSummary.curahHujan],
                      ['Jenis Tanah', selected.inputSummary.jenisTanah],
                      ['pH Tanah', selected.inputSummary.phTanah],
                      ['Suhu Rata-rata', selected.inputSummary.suhu],
                      ['Irigasi', selected.inputSummary.irigasi],
                      ['Tujuan Tanam', selected.inputSummary.tujuanTanam],
                    ].map(([label, val]) => (
                      <div key={label} className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-[#526056]">{label}</dt>
                        <dd className="font-medium text-[#152019] sm:text-right">{val}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {selected.notes && (
                  <div className="text-sm">
                    <div className="text-xs font-semibold text-[#152019] mb-1">Catatan</div>
                    <p className="text-[#526056] leading-relaxed">{selected.notes}</p>
                  </div>
                )}

                {selectedVarietyInfo && (
                  <div className="text-xs text-[#526056] leading-relaxed bg-[#F7F8F6] rounded-lg p-3.5 border border-[#E2E6E0]">
                    <strong className="text-[#152019]">Panduan singkat:</strong>{' '}
                    Jarak tanam {selectedVarietyInfo.spacing} · Panen {selectedVarietyInfo.harvestDays} · {selectedVarietyInfo.fertilizerGuide}
                  </div>
                )}
              </>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E2E6E0] no-print">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(selected.id)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9C2F27] hover:underline"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hapus</span>
              </button>

              <div className="flex items-center gap-2">
                {!editing && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditLahan(selected.lahanName);
                      setEditNotes(selected.notes);
                      setEditing(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#152019] bg-white hover:bg-[#EBEEE9] border border-[#E2E6E0] rounded-lg"
                  >
                    <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Edit Catatan</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#152019] bg-white hover:bg-[#EBEEE9] border border-[#E2E6E0] rounded-lg"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Cetak</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
