/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import { Menu, X } from 'lucide-react';
import { auth, googleProvider, testConnection } from './firebase';
import {
  DiagnosisRecord,
  DiagnosisResultItem,
  DiagnosisSelections,
} from './data/cornExpertSystem';
import {
  deleteDiagnosisRecord,
  fetchUserDiagnoses,
  saveDiagnosisRecord,
  updateDiagnosisMeta,
  upsertUserProfile,
} from './services/diagnosisService';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoginView } from './components/LoginView';
import { AppRoute, DashboardView } from './components/DashboardView';
import { DiagnosaView } from './components/DiagnosaView';
import { VarietasView } from './components/VarietasView';
import { RiwayatView } from './components/RiwayatView';
import { PetunjukView, TentangView } from './components/InfoViews';

const NAV_ITEMS: { route: AppRoute; label: string }[] = [
  { route: 'diagnosa', label: 'Diagnosa' },
  { route: 'varietas', label: 'Varietas' },
  { route: 'riwayat', label: 'Riwayat' },
  { route: 'petunjuk', label: 'Petunjuk' },
  { route: 'tentang', label: 'Tentang' },
];

function MainApp() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [route, setRoute] = useState<AppRoute>('beranda');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [diagnoses, setDiagnoses] = useState<DiagnosisRecord[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<DiagnosisRecord | null>(null);

  // Startup connectivity validation (single call)
  useEffect(() => {
    void testConnection();
  }, []);

  // Auth Readiness Gate
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser) {
        try {
          await upsertUserProfile(currentUser);
        } catch (err) {
          console.error('Gagal menyinkronkan profil:', err);
        }
      } else {
        setDiagnoses([]);
      }
    });
    return unsubscribe;
  }, []);

  const loadHistory = useCallback(async (uid: string) => {
    setLoadingHistory(true);
    try {
      const rows = await fetchUserDiagnoses(uid, 50);
      setDiagnoses(rows);
    } catch (err) {
      console.error('Gagal memuat riwayat:', err);
    } finally {
      setLoadingHistory(false);
    }
  }, []);

  useEffect(() => {
    if (authReady && user?.uid) {
      void loadHistory(user.uid);
    }
  }, [authReady, user?.uid, loadHistory]);

  const handleGoogleLogin = async () => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      setRoute('beranda');
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code ?? '')
          : '';
      const message = err instanceof Error ? err.message : '';
      if (code === 'auth/popup-closed-by-user' || message.includes('popup-closed-by-user')) {
        setAuthError('Jendela masuk Google ditutup sebelum selesai. Silakan coba lagi.');
      } else if (code === 'auth/popup-blocked' || message.includes('popup-blocked')) {
        setAuthError('Browser memblokir jendela pop-up. Izinkan pop-up untuk masuk dengan Google.');
      } else if (code === 'auth/unauthorized-domain' || message.includes('unauthorized-domain')) {
        setAuthError(
          `Domain "${window.location.hostname}" belum diizinkan di Firebase Authentication. Tambahkan domain ini di Firebase Console → Authentication → Settings → Authorized domains.`
        );
      } else if (code === 'auth/operation-not-allowed' || message.includes('operation-not-allowed')) {
        setAuthError('Provider login Google belum diaktifkan di Firebase Console.');
      } else {
        setAuthError(
          `Tidak dapat masuk dengan Google saat ini${code ? ` (${code})` : ''}. Silakan coba beberapa saat lagi.`
        );
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setRoute('beranda');
    setMobileMenuOpen(false);
    setSelectedRecord(null);
  };

  const handleNavigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveDiagnosis = async (params: {
    lahanName: string;
    notes: string;
    selections: DiagnosisSelections;
    topResult: DiagnosisResultItem;
  }) => {
    if (!user?.uid) {
      throw new Error('Silakan masuk terlebih dahulu untuk menyimpan riwayat.');
    }
    await saveDiagnosisRecord({
      ownerId: user.uid,
      lahanName: params.lahanName,
      topVarietyId: params.topResult.variety.id,
      topVarietyName: params.topResult.variety.name,
      topCategory: params.topResult.variety.category,
      confidenceScore: params.topResult.cfScore,
      selections: params.selections,
      notes: params.notes,
    });
    await loadHistory(user.uid);
  };

  const handleUpdateRecord = async (id: string, lahanName: string, notes: string) => {
    await updateDiagnosisMeta(id, lahanName, notes);
    if (user?.uid) {
      await loadHistory(user.uid);
    }
  };

  const handleDeleteRecord = async (id: string) => {
    await deleteDiagnosisRecord(id);
    setDiagnoses((prev) => prev.filter((item) => item.id !== id));
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#F7F8F6] flex items-center justify-center">
        <div className="text-sm text-[#526056]">Memuat Sistem Pakar Bibit Jagung...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <LoginView
        onGoogleLogin={handleGoogleLogin}
        loading={authLoading}
        error={authError}
      />
    );
  }

  const displayName = user.displayName || user.email?.split('@')[0] || 'Pengguna';

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F6] text-[#152019]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#E2E6E0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('beranda')}
            className="text-lg font-bold tracking-tight text-[#152019] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6E3D] rounded"
          >
            Pakar Jagung
          </button>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#526056]"
            aria-label="Navigasi utama"
          >
            {NAV_ITEMS.map((item) => {
              const active = route === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavigate(item.route)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    active
                      ? 'text-[#152019] border-[#1F6E3D]'
                      : 'border-transparent hover:text-[#152019] hover:border-[#E2E6E0]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleLogout}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#1F6E3D] hover:bg-[#185730] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Keluar
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-[#E2E6E0] text-[#152019]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden bg-white border-t border-[#E2E6E0] px-5 py-3 space-y-1"
            aria-label="Navigasi seluler"
          >
            <button
              type="button"
              onClick={() => handleNavigate('beranda')}
              className={`block w-full text-left px-3 py-2.5 text-sm font-medium rounded-lg ${
                route === 'beranda' ? 'bg-[#EEF6F0] text-[#1F6E3D]' : 'text-[#152019]'
              }`}
            >
              Beranda
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavigate(item.route)}
                className={`block w-full text-left px-3 py-2.5 text-sm font-medium rounded-lg ${
                  route === item.route ? 'bg-[#EEF6F0] text-[#1F6E3D]' : 'text-[#152019]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-[#E2E6E0]">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full px-3 py-2.5 text-sm font-semibold text-white bg-[#1F6E3D] hover:bg-[#185730] rounded-lg"
              >
                Keluar
              </button>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-8 lg:py-10">
        {route === 'beranda' && (
          <DashboardView
            userName={displayName}
            diagnoses={diagnoses}
            loadingHistory={loadingHistory}
            onNavigate={handleNavigate}
            onOpenRecord={(record) => {
              setSelectedRecord(record);
              handleNavigate('riwayat');
            }}
          />
        )}

        {route === 'diagnosa' && (
          <DiagnosaView
            onSaveDiagnosis={handleSaveDiagnosis}
            onGoToRiwayat={() => handleNavigate('riwayat')}
          />
        )}

        {route === 'varietas' && (
          <VarietasView onStartDiagnosa={() => handleNavigate('diagnosa')} />
        )}

        {route === 'riwayat' && (
          <RiwayatView
            records={diagnoses}
            loading={loadingHistory}
            initialRecord={selectedRecord}
            onClearInitialRecord={() => setSelectedRecord(null)}
            onStartDiagnosa={() => handleNavigate('diagnosa')}
            onUpdateRecord={handleUpdateRecord}
            onDeleteRecord={handleDeleteRecord}
          />
        )}

        {route === 'petunjuk' && <PetunjukView onNavigate={handleNavigate} />}

        {route === 'tentang' && <TentangView onNavigate={handleNavigate} />}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E2E6E0] bg-white mt-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#526056]">
          <p>© 2025 Sistem Pakar Bibit Jagung · Universitas Janabadra</p>
          <p className="truncate max-w-xs">{user.email || displayName}</p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MainApp />
    </ErrorBoundary>
  );
}
