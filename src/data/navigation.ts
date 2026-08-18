export type NavChild = {
  id: string;
  label: string;
  href: string;
};

export type NavItem = {
  id: string;
  label: string;
  href: string;
  children?: NavChild[];
};

export const navigation: NavItem[] = [
  { id: "guide", label: "Guide", href: "/" },
  {
    id: "attendees",
    label: "Attendees",
    href: "/attendees",
    children: [
      { id: "attendees-list", label: "Attendees", href: "/attendees" },
      { id: "attendee-types", label: "Attendee types", href: "/attendees/types" },
      { id: "packages", label: "Packages", href: "/attendees/packages" },
      { id: "reg-codes", label: "Reg codes", href: "/attendees/reg-codes" },
      { id: "discounts", label: "Discounts", href: "/attendees/discounts" },
    ],
  },
  { id: "content", label: "Content", href: "/content" },
  { id: "exhibitors", label: "Exhibitors", href: "/exhibitors" },
];

export function isNavItemActive(href: string, pathname: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function isNavChildActive(href: string, pathname: string) {
  return pathname === href;
}
