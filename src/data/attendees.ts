import { attendeeTypes } from "@/data/attendeeTypes";
import { packages, packagePrice as priceForPackage } from "@/data/packages";

export type RegistrationStatus = "Registered" | "Pending" | "Cancelled";

export type AttendeeTask = {
  label: string;
  done: boolean;
};

export type Attendee = {
  id: string;
  name: string;
  email: string;
  company: string;
  title: string;
  type: string;
  package: string;
  status: RegistrationStatus;
  registeredAt: string;
  orderId: string;
  orderTotal: number;
  tasks: AttendeeTask[];
};

export const registrationStatuses: RegistrationStatus[] = [
  "Registered",
  "Pending",
  "Cancelled",
];

export const attendeeTypeNames = attendeeTypes.map((type) => type.name);

export const attendeePackageNames = packages.map((item) => item.name);

export function packagePrice(packageName: string) {
  return priceForPackage(packageName);
}

const defaultTasks: AttendeeTask[] = [
  { label: "Complete registration", done: true },
  { label: "Book hotel", done: false },
  { label: "Build session schedule", done: false },
];

export const attendees: Attendee[] = [
  {
    id: "maya-chen",
    name: "Maya Chen",
    email: "maya.chen@adobe.com",
    company: "Adobe",
    title: "Director of Event Marketing",
    type: "Customer",
    package: "Full Conference",
    status: "Registered",
    registeredAt: "2026-10-03",
    orderId: "RF-10482",
    orderTotal: 1295,
    tasks: [
      { label: "Complete registration", done: true },
      { label: "Book hotel", done: true },
      { label: "Build session schedule", done: true },
    ],
  },
  {
    id: "jordan-hale",
    name: "Jordan Hale",
    email: "jordan.hale@ibm.com",
    company: "IBM",
    title: "Global Events Lead",
    type: "Customer",
    package: "Full Conference",
    status: "Registered",
    registeredAt: "2026-09-18",
    orderId: "RF-10391",
    orderTotal: 1295,
    tasks: [
      { label: "Complete registration", done: true },
      { label: "Book hotel", done: true },
      { label: "Build session schedule", done: false },
    ],
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    email: "priya.nair@zscaler.com",
    company: "Zscaler",
    title: "Field Marketing Manager",
    type: "Prospect",
    package: "Full Conference",
    status: "Pending",
    registeredAt: "2026-11-02",
    orderId: "RF-10614",
    orderTotal: 1295,
    tasks: [
      { label: "Complete registration", done: false },
      { label: "Book hotel", done: false },
      { label: "Build session schedule", done: false },
    ],
  },
  {
    id: "luis-ortega",
    name: "Luis Ortega",
    email: "luis.ortega@ellucian.com",
    company: "Ellucian",
    title: "Manager, Customer Events",
    type: "Customer",
    package: "Virtual Pass",
    status: "Registered",
    registeredAt: "2026-10-21",
    orderId: "RF-10540",
    orderTotal: 199,
    tasks: [
      { label: "Complete registration", done: true },
      { label: "Select livestream sessions", done: true },
      { label: "Add to calendar", done: false },
    ],
  },
  {
    id: "hannah-brooks",
    name: "Hannah Brooks",
    email: "hannah.brooks@trimble.com",
    company: "Trimble",
    title: "Partner Marketing Lead",
    type: "Partner",
    package: "Full Conference",
    status: "Registered",
    registeredAt: "2026-09-29",
    orderId: "RF-10412",
    orderTotal: 1295,
    tasks: [
      { label: "Complete registration", done: true },
      { label: "Book hotel", done: true },
      { label: "Assign booth staff", done: false },
    ],
  },
  {
    id: "sam-okonkwo",
    name: "Sam Okonkwo",
    email: "sokonkwo@forrester.com",
    company: "Forrester",
    title: "Principal Analyst",
    type: "Press",
    package: "Expo Only",
    status: "Registered",
    registeredAt: "2026-11-08",
    orderId: "RF-10651",
    orderTotal: 0,
    tasks: [
      { label: "Complete media registration", done: true },
      { label: "Upload headshot", done: true },
      { label: "Request analyst briefing", done: false },
    ],
  },
  {
    id: "elena-voss",
    name: "Elena Voss",
    email: "elena.voss@salesforce.com",
    company: "Salesforce",
    title: "VP, Customer Experience",
    type: "VIP",
    package: "Full Conference",
    status: "Registered",
    registeredAt: "2026-08-22",
    orderId: "RF-10204",
    orderTotal: 0,
    tasks: [
      { label: "Complete registration", done: true },
      { label: "Book hotel", done: true },
      { label: "Confirm hosted dinner", done: true },
    ],
  },
  {
    id: "chris-lang",
    name: "Chris Lang",
    email: "chris.lang@sessionboard.com",
    company: "Sessionboard",
    title: "Head of Product",
    type: "Speaker",
    package: "Full Conference",
    status: "Registered",
    registeredAt: "2026-10-11",
    orderId: "RF-10502",
    orderTotal: 0,
    tasks: [
      { label: "Accept speaker agreement", done: true },
      { label: "Upload slides", done: false },
      { label: "Confirm AV needs", done: false },
    ],
  },
  {
    id: "riley-cho",
    name: "Riley Cho",
    email: "riley.cho@adobe.com",
    company: "Adobe",
    title: "Marketo Engage Strategist",
    type: "Customer",
    package: "Full Conference",
    status: "Registered",
    registeredAt: "2026-10-07",
    orderId: "RF-10490",
    orderTotal: 1295,
    tasks: defaultTasks,
  },
  {
    id: "noah-berg",
    name: "Noah Berg",
    email: "noah.berg@workfront.com",
    company: "Adobe Workfront",
    title: "Solutions Consultant",
    type: "Partner",
    package: "Expo Only",
    status: "Pending",
    registeredAt: "2026-11-14",
    orderId: "RF-10688",
    orderTotal: 295,
    tasks: [
      { label: "Complete registration", done: false },
      { label: "Pick up lead scanner", done: false },
      { label: "Confirm booth number", done: true },
    ],
  },
  {
    id: "aisha-rahman",
    name: "Aisha Rahman",
    email: "aisha.rahman@gartner.com",
    company: "Gartner",
    title: "Senior Director Analyst",
    type: "Press",
    package: "Expo Only",
    status: "Registered",
    registeredAt: "2026-11-01",
    orderId: "RF-10608",
    orderTotal: 0,
    tasks: [
      { label: "Complete media registration", done: true },
      { label: "Upload headshot", done: false },
      { label: "Request analyst briefing", done: false },
    ],
  },
  {
    id: "olivia-park",
    name: "Olivia Park",
    email: "olivia.park@autodesk.com",
    company: "Autodesk",
    title: "Event Operations Manager",
    type: "Prospect",
    package: "Full Conference",
    status: "Cancelled",
    registeredAt: "2026-09-12",
    orderId: "RF-10355",
    orderTotal: 0,
    tasks: [
      { label: "Complete registration", done: true },
      { label: "Cancel hotel", done: true },
      { label: "Process refund", done: true },
    ],
  },
  {
    id: "marcus-reid",
    name: "Marcus Reid",
    email: "marcus.reid@servicenow.com",
    company: "ServiceNow",
    title: "Head of Industry Events",
    type: "Customer",
    package: "Full Conference",
    status: "Registered",
    registeredAt: "2026-10-16",
    orderId: "RF-10521",
    orderTotal: 1295,
    tasks: [
      { label: "Complete registration", done: true },
      { label: "Book hotel", done: false },
      { label: "Build session schedule", done: false },
    ],
  },
  {
    id: "jenna-solis",
    name: "Jenna Solis",
    email: "jenna.solis@snowflake.com",
    company: "Snowflake",
    title: "Chief Customer Officer",
    type: "VIP",
    package: "Full Conference",
    status: "Pending",
    registeredAt: "2026-11-18",
    orderId: "RF-10702",
    orderTotal: 0,
    tasks: [
      { label: "Complete registration", done: false },
      { label: "Book hotel", done: false },
      { label: "Confirm hosted dinner", done: false },
    ],
  },
  {
    id: "devon-price",
    name: "Devon Price",
    email: "devon.price@eventtechlive.com",
    company: "Event Tech Live",
    title: "Editor",
    type: "Press",
    package: "Expo Only",
    status: "Registered",
    registeredAt: "2026-10-28",
    orderId: "RF-10577",
    orderTotal: 0,
    tasks: [
      { label: "Complete media registration", done: true },
      { label: "Request press kit", done: true },
      { label: "Schedule interviews", done: false },
    ],
  },
];

export function nextOrderId(existing: Attendee[]) {
  const numbers = existing.map((person) => {
    const match = person.orderId.match(/RF-(\d+)/);
    return match ? Number(match[1]) : 0;
  });
  const next = Math.max(...numbers, 10700) + 1;
  return `RF-${next}`;
}

export function formatRegisteredDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export { formatCurrency } from "@/lib/format";
