import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Terjadi kendala tak terduga saat memuat data.',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      let friendly = 'Terjadi kendala saat berkomunikasi dengan server. Silakan muat ulang halaman.';
      if (this.state.message.toLowerCase().includes('quota exceeded')) {
        friendly = 'Kuota harian database sedang penuh dan akan direset besok pukul 00:00 Pacific.';
      } else if (this.state.message.toLowerCase().includes('permission')) {
        friendly = 'Akses data ditolak. Pastikan Anda masuk dengan akun Google yang terverifikasi.';
      }

      return (
        <div className="min-h-screen bg-[#F7F8F6] flex items-center justify-center px-6 py-12">
          <div className="max-w-md w-full bg-white border border-[#E2E6E0] rounded-xl p-8 text-center">
            <h1 className="text-xl font-semibold text-[#152019] mb-2">
              Halaman Tidak Dapat Dimuat
            </h1>
            <p className="text-sm text-[#526056] leading-relaxed mb-6">
              {friendly}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#1F6E3D] hover:bg-[#185730] rounded-lg transition-colors whitespace-nowrap"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
