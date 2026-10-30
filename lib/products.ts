import type * as Icons from "@/components/icons";

export type IconName = keyof typeof Icons;

export type Product = {
  /** Section anchor, e.g. "#clinic" in the nav. */
  id: string;
  badge: string;
  title: string;
  titleAccent: string;
  problem: string;
  ready: string;
  image: string;
  imageAlt: string;
  quoteLabel: string;
  quote: string;
  featuresTitle: string;
  features: { icon: IconName; text: string }[];
  demoTitle: string;
  demoText: string;
  demoCta: string;
  demoNote: string;
};

// Each entry renders as its own spotlight section; add a product here to put it on the page.
export const products: Product[] = [
  {
    id: "clinic",
    badge: "Available now · Clinic management software",
    title: "Your clinic,",
    titleAccent: "organised in one place.",
    problem: "Registers, spreadsheets, and scattered tools slow everyone down.",
    ready: "Ready to deploy",
    image: "/images/industry-clinic.webp",
    imageAlt: "A bright, modern clinic",
    quoteLabel: "Astrale PMS",
    quote: "Astrale’s Patient Management System brings your daily workflows together.",
    featuresTitle: "Manage:",
    features: [
      { icon: "Users", text: "Patient registration and records" },
      { icon: "Clock", text: "Appointments and waiting queues" },
      { icon: "MonitorBar", text: "Doctor dashboards and treatment plans" },
      { icon: "Pen", text: "Billing, invoices, and consent forms" },
      { icon: "Cart", text: "Inventory and expenses" },
      { icon: "Chat", text: "Follow-up reminders and reports" },
      { icon: "Eye", text: "Role-based team access" },
    ],
    demoTitle: "See how it fits your clinic.",
    demoText: "Book a personalised walkthrough.",
    demoCta: "Book Your Demo",
    demoNote: "Bring your questions.",
  },
];
