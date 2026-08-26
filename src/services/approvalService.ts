import type {
  ApprovalRequest,
  DecisionType,
} from "../types/approval";

const requests: ApprovalRequest[] = [
  {
    id: "REQ-1001",
    title: "Office Equipment Purchase",
    department: "Operations",
    requester: "Sarah Johnson",
    requesterEmail: "sarah.johnson@example.com",
    amount: 485000,
    status: "Pending Review",
    priority: "High",
    submittedAt: "25 Aug 2026, 09:42 AM",

    description:
      "Request for the purchase of new laptops and monitors for the operations team to support the expansion of the department.",

    documents: [
      {
        id: "DOC-1",
        name: "Equipment Quotation.pdf",
        type: "PDF",
        size: "1.8 MB",
      },
      {
        id: "DOC-2",
        name: "Procurement Request.xlsx",
        type: "XLSX",
        size: "842 KB",
      },
    ],

    comments: [
      {
        id: "COM-1",
        author: "Sarah Johnson",
        role: "Operations Manager",
        message:
          "The current equipment is outdated and affecting team productivity.",
        createdAt: "25 Aug 2026, 09:45 AM",
      },
    ],

    timeline: [
      {
        id: "TIME-1",
        title: "Request submitted",
        description:
          "Request was submitted for approval.",
        actor: "Sarah Johnson",
        timestamp: "25 Aug 2026, 09:42 AM",
      },
      {
        id: "TIME-2",
        title: "Department review completed",
        description:
          "Department manager completed the initial review.",
        actor: "Michael Brown",
        timestamp: "25 Aug 2026, 10:15 AM",
      },
    ],
  },

  {
    id: "REQ-1002",
    title: "Marketing Campaign Budget",
    department: "Marketing",
    requester: "David Williams",
    requesterEmail: "david.williams@example.com",
    amount: 1250000,
    status: "Pending Review",
    priority: "Medium",
    submittedAt: "24 Aug 2026, 02:18 PM",

    description:
      "Budget approval for the upcoming Q4 marketing campaign across digital and traditional channels.",

    documents: [
      {
        id: "DOC-3",
        name: "Campaign Proposal.pdf",
        type: "PDF",
        size: "2.4 MB",
      },
    ],

    comments: [],

    timeline: [
      {
        id: "TIME-3",
        title: "Request submitted",
        description:
          "Marketing budget request submitted.",
        actor: "David Williams",
        timestamp: "24 Aug 2026, 02:18 PM",
      },
    ],
  },

  {
    id: "REQ-1003",
    title: "Staff Training Programme",
    department: "Human Resources",
    requester: "Emily Davis",
    requesterEmail: "emily.davis@example.com",
    amount: 320000,
    status: "Approved",
    priority: "Low",
    submittedAt: "23 Aug 2026, 11:05 AM",

    description:
      "Approval request for a professional development programme for selected members of staff.",

    documents: [
      {
        id: "DOC-4",
        name: "Training Proposal.pdf",
        type: "PDF",
        size: "1.2 MB",
      },
    ],

    comments: [
      {
        id: "COM-2",
        author: "James Wilson",
        role: "Operations Reviewer",
        message:
          "The training programme aligns with the department's development objectives.",
        createdAt: "23 Aug 2026, 01:22 PM",
      },
    ],

    timeline: [
      {
        id: "TIME-4",
        title: "Request submitted",
        description:
          "Training request submitted.",
        actor: "Emily Davis",
        timestamp: "23 Aug 2026, 11:05 AM",
      },
      {
        id: "TIME-5",
        title: "Request approved",
        description:
          "Request was approved by the operations reviewer.",
        actor: "James Wilson",
        timestamp: "23 Aug 2026, 01:25 PM",
      },
    ],
  },

  {
    id: "REQ-1004",
    title: "Software Licence Renewal",
    department: "Technology",
    requester: "Daniel Smith",
    requesterEmail: "daniel.smith@example.com",
    amount: 760000,
    status: "Returned",
    priority: "High",
    submittedAt: "22 Aug 2026, 03:40 PM",

    description:
      "Renewal request for critical software licences used by the technology team.",

    documents: [
      {
        id: "DOC-5",
        name: "Licence Renewal Quote.pdf",
        type: "PDF",
        size: "950 KB",
      },
    ],

    comments: [
      {
        id: "COM-3",
        author: "James Wilson",
        role: "Operations Reviewer",
        message:
          "Please provide the updated vendor quotation before approval.",
        createdAt: "23 Aug 2026, 09:30 AM",
      },
    ],

    timeline: [
      {
        id: "TIME-6",
        title: "Request submitted",
        description:
          "Software licence renewal submitted.",
        actor: "Daniel Smith",
        timestamp: "22 Aug 2026, 03:40 PM",
      },
      {
        id: "TIME-7",
        title: "Returned for correction",
        description:
          "Additional vendor documentation requested.",
        actor: "James Wilson",
        timestamp: "23 Aug 2026, 09:30 AM",
      },
    ],
  },
];

export async function listRequests(): Promise<ApprovalRequest[]> {
  await delay(700);

  return [...requests];
}

export async function getRequestById(
  id: string
): Promise<ApprovalRequest | null> {
  await delay(600);

  const request = requests.find(
    (item) => item.id === id
  );

  return request ? { ...request } : null;
}

export async function decideRequest(
  id: string,
  decision: DecisionType,
  comment: string
): Promise<ApprovalRequest> {
  await delay(900);

  const requestIndex = requests.findIndex(
    (item) => item.id === id
  );

  if (requestIndex === -1) {
    throw new Error("Request could not be found.");
  }

  const request = requests[requestIndex];

  let newStatus: ApprovalRequest["status"];

  switch (decision) {
    case "Approve":
      newStatus = "Approved";
      break;

    case "Reject":
      newStatus = "Rejected";
      break;

    case "Return for Correction":
      newStatus = "Returned";
      break;
  }

  const newComment = {
    id: `COM-${Date.now()}`,
    author: "Current Reviewer",
    role: "Operations Reviewer",
    message: comment,
    createdAt: new Date().toLocaleString(),
  };

  const newTimelineItem = {
    id: `TIME-${Date.now()}`,
    title: decision,
    description: comment,
    actor: "Current Reviewer",
    timestamp: new Date().toLocaleString(),
  };

  const updatedRequest: ApprovalRequest = {
    ...request,
    status: newStatus,
    comments: [
      ...request.comments,
      newComment,
    ],
    timeline: [
      ...request.timeline,
      newTimelineItem,
    ],
  };

  requests[requestIndex] = updatedRequest;

  return { ...updatedRequest };
}

function delay(ms: number) {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}