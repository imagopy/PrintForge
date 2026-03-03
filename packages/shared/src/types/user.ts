export type UserPlan = "free" | "pro" | "enterprise";
export type EditorMode = "basic" | "pro" | "expert";

export interface UserPreferences {
  editorMode: EditorMode; defaultUnit: "mm" | "pt" | "in"; locale: "en" | "es" | "pt";
  theme: "dark" | "light" | "system"; defaultSheetSize: string;
  defaultMachineProfile: string | null; defaultShowMarks: boolean;
}
export interface UsageStats {
  totalJobs: number; totalPages: number; totalFiles: number;
  storageUsedBytes: number; periodJobs: number; periodResetAt: string;
}
export interface User {
  uid: string; displayName: string; email: string; photoUrl: string | null;
  plan: UserPlan; preferences: UserPreferences; usage: UsageStats;
  stripeCustomerId?: string; createdAt: string; updatedAt: string; lastLoginAt: string;
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  editorMode: "basic", defaultUnit: "mm", locale: "es", theme: "dark",
  defaultSheetSize: "SRA3", defaultMachineProfile: null, defaultShowMarks: true,
};
export const DEFAULT_USAGE: UsageStats = {
  totalJobs: 0, totalPages: 0, totalFiles: 0, storageUsedBytes: 0, periodJobs: 0,
  periodResetAt: new Date().toISOString(),
};

export function createUser(uid: string, email: string, displayName: string, photoUrl: string | null = null): User {
  const now = new Date().toISOString();
  return {
    uid, displayName, email, photoUrl, plan: "free",
    preferences: { ...DEFAULT_PREFERENCES }, usage: { ...DEFAULT_USAGE, periodResetAt: now },
    createdAt: now, updatedAt: now, lastLoginAt: now,
  };
}
