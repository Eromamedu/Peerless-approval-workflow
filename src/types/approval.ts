export type RequestStatus =
  | "Pending Review"
  | "Approved"
  | "Rejected"
  | "Returned";

export type RequestPriority =
  | "High"
  | "Medium"
  | "Low";

export type DecisionType =
  | "Approve"
  | "Reject"
  | "Return for Correction";

export interface RequestDocument {
  id: string;
  name: string;
  type: string;
  size: string;
}

export interface RequestComment {
  id: string;
  author: string;
  role: string;
  message: string;
  createdAt: string;
}

export interface RequestTimelineItem {
  id: string;
  title: string;
  description: string;
  actor: string;
  timestamp: string;
}

export interface ApprovalRequest {
  id: string;
  title: string;
  department: string;
  requester: string;
  requesterEmail: string;
  amount: number;
  status: RequestStatus;
  priority: RequestPriority;
  submittedAt: string;
  description: string;

  documents: RequestDocument[];

  comments: RequestComment[];

  timeline: RequestTimelineItem[];
}