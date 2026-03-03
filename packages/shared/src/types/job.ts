import type { ImpositionSpec } from "./imposition-spec";

export type JobStatus = "pending" | "analyzing" | "processing" | "completed" | "failed" | "cancelled";
export type JobType = "imposition" | "merge" | "split" | "rotate" | "resize" | "crop" | "stamp" | "batch";

export interface SourceFile {
  fileId: string; filename: string; storagePath: string; sizeBytes: number;
  pageCount: number; pageWidth: number; pageHeight: number; mimeType: string;
}
export interface JobResult {
  storagePath: string; downloadUrl?: string; filename: string;
  sizeBytes: number; pageCount: number; durationMs: number;
}
export interface Job {
  id: string; userId: string; type: JobType; status: JobStatus;
  progress: number; statusMessage: string; sourceFiles: SourceFile[];
  impositionSpec?: ImpositionSpec; result?: JobResult; error?: string;
  createdAt: string; updatedAt: string; startedAt?: string; completedAt?: string;
}

export function createJob(overrides: Partial<Job> & Pick<Job, "userId" | "type" | "sourceFiles">): Job {
  const now = new Date().toISOString();
  return { id: "", status: "pending", progress: 0, statusMessage: "Waiting to start...", createdAt: now, updatedAt: now, ...overrides };
}
