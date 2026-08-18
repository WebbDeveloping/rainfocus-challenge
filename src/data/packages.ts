export type PackageVisibility = "Public" | "Hidden";
export type PackageStatus = "Active" | "Inactive" | "Sold out";

export type EventPackage = {
  id: string;
  name: string;
  description: string;
  price: number;
  capacity: number | null;
  sold: number;
  visibility: PackageVisibility;
  status: PackageStatus;
  includes: string[];
  availableTo: string[];
};

export const packages: EventPackage[] = [
  {
    id: "full-conference",
    name: "Full Conference",
    description: "In-person access to sessions, expo, and the attendee party.",
    price: 1295,
    capacity: 2500,
    sold: 1842,
    visibility: "Public",
    status: "Active",
    includes: [
      "All breakout sessions",
      "Keynotes",
      "Expo hall",
      "Attendee party",
      "Session recordings for 30 days",
    ],
    availableTo: ["Customer", "Prospect", "Partner", "VIP", "Speaker"],
  },
  {
    id: "expo-only",
    name: "Expo Only",
    description: "Show-floor access plus keynotes. Used by partners and press.",
    price: 295,
    capacity: 800,
    sold: 516,
    visibility: "Public",
    status: "Active",
    includes: ["Keynotes", "Expo hall", "Exhibitor reception"],
    availableTo: ["Customer", "Prospect", "Partner", "Press"],
  },
  {
    id: "virtual-pass",
    name: "Virtual Pass",
    description: "Livestream access for remote attendees who cannot travel.",
    price: 199,
    capacity: 1500,
    sold: 388,
    visibility: "Public",
    status: "Active",
    includes: [
      "Livestream sessions",
      "Virtual expo",
      "Session recordings for 30 days",
    ],
    availableTo: ["Customer", "Prospect", "Partner"],
  },
  {
    id: "workshop-add-on",
    name: "Workshop Add-on",
    description: "Monday pre-day labs. Limited seats, sold with a conference pass.",
    price: 495,
    capacity: 80,
    sold: 78,
    visibility: "Public",
    status: "Sold out",
    includes: ["Monday workshop track", "Lab workbook", "Lunch"],
    availableTo: ["Customer", "Prospect", "Partner", "VIP"],
  },
  {
    id: "vip-experience",
    name: "VIP Experience",
    description: "Hosted-buyer path with concierge registration and a private dinner.",
    price: 0,
    capacity: 80,
    sold: 24,
    visibility: "Hidden",
    status: "Active",
    includes: [
      "Full Conference access",
      "Concierge check-in",
      "Hosted dinner",
      "Priority seating",
    ],
    availableTo: ["VIP"],
  },
];

export function packagePrice(packageName: string) {
  return packages.find((item) => item.name === packageName)?.price ?? 0;
}
