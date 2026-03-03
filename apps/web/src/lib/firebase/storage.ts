import {
  getStorage, ref, uploadBytes, uploadBytesResumable,
  getDownloadURL, deleteObject, listAll,
  type FirebaseStorage, type UploadResult, type UploadTask,
} from "firebase/storage";
import { firebaseApp } from "./config";

let storageInstance: FirebaseStorage | null = null;
export function getStorageInstance(): FirebaseStorage {
  if (!storageInstance) storageInstance = getStorage(firebaseApp);
  return storageInstance;
}

export async function uploadFile(
  path: string, file: File | Blob | Uint8Array, metadata?: Record<string, string>
): Promise<{ url: string; snapshot: UploadResult }> {
  const fileRef = ref(getStorageInstance(), path);
  const opts = metadata ? { customMetadata: metadata } : undefined;
  const snapshot = await uploadBytes(fileRef, file, opts);
  const url = await getDownloadURL(snapshot.ref);
  return { url, snapshot };
}

export function uploadFileWithProgress(
  path: string, file: File | Blob | Uint8Array, metadata?: Record<string, string>
): UploadTask {
  const fileRef = ref(getStorageInstance(), path);
  const opts = metadata ? { customMetadata: metadata } : undefined;
  return uploadBytesResumable(fileRef, file, opts);
}

export async function getFileUrl(path: string): Promise<string> {
  return getDownloadURL(ref(getStorageInstance(), path));
}

export async function downloadFile(path: string): Promise<ArrayBuffer> {
  const url = await getFileUrl(path);
  return (await fetch(url)).arrayBuffer();
}

export async function deleteFile(path: string): Promise<void> {
  await deleteObject(ref(getStorageInstance(), path));
}

export async function listFiles(path: string): Promise<{ name: string; fullPath: string }[]> {
  const result = await listAll(ref(getStorageInstance(), path));
  return result.items.map((item) => ({ name: item.name, fullPath: item.fullPath }));
}
