import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, User } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || ''
};

const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

const app = isFirebaseConfigured ? initializeApp(firebaseConfig) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
const provider = new GoogleAuthProvider();

export interface UserProgress {
  completedPhases: number[];
  xp: number;
  streak: number;
  lastUpdated: string;
}

const LOCAL_STORAGE_KEY = 'qi_aprova_v8_progress';

export async function loginWithGoogle(): Promise<User | null> {
  if (!auth) {
    alert('Configure as variáveis VITE_FIREBASE_* no arquivo .env para ativar o Login Google na nuvem. O progresso local já está ativo!');
    return null;
  }
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

export async function logoutUser(): Promise<void> {
  if (auth) {
    await signOut(auth);
  }
}

export async function loadUserProgress(uid?: string): Promise<UserProgress> {
  const localRaw = localStorage.getItem(LOCAL_STORAGE_KEY);
  const localData: UserProgress = localRaw
    ? JSON.parse(localRaw)
    : { completedPhases: [], xp: 0, streak: 1, lastUpdated: new Date().toISOString() };

  if (db && uid) {
    try {
      const ref = doc(db, 'progress', uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const cloudData = snap.data() as UserProgress;
        if (cloudData.xp >= localData.xp) {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cloudData));
          return cloudData;
        }
      }
      await setDoc(ref, localData, { merge: true });
    } catch (err) {
      console.warn('Sincronização em nuvem indisponível no momento, usando cache local.', err);
    }
  }
  return localData;
}

export async function saveUserProgress(progress: UserProgress, uid?: string): Promise<void> {
  const payload = { ...progress, lastUpdated: new Date().toISOString() };
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(payload));
  if (db && uid) {
    try {
      const ref = doc(db, 'progress', uid);
      await setDoc(ref, payload, { merge: true });
    } catch (err) {
      console.warn('Erro ao salvar progresso no Firestore:', err);
    }
  }
}
