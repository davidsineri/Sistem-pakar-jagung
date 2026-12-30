import { ArrowRight } from 'lucide-react';
import { AppRoute } from './DashboardView';

export function PetunjukView({ onNavigate }: { onNavigate: (r: AppRoute) => void }) {
  const steps = [
    {
      num: '01',
      title: 'Masuk dengan Akun Google',
      body: 'Sistem menggunakan autentikasi akun Google agar setiap catatan rekomendasi dan riwayat lahan tersimpan secara pribadi dan aman.',
    },
    {
      num: '02',
      title: 'Buka Halaman Diagnosa',
      body: 'Tentukan kondisi aktual lahan Anda pada 7 parameter: ketinggian tempat, curah hujan, jenis tanah, pH tanah, suhu udara, irigasi, dan tujuan budidaya.',
    },
    {
      num: '03',
      title: 'Atur Tingkat Keyakinan Pengamatan',
      body: 'Pilih bobot keyakinan pada tiap parameter (Sangat Yakin 1,0, Yakin 0,8, atau Cukup Yakin 0,6) sesuai akurasi pengukuran lahan Anda.',
    },
    {
      num: '04',
      title: 'Pelajari Hasil Rekomendasi',
      body: 'Sistem akan menampilkan peringkat varietas jagung terbaik lengkap dengan persentase kesesuaian Certainty Factor (CF), alasan kecocokan aturan pakar, dan panduan tanam.',
    },
    {
      num: '05',
      title: 'Simpan atau Cetak Laporan',
      body: 'Beri nama lahan dan catatan tambahan, lalu simpan ke Riwayat Diagnosa agar dapat dibuka kembali, diedit, atau dicetak sewaktu-waktu.',
    },
  ];

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <p className="text-xs font-medium text-[#526056] mb-2">Panduan Pengguna</p>
        <h1 className="text-3xl font-bold tracking-tight text-[#152019] mb-3">
          Petunjuk Penggunaan
        </h1>
        <p className="text-[15px] text-[#526056] leading-relaxed">
          Ikuti lima langkah sederhana berikut untuk memperoleh rekomendasi bibit jagung yang akurat sesuai kondisi lahan pertanian Anda.
        </p>
      </div>

      <div className="bg-white border border-[#E2E6E0] rounded-xl divide-y divide-[#E2E6E0]">
        {steps.map((step) => (
          <div key={step.num} className="p-6 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
            <div className="text-sm font-mono font-medium tabular-nums text-[#1F6E3D] shrink-0 pt-0.5">
              {step.num}
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#152019] mb-1">
                {step.title}
              </h2>
              <p className="text-sm text-[#526056] leading-relaxed">
                {step.body}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-[#E2E6E0] rounded-xl p-6 space-y-3">
        <h2 className="text-base font-semibold text-[#152019]">
          Cara Membaca Nilai Certainty Factor (CF)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 text-sm">
          <div>
            <div className="font-mono font-medium tabular-nums text-[#1F6E3D] mb-0.5">75% – 99%</div>
            <div className="text-xs text-[#526056] leading-relaxed">
              Sangat sesuai. Hampir seluruh parameter lahan cocok dengan karakter adaptasi varietas.
            </div>
          </div>
          <div>
            <div className="font-mono font-medium tabular-nums text-[#B47812] mb-0.5">50% – 74%</div>
            <div className="text-xs text-[#526056] leading-relaxed">
              Cukup sesuai. Disarankan memperhatikan penyesuaian irigasi atau pengapuran tanah.
            </div>
          </div>
          <div>
            <div className="font-mono font-medium tabular-nums text-[#526056] mb-0.5">Di bawah 50%</div>
            <div className="text-xs text-[#526056] leading-relaxed">
              Kurang sesuai. Pertimbangkan varietas alternatif dengan nilai CF lebih tinggi.
            </div>
          </div>
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={() => onNavigate('diagnosa')}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1F6E3D] hover:bg-[#185730] rounded-lg transition-colors whitespace-nowrap"
        >
          <span>Mulai Diagnosa Sekarang</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function TentangView({ onNavigate }: { onNavigate: (r: AppRoute) => void }) {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <p className="text-xs font-medium text-[#526056] mb-2">Universitas Janabadra · 2025</p>
        <h1 className="text-3xl font-bold tracking-tight text-[#152019] mb-3">
          Tentang Sistem Pakar Bibit Jagung
        </h1>
        <p className="text-[15px] text-[#526056] leading-relaxed">
          Aplikasi ini dirancang untuk membantu petani, penyuluh lapangan, dan mahasiswa pertanian memilih varietas bibit jagung yang tepat berdasarkan karakteristik agroklimat lahan secara cepat, transparan, dan terdokumentasi.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-[#E2E6E0] rounded-xl p-6">
          <h2 className="text-base font-semibold text-[#152019] mb-2">
            Metode Forward Chaining
          </h2>
          <p className="text-sm text-[#526056] leading-relaxed">
            Penalaran dimulai dari kumpulan fakta kondisi lahan yang dimasukkan pengguna (kode G01–G23), kemudian dicocokkan terhadap aturan basis pengetahuan untuk menurunkan daftar varietas jagung yang relevan.
          </p>
        </div>

        <div className="bg-white border border-[#E2E6E0] rounded-xl p-6">
          <h2 className="text-base font-semibold text-[#152019] mb-2">
            Metode Certainty Factor
          </h2>
          <p className="text-sm text-[#526056] leading-relaxed">
            Mengombinasikan bobot kepastian pakar dengan tingkat keyakinan pengamatan pengguna menggunakan rumus CF(H,E) = CF(E) × CF(H) serta penggabungan berurutan untuk menghasilkan peringkat persentase kesesuaian.
          </p>
        </div>
      </div>

      <div className="bg-white border border-[#E2E6E0] rounded-xl p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#152019]">Informasi Pengembangan</h2>
        <dl className="divide-y divide-[#E2E6E0] text-sm">
          <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt className="text-[#526056]">Nama Aplikasi</dt>
            <dd className="font-medium text-[#152019]">Sistem Pakar Bibit Jagung</dd>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt className="text-[#526056]">Institusi</dt>
            <dd className="font-medium text-[#152019]">Universitas Janabadra</dd>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt className="text-[#526056]">Tahun</dt>
            <dd className="font-medium font-mono tabular-nums text-[#152019]">2025</dd>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt className="text-[#526056]">Cakupan Varietas</dt>
            <dd className="font-medium text-[#152019]">Hibrida · Manis · Pulut · Komposit</dd>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt className="text-[#526056]">Penyimpanan Data</dt>
            <dd className="font-medium text-[#152019]">Firebase Auth &amp; Cloud Firestore</dd>
          </div>
        </dl>
        <p className="text-xs text-[#526056] leading-relaxed pt-1">
          Catatan: Hasil rekomendasi berfungsi sebagai pendukung keputusan awal. Untuk skala tanam luas, disarankan tetap berkonsultasi dengan penyuluh pertanian setempat dan melakukan uji tanah laboratorium.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onNavigate('varietas')}
          className="px-5 py-2.5 text-sm font-medium text-[#152019] bg-white hover:bg-[#EBEEE9] border border-[#E2E6E0] rounded-lg transition-colors whitespace-nowrap"
        >
          Lihat Daftar Varietas
        </button>
        <button
          type="button"
          onClick={() => onNavigate('diagnosa')}
          className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1F6E3D] hover:bg-[#185730] rounded-lg transition-colors whitespace-nowrap"
        >
          Mulai Diagnosa
        </button>
      </div>
    </div>
  );
}
