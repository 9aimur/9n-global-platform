/** The recruitment workflow. The database enforces the same rules from Phase 03 (docs/05-database-erd.md). */
export const pipeline = [
  "new",
  "under_review",
  "shortlisted",
  "interview_scheduled",
  "selected",
  "medical_processing",
  "visa_processing",
  "deployed",
] as const;
export const closedStatuses = ["rejected", "cancelled"] as const;
export const statuses = [...pipeline, ...closedStatuses] as const;
export type ApplicationStatus = (typeof statuses)[number];

export const statusLabels: Record<ApplicationStatus, string> = {
  new: "New",
  under_review: "Under review",
  shortlisted: "Shortlisted",
  interview_scheduled: "Interview scheduled",
  selected: "Selected",
  medical_processing: "Medical processing",
  visa_processing: "Visa processing",
  deployed: "Deployed",
  rejected: "Rejected",
  cancelled: "Cancelled",
};
