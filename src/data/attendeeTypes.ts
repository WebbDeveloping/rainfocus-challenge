import { packages } from "@/data/packages";

export type AttendeeVisibility = "Public" | "Hidden";
export type AttendeeStatus = "Active" | "Inactive";

export type AttendeeType = {
  id: string;
  name: string;
  publicLabel: string;
  description: string;
  capacity: number | null;
  defaultPackage: string;
  visibility: AttendeeVisibility;
  status: AttendeeStatus;
  workflow: string;
};

export const packageOptions = [...packages.map((item) => item.name), "None"];

export const workflowOptions = [
  "Attendee Registration",
  "VIP Registration",
  "Press Registration",
];

export const attendeeTypes: AttendeeType[] = [
  {
    id: "customer",
    name: "Customer",
    publicLabel: "Customer",
    description: "Existing customers registering for the main conference.",
    capacity: null,
    defaultPackage: "Full Conference",
    visibility: "Public",
    status: "Active",
    workflow: "Attendee Registration",
  },
  {
    id: "prospect",
    name: "Prospect",
    publicLabel: "Guest",
    description: "Prospective customers invited by sales or marketing.",
    capacity: 400,
    defaultPackage: "Full Conference",
    visibility: "Public",
    status: "Active",
    workflow: "Attendee Registration",
  },
  {
    id: "partner",
    name: "Partner",
    publicLabel: "Partner",
    description: "Channel and technology partners with a reserved allotment.",
    capacity: 150,
    defaultPackage: "Full Conference",
    visibility: "Hidden",
    status: "Active",
    workflow: "Attendee Registration",
  },
  {
    id: "press",
    name: "Press",
    publicLabel: "Media",
    description: "Analysts and press with complimentary access.",
    capacity: 40,
    defaultPackage: "Expo Only",
    visibility: "Hidden",
    status: "Active",
    workflow: "Press Registration",
  },
  {
    id: "vip",
    name: "VIP",
    publicLabel: "VIP",
    description: "Executives and hosted buyers with a concierge registration path.",
    capacity: 80,
    defaultPackage: "Full Conference",
    visibility: "Hidden",
    status: "Active",
    workflow: "VIP Registration",
  },
  {
    id: "speaker",
    name: "Speaker",
    publicLabel: "Speaker",
    description: "Accepted speakers and session moderators.",
    capacity: 120,
    defaultPackage: "Full Conference",
    visibility: "Hidden",
    status: "Active",
    workflow: "Attendee Registration",
  },
];
