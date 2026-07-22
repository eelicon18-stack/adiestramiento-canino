import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  signOut,
  User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDocFromServer,
  collection,
  setDoc,
  addDoc,
  getDocs,
  query,
  orderBy,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { DogPlan, DogProfile } from '../types';

// Initialize Firebase App
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Auth scopes for Workspace (Drive and Gmail)
export const googleProvider = new GoogleAuthProvider();
googleProvider.addScope('https://www.googleapis.com/auth/drive.file');
googleProvider.addScope('https://www.googleapis.com/auth/gmail.send');
googleProvider.addScope('https://www.googleapis.com/auth/gmail.compose');

let isSigningIn = false;
let cachedAccessToken: string | null = null;

// Validate connection to Firestore
export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log('Firestore connection verified');
  } catch (error) {
    console.log('Firestore connection test status:', error instanceof Error ? error.message : error);
  }
}
testConnection();

// Firestore Error Handling
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Authentication Logic
export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure();
    }
  });
};

export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, googleProvider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Failed to get access token from Firebase Auth');
    }

    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.error('Sign in error:', error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

export const getAccessToken = (): string | null => {
  return cachedAccessToken;
};

export const logout = async () => {
  await auth.signOut();
  cachedAccessToken = null;
};

// Firestore Data Operations
export async function saveDogProfileToFirestore(userId: string, profile: DogProfile) {
  const path = `users/${userId}/profiles/current`;
  try {
    await setDoc(doc(db, path), {
      userId,
      name: profile.name,
      breed: profile.breed,
      age: profile.age,
      problem: profile.problem,
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function saveDogPlanToFirestore(userId: string, plan: DogPlan) {
  const planId = Date.now().toString();
  const path = `users/${userId}/plans/${planId}`;
  try {
    await setDoc(doc(db, path), {
      userId,
      dogName: plan.dogName,
      mainGoal: plan.mainGoal,
      summary: plan.summary,
      days: plan.days,
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function getUserPlansFromFirestore(userId: string): Promise<DogPlan[]> {
  const path = `users/${userId}/plans`;
  try {
    const querySnapshot = await getDocs(
      query(collection(db, path), orderBy('createdAt', 'desc'))
    );
    const plans: DogPlan[] = [];
    querySnapshot.forEach((docSnap) => {
      const data = docSnap.data();
      plans.push({
        dogName: data.dogName,
        mainGoal: data.mainGoal,
        summary: data.summary,
        days: data.days || [],
        createdAt: data.createdAt,
      });
    });
    return plans;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
    return [];
  }
}

export async function addJournalEntryToFirestore(
  userId: string,
  dogName: string,
  text: string,
  mood: string
) {
  const path = `users/${userId}/journal`;
  try {
    await addDoc(collection(db, path), {
      userId,
      dogName,
      text,
      mood,
      date: 'Hoy',
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function getUserJournalFromFirestore(userId: string) {
  const path = `users/${userId}/journal`;
  try {
    const querySnapshot = await getDocs(
      query(collection(db, path), orderBy('createdAt', 'desc'))
    );
    const entries: { date: string; text: string; mood: string }[] = [];
    querySnapshot.forEach((docSnap) => {
      const data = docSnap.data();
      entries.push({
        date: data.date || 'Reciente',
        text: data.text,
        mood: data.mood || '😊 Positivo',
      });
    });
    return entries;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
    return [];
  }
}
