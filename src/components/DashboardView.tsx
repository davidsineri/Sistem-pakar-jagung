import { useState } from 'react';
import { ArrowRight, BookOpen, Clock, Layers, Sprout, Users } from 'lucide-react';
import {
  CORN_VARIETIES,
  CRITERIA_GROUPS,
  DiagnosisRecord,
  HERO_CORN_IMAGE,
} from '../data/cornExpertSystem';
import { CornImage } from './CornImage';

export type AppRoute = 'beranda' | 'diagnosa' | 'varietas' | 'riwayat' | 'petunjuk' | 'tentang';

interface DashboardViewProps {
  userName: string;
  diagnoses: DiagnosisRecord[];
  loadingHistory: boolean;
  onNavigate: (route: AppRoute) => void;
  onOpenRecord: (record: DiagnosisRecord) => void;
}

export function DashboardView({
  userName,
  diagnoses,
  loadingHistory,
  onNavigate,
  onOpenRecord,
}: DashboardViewProps) {
  const [showInlineHistory, setShowInlineHistory] = useState(false);

  const latestRecord = diagnoses[0] ?? null;

  const formatDate = (date: Date | null) => {
    if (!date) return 'Baru saja';
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(date);
  };

  return (
    <div className="space-y-10">
      {/* Hero Split Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-white border border-[#E2E6E0] rounded-xl overflow-hidden">
        <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#526056] mb-3">
              Selamat datang, {userName}
            </p>
            <h1 className="text-3xl lg:text-[40px] font-bold tracking-tight leading-[1.15] text-[#152019] text-balance mb-4">
              Sistem Pakar Rekomendasi Bibit Jagung
            </h1>
            <p className="text-[15px] text-[#526056] leading-relaxed max-w-xl">
              Gunakan basis pengetahuan agronomi ini untuk menentukan varietas bibit jagung yang paling sesuai dengan ketinggian, curah hujan, jenis tanah, pH, suhu, irigasi, dan tujuan panen lahan Anda.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('diagnosa')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1F6E3D] hover:bg-[#185730] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6E3D]"
            >
              <span>Mulai Diagnosa</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('varietas')}
              className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-[#152019] bg-[#F7F8F6] hover:bg-[#EBEEE9] border border-[#E2E6E0] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Lihat Varietas
            </button>
            <button
              type="button"
              onClick={() => setShowInlineHistory((prev) => !prev)}
              className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-[#1F6E3D] hover:underline whitespace-nowrap shrink-0"
            >
              {showInlineHistory ? 'Sembunyikan Riwayat' : 'Tampilkan Riwayat'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-0 bg-[#1D2D21]">
          <CornImage
            src={HERO_CORN_IMAGE}
            alt="Hamparan kebun jagung subur di pagi hari"
            className="w-full h-full object-cover object-center"
            fallbackTitle="Lahan Jagung Indonesia"
          />
        </div>
      </section>

      {/* Quiet Key Metric Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#E2E6E0] divide-y lg:divide-y-0 lg:divide-x divide-[#E2E6E0] bg-white rounded-xl overflow-hidden border">
        <div className="p-6">
          <div className="text-xs text-[#526056] mb-1">Basis Varietas</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-[#152019]">
            {CORN_VARIETIES.length}
          </div>
          <div className="text-xs text-[#526056] mt-1">Hibrida, Manis, Pulut, Komposit</div>
        </div>
        <div className="p-6">
          <div className="text-xs text-[#526056] mb-1">Parameter Lahan</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-[#152019]">
            {CRITERIA_GROUPS.length}
          </div>
          <div className="text-xs text-[#526056] mt-1">23 kode kondisi terstruktur</div>
        </div>
        <div className="p-6">
          <div className="text-xs text-[#526056] mb-1">Total Diagnosa Anda</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-[#152019]">
            {loadingHistory ? '—' : diagnoses.length}
          </div>
          <div className="text-xs text-[#526056] mt-1">Tersimpan di akun pribadi</div>
        </div>
        <div className="p-6">
          <div className="text-xs text-[#526056] mb-1">Rekomendasi Terakhir</div>
          <div className="text-lg font-semibold text-[#152019] truncate">
            {loadingHistory ? 'Memuat...' : latestRecord ? latestRecord.topVarietyName : 'Belum ada'}
          </div>
          <div className="text-xs text-[#526056] mt-1 tabular-nums">
            {latestRecord
              ? `${latestRecord.confidenceScore}% kesesuaian · ${formatDate(latestRecord.createdAt)}`
              : 'Mulai diagnosa pertama'}
          </div>
        </div>
      </section>

      {/* Expandable Inline Riwayat Box (Preserving toggleRiwayat() workflow from PHP app) */}
      {showInlineHistory && (
        <section className="bg-white border border-[#E2E6E0] rounded-xl overflow-hidden">
          <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E2E6E0]">
            <div>
              <h2 className="text-base font-semibold text-[#152019]">Riwayat Diagnosa Terkini</h2>
              <p className="text-xs text-[#526056] mt-0.5">
                Menampilkan hingga 5 catatan diagnosa terakhir Anda.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('riwayat')}
              className="text-xs font-semibold text-[#1F6E3D] hover:underline whitespace-nowrap shrink-0"
            >
              Kelola Semua
            </button>
          </div>

          {loadingHistory ? (
            <div className="p-6 space-y-3">
              {[1, 2, 3].map((row) => (
                <div key={row} className="h-9 bg-[#F1F4EF] rounded animate-pulse" />
              ))}
            </div>
          ) : diagnoses.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm text-[#526056] mb-4">
                Belum ada riwayat diagnosa tersimpan.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('diagnosa')}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#1F6E3D] hover:bg-[#185730] rounded-lg transition-colors whitespace-nowrap"
              >
                Buat Diagnosa Pertama
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-[#E2E6E0] bg-[#F7F8F6] text-xs font-medium text-[#526056]">
                    <th className="px-6 py-3">Tanggal</th>
                    <th className="px-6 py-3">Nama Lahan</th>
                    <th className="px-6 py-3">Rekomendasi Bibit</th>
                    <th className="px-6 py-3">Kategori</th>
                    <th className="px-6 py-3 text-right">Nilai CF</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E6E0]">
                  {diagnoses.slice(0, 5).map((item) => (
                    <tr
                      key={item.id}
                      onClick={() => onOpenRecord(item)}
                      className="hover:bg-[#F7F8F6] cursor-pointer transition-colors"
                    >
                      <td className="px-6 py-3 text-xs text-[#526056] whitespace-nowrap tabular-nums">
                        {formatDate(item.createdAt)}
                      </td>
                      <td className="px-6 py-3 font-medium text-[#152019] whitespace-nowrap">
                        {item.lahanName}
                      </td>
                      <td className="px-6 py-3 font-semibold text-[#1F6E3D] whitespace-nowrap">
                        {item.topVarietyName}
                      </td>
                      <td className="px-6 py-3 text-xs text-[#526056] whitespace-nowrap">
                        {item.topCategory}
                      </td>
                      <td className="px-6 py-3 text-right font-mono tabular-nums font-medium text-[#152019] whitespace-nowrap">
                        {item.confidenceScore}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* Primary Module Directory (Mirroring PHP menu items cleanly) */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold tracking-tight text-[#152019]">Menu Utama</h2>
          <p className="text-sm text-[#526056] mt-1">
            Pilih layanan sistem pakar sesuai kebutuhan penanaman Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              route: 'diagnosa' as AppRoute,
              icon: Sprout,
              title: 'Diagnosa Bibit',
              desc: 'Pilih 7 kondisi lahan dan tingkat keyakinan untuk mendapatkan rekomendasi varietas beserta nilai Certainty Factor.',
              action: 'Buka Diagnosa',
            },
            {
              route: 'varietas' as AppRoute,
              icon: Layers,
              title: 'Katalog Varietas',
              desc: 'Telusuri profil lengkap 9 bibit jagung unggul Indonesia lengkap dengan potensi hasil, umur panen, dan panduan pupuk.',
              action: 'Jelajahi Varietas',
            },
            {
              route: 'riwayat' as AppRoute,
              icon: Clock,
              title: 'Riwayat Diagnosa',
              desc: 'Buka kembali, cari, perbarui catatan lahan, cetak laporan, atau hapus hasil diagnosa yang tersimpan.',
              action: 'Lihat Riwayat',
            },
            {
              route: 'petunjuk' as AppRoute,
              icon: BookOpen,
              title: 'Petunjuk Penggunaan',
              desc: 'Panduan langkah demi langkah cara mengisi parameter tanah dan membaca hasil inferensi pakar.',
              action: 'Baca Petunjuk',
            },
            {
              route: 'tentang' as AppRoute,
              icon: Users,
              title: 'Tentang Sistem',
              desc: 'Informasi metode Forward Chaining, Certainty Factor, dan institusi pengembang Universitas Janabadra.',
              action: 'Info Sistem',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="group text-left bg-white border border-[#E2E6E0] hover:border-[#1F6E3D]/50 rounded-xl p-6 transition-colors flex flex-col justify-between gap-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6E3D]"
              >
                <div>
                  <Icon className="w-5 h-5 text-[#1F6E3D] mb-4" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-[#152019] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#526056] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F6E3D] group-hover:underline">
                  <span>{item.action}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
