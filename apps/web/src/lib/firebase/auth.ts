import {
  getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signOut as firebaseSignOut, signInWithPopup, GoogleAuthProvider,
  onAuthStateChanged, type User, type Auth,
} from "firebase/auth";
import { firebaseApp } from "./config";

let authInstance: Auth | null = null;

export function getAuthInstance(): Auth {
  if (!authInstance) authInstance = getAuth(firebaseApp);
  return authInstance;
}

export async function signIn(email: string, password: string): Promise<User> {
  const result = await signInWithEmailAndPassword(getAuthInstance(), email, password);
  return result.user;
}

export async function signUp(email: string, password: string): Promise<User> {
  const result = await createUserWithEmailAndPassword(getAuthInstance(), email, password);
  return result.user;
}

export async function signOut(): Promise<void> {
  await firebaseSignOut(getAuthInstance());
}

export async function signInWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.addScope("email");
  provider.addScope("profile");
  const result = await signInWithPopup(getAuthInstance(), provider);
  return result.user;
}

export function onAuthChange(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(getAuthInstance(), callback);
}
