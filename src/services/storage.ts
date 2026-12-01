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

const isConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
const app = isConfigured ? initializeApp(firebaseConfig) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
const provider = new GoogleAuthProvider();

export interface UserState {
  xp: number;
  unlockedStageByDiscipline: Record<string, number>;
  completedStages: string[]; // ex: "portugues-1"
  wrongQuestionIds: string[];
  answeredQuestionIds: string[];
  correctCount: number;
  totalAnswered: number;
  lastUpdated: string;
}

const STORAGE_KEY = 'qi_aprova_trilha_1320_state';

export const DEFAULT_USER_STATE: UserState = {
  xp: 0,
  unlockedStageByDiscipline: {
    portugues: 1,
    matematica: 1,
    rlm: 1,
    constitucional: 1,
    administrativo: 1,
    informatica: 1,
  },
  completedStages: [],
  wrongQuestionIds: [],
  answeredQuestionIds: [],
  correctCount: 0,
  totalAnswered: 0,
  lastUpdated: new Date().toISOString(),
};

export async function loginGoogle(): Promise<User | null> {
  if (!auth) {
    alert('Modo local ativo! Para sincronizar na nuvem com Google, adicione suas chaves Firebase no arquivo .env.');
    return null;
  }
  const res = await signInWithPopup(auth, provider);
  return res.user;
}

export async function logoutGoogle(): Promise<void> {
  if (auth) await signOut(auth);
}

export async function loadUserState(uid?: string): Promise<UserState> {
  const raw = localStorage.getItem(STORAGE_KEY);
  const local: UserState = raw ? { ...DEFAULT_USER_STATE, ...JSON.parse(raw) } : { ...DEFAULT_USER_STATE };

  if (db && uid) {
    try {
      const ref = doc(db, 'qi_aprova_users', uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const cloud = snap.data() as UserState;
        if (cloud.xp >= local.xp) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(cloud));
          return cloud;
        }
      }
      await setDoc(ref, local, { merge: true });
    } catch (e) {
      console.warn('Usando armazenamento local:', e);
    }
  }
  return local;
}

export async function saveUserState(state: UserState, uid?: string): Promise<void> {
  const payload: UserState = { ...state, lastUpdated: new Date().toISOString() };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  if (db && uid) {
    try {
      await setDoc(doc(db, 'qi_aprova_users', uid), payload, { merge: true });
    } catch (e) {
      console.warn('Falha ao salvar na nuvem:', e);
    }
  }
}
