/**
 * Shared constants (JS version of TypeScript types)
 */

export const DocumentType = {
  BIRTH: "Birth",
  MARRIAGE: "Marriage",
  DEATH: "Death",
  BLANK: "Blank",
  UNKNOWN: "Unknown",
};

export const DocumentStatus = {
  VERIFIED: "Verified",
  FLAGGED: "Flagged",
  MISSING: "Missing",
  ERROR: "Error",
};

export const BatchStatus = {
  QUEUED: "Queued",
  PROCESSING: "Processing",
  COMPLETED: "Completed",
  ERROR: "Error",
};

/**
 * Example object structures (for reference only)
 */

// Example ExtractedField
// {
//   id: "1",
//   name: "Name",
//   value: "John",
//   confidence: 0.95,
//   status: DocumentStatus.VERIFIED,
//   isFlagged: false,
//   box: { x: 0, y: 0, w: 100, h: 50 }
// }

// Example API response
export const demoResponseExample = {
  message: "Hello from Express server",
};