import { packages } from "@/data/packages";

export type CodeStatus = "Active" | "Scheduled" | "Expired" | "Exhausted";
export type DiscountKind = "Percent" | "Amount";

export type Discount = {
  id: string;
  code: string;
  description: string;
  kind: DiscountKind;
  value: number;
  appliesTo: string[];
  used: number;
  limit: number | null;
  startsAt: string;
  endsAt: string;
  status: CodeStatus;
};

export const discountPackageNames = packages.map((item) => item.name);

export const discounts: Discount[] = [
  {
    id: "earlybird",
    code: "EARLYBIRD",
    description: "Early-bird pricing on the full in-person conference pass.",
    kind: "Percent",
    value: 20,
    appliesTo: ["Full Conference"],
    used: 903,
    limit: 1000,
    startsAt: "2026-08-01",
    endsAt: "2026-10-15",
    status: "Active",
  },
  {
    id: "group10",
    code: "GROUP10",
    description: "Group rate for teams registering five or more people.",
    kind: "Percent",
    value: 10,
    appliesTo: ["Full Conference", "Expo Only", "Virtual Pass"],
    used: 46,
    limit: null,
    startsAt: "2026-08-01",
    endsAt: "2026-12-14",
    status: "Active",
  },
  {
    id: "adobe25",
    code: "ADOBE25",
    description: "Customer success promo for Adobe Summit alumni.",
    kind: "Percent",
    value: 25,
    appliesTo: ["Full Conference"],
    used: 18,
    limit: 50,
    startsAt: "2026-08-15",
    endsAt: "2026-11-30",
    status: "Active",
  },
  {
    id: "expo50",
    code: "EXPO50",
    description: "Flat $50 off expo-only registration.",
    kind: "Amount",
    value: 50,
    appliesTo: ["Expo Only"],
    used: 120,
    limit: 200,
    startsAt: "2026-09-01",
    endsAt: "2026-12-10",
    status: "Scheduled",
  },
  {
    id: "virtual15",
    code: "VIRTUAL15",
    description: "Late-season push for remote attendance.",
    kind: "Percent",
    value: 15,
    appliesTo: ["Virtual Pass"],
    used: 0,
    limit: 300,
    startsAt: "2026-11-01",
    endsAt: "2026-12-14",
    status: "Scheduled",
  },
  {
    id: "summer25",
    code: "SUMMER25",
    description: "Summer flash sale. Closed after June.",
    kind: "Percent",
    value: 25,
    appliesTo: ["Full Conference", "Virtual Pass"],
    used: 210,
    limit: 250,
    startsAt: "2026-06-01",
    endsAt: "2026-06-30",
    status: "Expired",
  },
];

export function formatDiscountValue(kind: DiscountKind, value: number) {
  if (kind === "Percent") {
    return `${value}%`;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatAppliesTo(packagesList: string[]) {
  if (packagesList.length === 0) {
    return "None";
  }

  if (packagesList.length === discountPackageNames.length) {
    return "All packages";
  }

  if (packagesList.length <= 2) {
    return packagesList.join(", ");
  }

  return `${packagesList.slice(0, 2).join(", ")} +${packagesList.length - 2}`;
}
