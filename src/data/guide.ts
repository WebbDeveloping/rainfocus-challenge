export const guide = {
  title: "Event setup guide",
  description:
    "See the available list of modules below. We suggest that you start with the attendee module.",
};

export type SettingItem = {
  title: string;
  description: string;
  href?: string;
};

export type WorkflowItem = {
  id: string;
  title: string;
  description: string;
  icon: "logicArrow" | "computer";
};

export const settingItems: SettingItem[] = [
  {
    title: "General",
    description: "Define Attendee types & attributes",
    href: "/attendees/types",
  },
  {
    title: "Title",
    description:
      "Description that explains the value goes here. Description that explains the value goes here.",
  },
  {
    title: "Title",
    description:
      "Description that explains the value goes here. Description that explains the value goes here.",
  },
];

export const registrationWorkflows: WorkflowItem[] = [
  {
    id: "attendee-registration-1",
    title: "Attendee Registration",
    description: "Start by creating a general registration workflow",
    icon: "logicArrow",
  },
  {
    id: "attendee-registration-2",
    title: "Attendee Registration",
    description: "Start by creating a general registration workflow",
    icon: "logicArrow",
  },
  {
    id: "attendee-registration-3",
    title: "Attendee Registration",
    description: "Start by creating a general registration workflow",
    icon: "logicArrow",
  },
];

export const experienceWorkflows: WorkflowItem[] = [
  {
    id: "attendee-portal",
    title: "Attendee Portal",
    description:
      "Manage the portal that attendees will see after they’ve register for your event.",
    icon: "computer",
  },
];
