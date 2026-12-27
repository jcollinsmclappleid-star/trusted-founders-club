export const siteConfig = {
  name: "Test site Couns",
  description:
    "Test site Couns offers psychotherapy and counselling for individuals and couples, in person in Little Hampden, near Great Missenden in Buckinghamshire, and online.",
  place: "Little Hampden, near Great Missenden, Buckinghamshire",
} as const;

export const robotsTag = "noindex, nofollow, noarchive, nosnippet, noimageindex";

export const previewRobots = {
  index: false,
  follow: false,
  noarchive: true,
  nosnippet: true,
  noimageindex: true,
  googleBot: {
    index: false,
    follow: false,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
  },
} as const;

export type MenuChild = { id: string; label: string };

export type MenuItem = {
  id: string;
  label: string;
  children?: MenuChild[];
};

export const menuItems: MenuItem[] = [
  { id: "about", label: "About" },
  { id: "individual-therapy", label: "Individual" },
  { id: "couples-therapy", label: "Couples" },
  { id: "in-person", label: "Location" },
  { id: "fees", label: "Fees" },
  { id: "contact", label: "Contact" },
];

export const desktopNav = [
  { id: "about", label: "About" },
  { id: "individual-therapy", label: "Individual" },
  { id: "couples-therapy", label: "Couples" },
  { id: "in-person", label: "Location" },
  { id: "fees", label: "Fees" },
  { id: "contact", label: "Contact" },
] as const;

export const sectionIds = [
  "top",
  "in-person",
  "individual-therapy",
  "couples-therapy",
  "about",
  "approach",
  "experience",
  "fees",
  "online",
  "questions",
  "contact",
] as const;

export function navIsCurrent(itemId: string, activeId: string) {
  if (itemId === "fees") return activeId === "fees" || activeId === "questions";
  if (itemId === "about") return activeId === "about" || activeId === "approach" || activeId === "experience";
  return itemId === activeId;
}

export const chapterLabels: Record<string, string> = {
  top: "Little Hampden",
  "in-person": "The garden room",
  "individual-therapy": "Individual therapy",
  grief: "Bereavement and loss",
  "work-and-life": "Work related issues",
  "couples-therapy": "Couples",
  relating: "Sexual identity",
  about: "About",
  approach: "Working together",
  experience: "Training and membership",
  online: "Online",
  fees: "Fees",
  questions: "Before you get in touch",
  contact: "Get in touch",
};
