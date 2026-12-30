import { useMemo, useState } from 'react';
import { Check, Printer, RotateCcw, Save } from 'lucide-react';
import {
  CONFIDENCE_OPTIONS,
  ConfidenceLevel,
  CRITERIA_GROUPS,
  CriterionKey,
  DiagnosisResultItem,
  DiagnosisSelections,
  runCornDiagnosis,
} from '../data/cornExpertSystem';
import { CornImage } from './CornImage';

interface DiagnosaViewProps {
  onSaveDiagnosis: (params: {
    lahanName: string;
    notes: string;
    selections: DiagnosisSelections;
    topResult: DiagnosisResultItem;
  }) => Promise<void>;
  onGoToRiwayat: () => void;
}

const EMPTY_SELECTIONS: DiagnosisSelections = {
  ketinggian: '',
  curahHujan: '',
  jenisTanah: '',
  phTanah: '',
  suhu: '',
  irigasi: '',
  tujuanTanam: '',
};

const DEFAULT_CONFIDENCE: Record<CriterionKey, ConfidenceLevel> = {
  ketinggian: 1,
  curahHujan: 1,
  jenisTanah: 1,
  phTanah: 1,
  suhu: 1,
  irigasi: 1,
  tujuanTanam: 1,
};

export function DiagnosaView({ onSaveDiagnosis, onGoToRiwayat }: DiagnosaViewProps) {
  const [selections, setSelections] = useState<DiagnosisSelections>(EMPTY_SELECTIONS);
  const [confidence, setConfidence] = useState<Record<CriterionKey, ConfidenceLevel>>(DEFAULT_CONFIDENCE);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [lahanName, setLahanName] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const selectedCount = useMemo(
    () => Object.values(selections).filter(Boolean).length,
    [selections]
  );

  const allComplete = selectedCount === CRITERIA_GROUPS.length;

  const results = useMemo(() => {
    if (!hasAnalyzed) return [];
    return runCornDiagnosis(selections, confidence);
  }, [hasAnalyzed, selections, confidence]);

  const topResult = results[0] ?? null;

  const handleSelectOption = (key: CriterionKey, code: string) => {
    setSelections((prev) => ({ ...prev, [key]: code }));
    setSaveSuccess(false);
    setFormError(null);
  };

  const handleAnalyze = () => {
    if (!allComplete) {
      setFormError('Lengkapi seluruh 7 parameter lahan terlebih dahulu agar hasil diagnosa akurat.');
      return;
    }
    setFormError(null);
    setSaveSuccess(false);
    setHasAnalyzed(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setSelections(EMPTY_SELECTIONS);
    setConfidence(DEFAULT_CONFIDENCE);
    setHasAnalyzed(false);
    setLahanName('');
    setNotes('');
    setSaveSuccess(false);
    setFormError(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topResult) return;
    if (!lahanName.trim()) {
      setFormError('Masukkan nama atau lokasi lahan sebelum menyimpan ke riwayat.');
      return;
    }
    setSaving(true);
    setFormError(null);
    try {
      await onSaveDiagnosis({
        lahanName: lahanName.trim(),
        notes: notes.trim(),
        selections,
        topResult,
      });
      setSaveSuccess(true);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Gagal menyimpan hasil diagnosa.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (hasAnalyzed && topResult) {
    return (
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#526056] mb-1.5">
              Hasil Inferensi · Forward Chaining &amp; Certainty Factor
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[#152019]">
              Rekomendasi Bibit Jagung
            </h1>
          </div>
          <div className="flex items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#152019] bg-white hover:bg-[#EBEEE9] border border-[#E2E6E0] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cetak Laporan</span>
            </button>
            <button
              type="button"
              onClick={() => setHasAnalyzed(false)}
              className="px-4 py-2 text-xs font-medium text-[#152019] bg-white hover:bg-[#EBEEE9] border border-[#E2E6E0] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Ubah Parameter
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#526056] hover:text-[#152019] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ulangi</span>
            </button>
          </div>
        </div>

        {/* Top Recommendation Feature Card */}
        <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-white border border-[#E2E6E0] rounded-xl overflow-hidden">
          <div className="lg:col-span-5 relative min-h-[240px] bg-[#ECEFE9]">
            <CornImage
              src={topResult.variety.image}
              alt={`Foto varietas jagung ${topResult.variety.name}`}
              className="w-full h-full object-cover object-center"
              fallbackTitle={topResult.variety.name}
            />
          </div>

          <div className="lg:col-span-7 p-6 lg:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="text-xs text-[#526056]">
                  <span>Rekomendasi Utama</span>
                  <span aria-hidden="true"> · </span>
                  <span>{topResult.variety.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="tabular-nums">
                    {topResult.matchedCount} dari {topResult.totalInputs} aturan cocok
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-bold font-mono tabular-nums text-[#1F6E3D]">
                    {topResult.cfScore}%
                  </span>
                  <span className="block text-[11px] text-[#526056]">Kesesuaian CF</span>
                </div>
              </div>

              <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-[#152019] mb-2">
                {topResult.variety.name}
              </h2>
              <p className="text-sm text-[#526056] leading-relaxed mb-5">
                {topResult.variety.summary}
              </p>

              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#E2E6E0] text-xs">
                <div>
                  <dt className="text-[#526056] mb-0.5">Potensi Hasil</dt>
                  <dd className="font-semibold text-[#152019] tabular-nums">
                    {topResult.variety.yieldPotential}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#526056] mb-0.5">Umur Panen</dt>
                  <dd className="font-semibold text-[#152019] tabular-nums">
                    {topResult.variety.harvestDays}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#526056] mb-0.5">Elevasi Ideal</dt>
                  <dd className="font-semibold text-[#152019] tabular-nums">
                    {topResult.variety.elevationRange}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#526056] mb-0.5">Jarak Tanam</dt>
                  <dd className="font-semibold text-[#152019] tabular-nums">
                    {topResult.variety.spacing}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pt-4 border-t border-[#E2E6E0] text-xs text-[#526056] space-y-1">
              <p>
                <span className="font-semibold text-[#152019]">Ketahanan:</span>{' '}
                {topResult.variety.diseaseResistance}
              </p>
              <p>
                <span className="font-semibold text-[#152019]">Rekomendasi Pupuk:</span>{' '}
                {topResult.variety.fertilizerGuide}
              </p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Matched Rules Explanation */}
          <section className="lg:col-span-7 bg-white border border-[#E2E6E0] rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E6E0]">
              <h3 className="text-base font-semibold text-[#152019]">
                Penjelasan Aturan Pakar Terpenuhi
              </h3>
              <p className="text-xs text-[#526056] mt-0.5">
                Rincian alasan kecocokan {topResult.variety.name} berdasarkan fakta lahan Anda.
              </p>
            </div>

            {topResult.matchedRules.length === 0 ? (
              <p className="p-6 text-sm text-[#526056]">
                Tidak ada kecocokan aturan langsung. Coba sesuaikan kombinasi parameter lahan.
              </p>
            ) : (
              <ul className="divide-y divide-[#E2E6E0]">
                {topResult.matchedRules.map((rule) => (
                  <li key={rule.code} className="px-6 py-4 flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs text-[#526056] mb-0.5">
                        <span className="font-mono font-medium text-[#1F6E3D]">{rule.code}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{rule.criterionTitle}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="text-[#152019] font-medium">{rule.label}</span>
                      </div>
                      <p className="text-sm text-[#526056] leading-relaxed">
                        {rule.reason}
                      </p>
                    </div>
                    <div className="text-right shrink-0 font-mono text-xs tabular-nums text-[#526056]">
                      <div>CF {rule.cfPartial.toFixed(2)}</div>
                      <div className="text-[11px]">Bobot {rule.expertWeight.toFixed(2)}</div>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {topResult.unmatchedCriteria.length > 0 && (
              <div className="px-6 py-3.5 border-t border-[#E2E6E0] bg-[#F7F8F6] text-xs text-[#526056]">
                Parameter yang perlu penyesuaian tambahan:{' '}
                <span className="font-medium text-[#152019]">
                  {topResult.unmatchedCriteria.join(', ')}
                </span>
              </div>
            )}
          </section>

          {/* Save to Firestore Form */}
          <section className="lg:col-span-5 bg-white border border-[#E2E6E0] rounded-xl p-6 no-print">
            <h3 className="text-base font-semibold text-[#152019] mb-1">
              Simpan ke Riwayat Diagnosa
            </h3>
            <p className="text-xs text-[#526056] leading-relaxed mb-5">
              Arsipkan hasil rekomendasi ini ke akun Anda untuk dibandingkan pada musim tanam berikutnya.
            </p>

            {saveSuccess ? (
              <div className="space-y-4">
                <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#EEF6F0] border border-[#C6E0CE] text-xs text-[#195731]">
                  <Check className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Hasil diagnosa untuk <strong>{lahanName}</strong> berhasil disimpan ke riwayat.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onGoToRiwayat}
                  className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#1F6E3D] hover:bg-[#185730] rounded-lg transition-colors"
                >
                  Buka Riwayat Diagnosa
                </button>
              </div>
            ) : (
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label htmlFor="lahanName" className="block text-xs font-medium text-[#152019] mb-1.5">
                    Nama / Lokasi Lahan
                  </label>
                  <input
                    id="lahanName"
                    type="text"
                    required
                    maxLength={100}
                    value={lahanName}
                    onChange={(e) => setLahanName(e.target.value)}
                    placeholder="Contoh: Lahan Blok A Bantul"
                    className="w-full px-3.5 py-2 text-sm bg-[#F7F8F6] border border-[#E2E6E0] rounded-lg text-[#152019] placeholder:text-[#7D8A80] focus:outline-none focus:ring-2 focus:ring-[#1F6E3D]/25 focus:border-[#1F6E3D]"
                  />
                </div>

                <div>
                  <label htmlFor="notes" className="block text-xs font-medium text-[#152019] mb-1.5">
                    Catatan Tambahan (Opsional)
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    maxLength={500}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Misalnya: rencana tanam awal musim hujan, luas 0,5 ha"
                    className="w-full px-3.5 py-2 text-sm bg-[#F7F8F6] border border-[#E2E6E0] rounded-lg text-[#152019] placeholder:text-[#7D8A80] focus:outline-none focus:ring-2 focus:ring-[#1F6E3D]/25 focus:border-[#1F6E3D]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs text-[#9C2F27]">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1F6E3D] hover:bg-[#185730] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>{saving ? 'Menyimpan...' : 'Simpan Riwayat'}</span>
                </button>
              </form>
            )}
          </section>
        </div>

        {/* Full Ranking Table */}
        <section className="bg-white border border-[#E2E6E0] rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E2E6E0]">
            <h3 className="text-base font-semibold text-[#152019]">
              Perbandingan Peringkat Alternatif Varietas
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-[#E2E6E0] bg-[#F7F8F6] text-xs font-medium text-[#526056]">
                  <th className="px-6 py-3 w-16">Rank</th>
                  <th className="px-6 py-3">Varietas</th>
                  <th className="px-6 py-3">Kategori</th>
                  <th className="px-6 py-3">Umur Panen</th>
                  <th className="px-6 py-3">Aturan Cocok</th>
                  <th className="px-6 py-3 text-right">Kesesuaian CF</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E6E0]">
                {results.slice(0, 6).map((item, idx) => (
                  <tr key={item.variety.id} className="hover:bg-[#F7F8F6]">
                    <td className="px-6 py-3 font-mono text-xs tabular-nums text-[#526056]">
                      0{idx + 1}
                    </td>
                    <td className="px-6 py-3 font-semibold text-[#152019] whitespace-nowrap">
                      {item.variety.name}
                    </td>
                    <td className="px-6 py-3 text-xs text-[#526056] whitespace-nowrap">
                      {item.variety.category}
                    </td>
                    <td className="px-6 py-3 text-xs text-[#526056] whitespace-nowrap tabular-nums">
                      {item.variety.harvestDays}
                    </td>
                    <td className="px-6 py-3 text-xs font-mono tabular-nums text-[#526056]">
                      {item.matchedCount}/{item.totalInputs}
                    </td>
                    <td className="px-6 py-3 text-right">
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          item.cfScore >= 75
                            ? 'text-[#1F6E3D]'
                            : item.cfScore >= 50
                              ? 'text-[#B47812]'
                              : 'text-[#526056]'
                        }`}
                      >
                        {item.cfScore}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#526056] mb-1.5">
            Konsultasi Sistem Pakar
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#152019]">
            Diagnosa Kondisi Lahan
          </h1>
          <p className="text-sm text-[#526056] mt-1.5 max-w-2xl leading-relaxed">
            Pilih kondisi yang paling mendekati lahan Anda pada seluruh 7 kriteria berikut, lalu atur tingkat keyakinan pengamatan jika diperlukan.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-mono tabular-nums text-[#526056]">
            Terisi {selectedCount}/{CRITERIA_GROUPS.length}
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#526056] hover:text-[#152019] whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Subtle Progress Hairline */}
      <div className="h-1.5 bg-[#E2E6E0] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#1F6E3D] transition-all duration-200"
          style={{ width: `${(selectedCount / CRITERIA_GROUPS.length) * 100}%` }}
        />
      </div>

      {/* Criteria Form List */}
      <div className="bg-white border border-[#E2E6E0] rounded-xl divide-y divide-[#E2E6E0]">
        {CRITERIA_GROUPS.map((group, idx) => {
          const selectedValue = selections[group.key];
          return (
            <div key={group.key} className="p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-[#152019]">
                    {idx + 1}. {group.title}
                  </h2>
                  <p className="text-xs text-[#526056] mt-0.5">
                    {group.description}
                  </p>
                </div>

                {selectedValue && (
                  <div className="flex items-center gap-2 shrink-0">
                    <label
                      htmlFor={`cf-${group.key}`}
                      className="text-xs text-[#526056] whitespace-nowrap"
                    >
                      Keyakinan:
                    </label>
                    <select
                      id={`cf-${group.key}`}
                      value={confidence[group.key]}
                      onChange={(e) =>
                        setConfidence((prev) => ({
                          ...prev,
                          [group.key]: Number(e.target.value) as ConfidenceLevel,
                        }))
                      }
                      className="text-xs px-2.5 py-1.5 bg-[#F7F8F6] border border-[#E2E6E0] rounded-md text-[#152019] focus:outline-none focus:ring-2 focus:ring-[#1F6E3D]/25"
                    >
                      {CONFIDENCE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {group.options.map((option) => {
                  const active = selectedValue === option.code;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => handleSelectOption(group.key, option.code)}
                      aria-pressed={active}
                      className={`text-left p-4 rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6E3D] ${
                        active
                          ? 'bg-[#EEF6F0] border-[#1F6E3D] text-[#152019]'
                          : 'bg-[#F7F8F6]/60 hover:bg-[#F7F8F6] border-[#E2E6E0] text-[#152019]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-sm font-semibold text-[#152019]">
                          {option.label}
                        </span>
                        <span className="font-mono text-[11px] text-[#526056] shrink-0">
                          {option.code}
                        </span>
                      </div>
                      <p className="text-xs text-[#526056] leading-relaxed">
                        {option.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Submit Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#E2E6E0] rounded-xl p-5">
        <div className="text-sm text-[#526056]">
          {formError ? (
            <span role="alert" className="text-[#9C2F27] font-medium">
              {formError}
            </span>
          ) : allComplete ? (
            <span className="text-[#152019] font-medium">
              Semua parameter telah lengkap. Klik tombol untuk memproses rekomendasi.
            </span>
          ) : (
            <span>
              Masih ada <strong className="font-mono tabular-nums text-[#152019]">{CRITERIA_GROUPS.length - selectedCount}</strong> parameter yang belum dipilih.
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAnalyze}
          className="px-6 py-2.5 text-sm font-semibold text-white bg-[#1F6E3D] hover:bg-[#185730] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6E3D]"
        >
          Proses Diagnosa
        </button>
      </div>
    </div>
  );
}
