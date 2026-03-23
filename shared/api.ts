/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

export type DocumentType = "Birth" | "Marriage" | "Death" | "Blank" | "Unknown";
export type DocumentStatus = "Verified" | "Flagged" | "Missing" | "Error";
export type BatchStatus = "Queued" | "Processing" | "Completed" | "Error";

export interface ExtractedField {
  id: string;
  name: string;
  value: string;
  confidence: number;
  status: DocumentStatus;
  isFlagged: boolean;
  box?: { x: number; y: number; w: number; h: number };
}

export interface CivilRecordDocument {
  id: string;
  batchId: string;
  documentType: DocumentType;
  languageDetected: string;
  confidenceScore: number;
  status: DocumentStatus;
  imageUrl: string;
  fields: ExtractedField[];
}

export interface CivilRecordBatch {
  id: string;
  status: BatchStatus;
  progress: number;
  uploadDate: string;
  totalDocuments: number;
  processed: number;
  verified: number;
  flagged: number;
  missing: number;
  errors: number;
}

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}
