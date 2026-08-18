export type EventStatus = "Draft" | "Published" | "Archived";

export type EventRecord = {
  name: string;
  locationShort: string;
  location: string;
  date: string;
  userInitials: string;
  logo: string;
  startDate: string;
  endDate: string;
  venue: string;
  timezone: string;
  status: EventStatus;
  website: string;
  description: string;
};

export const eventStatuses: EventStatus[] = ["Draft", "Published", "Archived"];

export const timezones = [
  { value: "America/Denver", label: "Mountain Time (Denver)" },
  { value: "America/Los_Angeles", label: "Pacific Time (Los Angeles)" },
  { value: "America/Chicago", label: "Central Time (Chicago)" },
  { value: "America/New_York", label: "Eastern Time (New York)" },
  { value: "UTC", label: "UTC" },
];

export const event: EventRecord = {
  name: "RainFocus Summit",
  locationShort: "Lehi, UT",
  location: "Lehi, Utah",
  date: "December 15th",
  userInitials: "FL",
  logo: "/images/event-logo-full.png",
  startDate: "2026-12-15",
  endDate: "2026-12-17",
  venue: "RainFocus HQ",
  timezone: "America/Denver",
  status: "Published",
  website: "https://summit.rainfocus.com",
  description:
    "Annual customer conference for event marketers, planners, and partners.",
};

export function formatEventDate(startDate: string, endDate: string) {
  const start = new Date(`${startDate}T12:00:00`);
  const end = new Date(`${endDate}T12:00:00`);
  const startMonth = start.toLocaleDateString("en-US", { month: "long" });

  if (
    start.getFullYear() === end.getFullYear() &&
    start.getMonth() === end.getMonth() &&
    start.getDate() === end.getDate()
  ) {
    return `${startMonth} ${ordinal(start.getDate())}`;
  }

  if (
    start.getFullYear() === end.getFullYear() &&
    start.getMonth() === end.getMonth()
  ) {
    return `${startMonth} ${ordinal(start.getDate())}–${ordinal(end.getDate())}`;
  }

  const endMonth = end.toLocaleDateString("en-US", { month: "long" });
  return `${startMonth} ${ordinal(start.getDate())} – ${endMonth} ${ordinal(end.getDate())}`;
}

function ordinal(value: number) {
  const remainder = value % 100;

  if (remainder >= 11 && remainder <= 13) {
    return `${value}th`;
  }

  switch (value % 10) {
    case 1:
      return `${value}st`;
    case 2:
      return `${value}nd`;
    case 3:
      return `${value}rd`;
    default:
      return `${value}th`;
  }
}
