import {
  getFirestore, doc, getDoc as fsGetDoc, setDoc as fsSetDoc,
  updateDoc as fsUpdateDoc, deleteDoc as fsDeleteDoc,
  collection, query, where, orderBy, limit, getDocs,
  onSnapshot, serverTimestamp,
  type Firestore, type DocumentData, type QueryConstraint,
  type DocumentReference, type Unsubscribe,
} from "firebase/firestore";
import { firebaseApp } from "./config";

let dbInstance: Firestore | null = null;
export function getDb(): Firestore {
  if (!dbInstance) dbInstance = getFirestore(firebaseApp);
  return dbInstance;
}

export async function getDocument<T = DocumentData>(path: string, id: string): Promise<T | null> {
  const snapshot = await fsGetDoc(doc(getDb(), path, id));
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() } as T;
}

export async function setDocument(path: string, id: string, data: DocumentData, merge = true): Promise<void> {
  await fsSetDoc(doc(getDb(), path, id), { ...data, updatedAt: serverTimestamp() }, { merge });
}

export async function updateDocument(path: string, id: string, data: DocumentData): Promise<void> {
  await fsUpdateDoc(doc(getDb(), path, id), { ...data, updatedAt: serverTimestamp() });
}

export async function deleteDocument(path: string, id: string): Promise<void> {
  await fsDeleteDoc(doc(getDb(), path, id));
}

export async function queryDocuments<T = DocumentData>(path: string, constraints: QueryConstraint[]): Promise<T[]> {
  const q = query(collection(getDb(), path), ...constraints);
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as T);
}

export function subscribeToDocument<T = DocumentData>(
  path: string, id: string, callback: (data: T | null) => void
): Unsubscribe {
  return onSnapshot(doc(getDb(), path, id), (snapshot) => {
    if (!snapshot.exists()) { callback(null); return; }
    callback({ id: snapshot.id, ...snapshot.data() } as T);
  });
}

export { where, orderBy, limit, serverTimestamp, collection, doc };
export type { DocumentReference, Unsubscribe };
