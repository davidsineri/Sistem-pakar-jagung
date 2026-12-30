import { ArrowRight } from 'lucide-react';
import { HERO_CORN_IMAGE } from '../data/cornExpertSystem';
import { CornImage } from './CornImage';

interface LoginViewProps {
  onGoogleLogin: () => Promise<void>;
  loading: boolean;
  error: string | null;
}

export function LoginView({ onGoogleLogin, loading, error }: LoginViewProps) {
  return (
    <div className="min-h-screen bg-[#F7F8F6] grid grid-cols-1 lg:grid-cols-12 items-stretch">
      {/* Left Visual Column */}
      <div className="relative lg:col-span-7 min-h-[280px] lg:min-h-screen overflow-hidden bg-[#1D2D21]">
        <CornImage
          src={HERO_CORN_IMAGE}
          alt="Perkebunan jagung di kaki pegunungan Indonesia saat pagi hari"
          className="absolute inset-0 w-full h-full object-cover object-center"
          fallbackTitle="Perkebunan Jagung Indonesia"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1710]/85 via-[#0D1710]/30 to-[#0D1710]/15" />

        <div className="relative z-10 h-full flex flex-col justify-between p-8 lg:p-12 text-white">
          <div className="text-lg font-bold tracking-tight whitespace-nowrap">
            Pakar Jagung
          </div>

          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-white/80 mb-3">
              Universitas Janabadra · Sistem Pakar Pertanian
            </p>
            <h1 className="text-3xl lg:text-5xl font-bold leading-[1.12] tracking-tight text-balance mb-4">
              Rekomendasi bibit jagung sesuai kondisi lahan Anda.
            </h1>
            <p className="text-sm lg:text-base text-white/85 leading-relaxed max-w-lg">
              Menganalisis ketinggian tempat, curah hujan, jenis dan pH tanah, suhu, irigasi, serta tujuan budidaya menggunakan metode Forward Chaining dan Certainty Factor.
            </p>
          </div>
        </div>
      </div>

      {/* Right Authentication Column */}
      <div className="lg:col-span-5 flex flex-col justify-between bg-white px-8 py-10 lg:px-14 lg:py-12 border-t lg:border-t-0 lg:border-l border-[#E2E6E0]">
        <div className="hidden lg:block text-xs text-[#526056]">
          Portal Diagnosa &amp; Basis Pengetahuan Varietas
        </div>

        <div className="max-w-sm w-full mx-auto my-8 lg:my-0">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-[#152019] mb-2">
            Masuk ke Sistem
          </h2>
          <p className="text-sm text-[#526056] leading-relaxed mb-8">
            Gunakan akun Google Anda untuk menjalankan diagnosa bibit jagung dan menyimpan riwayat rekomendasi secara pribadi.
          </p>

          {error && (
            <div
              role="alert"
              className="mb-5 p-3.5 rounded-lg bg-[#FDF3F2] border border-[#F2CBC8] text-xs text-[#9C2F27] leading-relaxed"
            >
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={onGoogleLogin}
            disabled={loading}
            className="w-full min-h-[46px] flex items-center justify-center gap-3 px-5 py-3 text-sm font-semibold text-white bg-[#1F6E3D] hover:bg-[#185730] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6E3D]"
          >
            {loading ? (
              <span>Memproses Login...</span>
            ) : (
              <>
                <span>Masuk dengan Google</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </>
            )}
          </button>

          <div className="mt-10 pt-8 border-t border-[#E2E6E0] space-y-4">
            <div>
              <h3 className="text-xs font-semibold text-[#152019] mb-1">
                9 Varietas Unggul Indonesia
              </h3>
              <p className="text-xs text-[#526056] leading-relaxed">
                Mencakup kategori Hibrida, Jagung Manis, Jagung Pulut (ketan), dan Komposit lahan kering.
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-[#152019] mb-1">
                7 Kriteria Agronomi &amp; Bobot CF
              </h3>
              <p className="text-xs text-[#526056] leading-relaxed">
                Menghitung tingkat kesesuaian secara transparan lengkap dengan aturan pakar yang terpenuhi.
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-[#152019] mb-1">
                Riwayat Diagnosa Tersimpan
              </h3>
              <p className="text-xs text-[#526056] leading-relaxed">
                Arsip hasil rekomendasi tiap lahan tersimpan aman di akun Anda dan siap dicetak.
              </p>
            </div>
          </div>
        </div>

        <footer className="text-xs text-[#526056]">
          © 2025 Sistem Pakar Bibit Jagung · Universitas Janabadra
        </footer>
      </div>
    </div>
  );
}
