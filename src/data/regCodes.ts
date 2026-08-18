export type CodeStatus = "Active" | "Scheduled" | "Expired" | "Exhausted";

export type RegCode = {
  id: string;
  code: string;
  description: string;
  type: string;
  packageName: string | null;
  used: number;
  limit: number | null;
  expiresAt: string | null;
  status: CodeStatus;
};

export const regCodes: RegCode[] = [
  {
    id: "press-2026",
    code: "PRESS2026",
    description: "Complimentary media registration for analysts and press.",
    type: "Press",
    packageName: "Expo Only",
    used: 28,
    limit: 40,
    expiresAt: "2026-12-14",
    status: "Active",
  },
  {
    id: "employee",
    code: "EMPLOYEE",
    description: "Internal RainFocus staff access. Hidden from public registration.",
    type: "Customer",
    packageName: "Full Conference",
    used: 12,
    limit: null,
    expiresAt: null,
    status: "Active",
  },
  {
    id: "partner-allotment",
    code: "PARTNER-ALLOTMENT",
    description: "Reserved partner seats against the channel allotment.",
    type: "Partner",
    packageName: "Full Conference",
    used: 61,
    limit: 150,
    expiresAt: "2026-11-30",
    status: "Active",
  },
  {
    id: "speaker-2026",
    code: "SPEAKER2026",
    description: "Accepted speakers and moderators from the content review.",
    type: "Speaker",
    packageName: "Full Conference",
    used: 44,
    limit: 120,
    expiresAt: "2026-11-15",
    status: "Active",
  },
  {
    id: "vip-hosted",
    code: "VIP-HOSTED",
    description: "Hosted-buyer invite that unlocks the VIP Experience package.",
    type: "VIP",
    packageName: "VIP Experience",
    used: 24,
    limit: 80,
    expiresAt: "2026-12-01",
    status: "Active",
  },
  {
    id: "sales-invite",
    code: "SALES-INVITE",
    description: "Prospect invites issued by account executives.",
    type: "Prospect",
    packageName: "Full Conference",
    used: 40,
    limit: 40,
    expiresAt: "2026-12-10",
    status: "Exhausted",
  },
  {
    id: "analyst-day",
    code: "ANALYST-DAY",
    description: "Limited briefing-day access for industry analysts.",
    type: "Press",
    packageName: "Expo Only",
    used: 9,
    limit: 15,
    expiresAt: "2026-08-01",
    status: "Expired",
  },
];
