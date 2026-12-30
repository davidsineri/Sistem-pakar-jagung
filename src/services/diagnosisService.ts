import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  buildInputSummary,
  DiagnosisRecord,
  DiagnosisSelections,
  VarietyCategory,
} from '../data/cornExpertSystem';

const USERS_COLLECTION = 'users';
const DIAGNOSES_COLLECTION = 'diagnoses';

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
}

function generateDiagnosisId(): string {
  const timePart = Date.now().toString(36);
  const randPart = Math.random().toString(36).slice(2, 10);
  return sanitizeId(`diag_${timePart}_${randPart}`);
}

export async function upsertUserProfile(user: User): Promise<void> {
  if (!user.uid || !user.emailVerified) return;
  const userId = sanitizeId(user.uid);
  const path = `${USERS_COLLECTION}/${userId}`;
  const ref = doc(db, USERS_COLLECTION, userId);

  try {
    const existingSnap = await getDoc(ref);
    const displayName = (user.displayName || user.email?.split('@')[0] || 'Pengguna').trim().slice(0, 100);
    const email = user.email ? user.email.trim().slice(0, 150) : undefined;

    if (!existingSnap.exists()) {
      const payload: Record<string, unknown> = {
        uid: userId,
        displayName,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (email) {
        payload.email = email;
      }
      await setDoc(ref, payload);
    } else {
      const updatePayload: Record<string, unknown> = {
        displayName,
        updatedAt: serverTimestamp(),
      };
      if (email) {
        updatePayload.email = email;
      }
      await updateDoc(ref, updatePayload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveDiagnosisRecord(params: {
  ownerId: string;
  lahanName: string;
  topVarietyId: string;
  topVarietyName: string;
  topCategory: VarietyCategory;
  confidenceScore: number;
  selections: DiagnosisSelections;
  notes: string;
}): Promise<string> {
  const ownerId = sanitizeId(params.ownerId);
  const diagId = generateDiagnosisId();
  const path = `${DIAGNOSES_COLLECTION}/${diagId}`;

  const cleanLahanName = params.lahanName.trim().slice(0, 100) || 'Lahan Tanpa Nama';
  const cleanVarietyId = sanitizeId(params.topVarietyId).slice(0, 60);
  const cleanVarietyName = params.topVarietyName.trim().slice(0, 100);
  const cleanScore = Math.max(0, Math.min(100, Math.round(params.confidenceScore)));
  const cleanNotes = params.notes.trim().slice(0, 500);
  const selectedGejala = Object.values(params.selections).filter(Boolean).slice(0, 12);

  try {
    await setDoc(doc(db, DIAGNOSES_COLLECTION, diagId), {
      ownerId,
      lahanName: cleanLahanName,
      topVarietyId: cleanVarietyId,
      topVarietyName: cleanVarietyName,
      topCategory: params.topCategory,
      confidenceScore: cleanScore,
      inputSummary: buildInputSummary(params.selections),
      selectedGejala,
      notes: cleanNotes,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return diagId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchUserDiagnoses(ownerId: string, maxRows = 50): Promise<DiagnosisRecord[]> {
  const cleanOwnerId = sanitizeId(ownerId);
  const path = DIAGNOSES_COLLECTION;

  try {
    const q = query(
      collection(db, DIAGNOSES_COLLECTION),
      where('ownerId', '==', cleanOwnerId),
      orderBy('createdAt', 'desc'),
      limit(Math.min(maxRows, 100))
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        ownerId: String(data.ownerId ?? ''),
        lahanName: String(data.lahanName ?? 'Lahan'),
        topVarietyId: String(data.topVarietyId ?? ''),
        topVarietyName: String(data.topVarietyName ?? ''),
        topCategory: (data.topCategory as VarietyCategory) ?? 'Hibrida',
        confidenceScore: Number(data.confidenceScore ?? 0),
        inputSummary: {
          ketinggian: String(data.inputSummary?.ketinggian ?? '-'),
          curahHujan: String(data.inputSummary?.curahHujan ?? '-'),
          jenisTanah: String(data.inputSummary?.jenisTanah ?? '-'),
          phTanah: String(data.inputSummary?.phTanah ?? '-'),
          suhu: String(data.inputSummary?.suhu ?? '-'),
          irigasi: String(data.inputSummary?.irigasi ?? '-'),
          tujuanTanam: String(data.inputSummary?.tujuanTanam ?? '-'),
        },
        selectedGejala: Array.isArray(data.selectedGejala)
          ? data.selectedGejala.map((item) => String(item))
          : [],
        notes: String(data.notes ?? ''),
        createdAt: data.createdAt instanceof Timestamp ? data.createdAt.toDate() : null,
        updatedAt: data.updatedAt instanceof Timestamp ? data.updatedAt.toDate() : null,
      };
    });
  } catch (error) {
    // Fallback without orderBy if composite index is still building in a fresh DB
    if (error instanceof Error && error.message.toLowerCase().includes('index')) {
      try {
        const fallbackQuery = query(
          collection(db, DIAGNOSES_COLLECTION),
          where('ownerId', '==', cleanOwnerId),
          limit(Math.min(maxRows, 100))
        );
        const snap = await getDocs(fallbackQuery);
        const list = snap.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            ownerId: String(data.ownerId ?? ''),
            lahanName: String(data.lahanName ?? 'Lahan'),
            topVarietyId: String(data.topVarietyId ?? ''),
            topVarietyName: String(data.topVarietyName ?? ''),
            topCategory: (data.topCategory as VarietyCategory) ?? 'Hibrida',
            confidenceScore: Number(data.confidenceScore ?? 0),
            inputSummary: {
              ketinggian: String(data.inputSummary?.ketinggian ?? '-'),
              curahHujan: String(data.inputSummary?.curahHujan ?? '-'),
              jenisTanah: String(data.inputSummary?.jenisTanah ?? '-'),
              phTanah: String(data.inputSummary?.phTanah ?? '-'),
              suhu: String(data.inputSummary?.suhu ?? '-'),
              irigasi: String(data.inputSummary?.irigasi ?? '-'),
              tujuanTanam: String(data.inputSummary?.tujuanTanam ?? '-'),
            },
            selectedGejala: Array.isArray(data.selectedGejala)
              ? data.selectedGejala.map((item) => String(item))
              : [],
            notes: String(data.notes ?? ''),
            createdAt: data.createdAt instanceof Timestamp ? data.createdAt.toDate() : null,
            updatedAt: data.updatedAt instanceof Timestamp ? data.updatedAt.toDate() : null,
          };
        });
        return list.sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
      } catch (fallbackErr) {
        handleFirestoreError(fallbackErr, OperationType.LIST, path);
      }
    }
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateDiagnosisMeta(
  diagnosisId: string,
  lahanName: string,
  notes: string
): Promise<void> {
  const cleanId = sanitizeId(diagnosisId);
  const path = `${DIAGNOSES_COLLECTION}/${cleanId}`;
  const cleanLahan = lahanName.trim().slice(0, 100);
  const cleanNotes = notes.trim().slice(0, 500);

  if (!cleanLahan) {
    throw new Error('Nama lahan wajib diisi.');
  }

  try {
    await updateDoc(doc(db, DIAGNOSES_COLLECTION, cleanId), {
      lahanName: cleanLahan,
      notes: cleanNotes,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteDiagnosisRecord(diagnosisId: string): Promise<void> {
  const cleanId = sanitizeId(diagnosisId);
  const path = `${DIAGNOSES_COLLECTION}/${cleanId}`;
  try {
    await deleteDoc(doc(db, DIAGNOSES_COLLECTION, cleanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
