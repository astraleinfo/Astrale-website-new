export const site = {
  name: "Astrale",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.astraleinfo.com",
  title: "Astrale – Web Development, Mobile Apps & IT Solutions in Chennai",
  description:
    "Astrale is a web and IT studio in Chennai. We design, build and support fast websites, mobile apps, e-commerce stores, IT infrastructure and AI automation.",
  keywords: [
    "web development company Chennai",
    "mobile app development Chennai",
    "e-commerce website development",
    "UI UX design agency",
    "IT infrastructure services Chennai",
    "AI automation",
    "Next.js developers India",
    "website maintenance",
    "Astrale",
  ],
  phone: "+917305961254",
  phoneDisplay: "+91 73059 61254",
  email: "info@astraleinfo.com",
  city: "Chennai",
  region: "Tamil Nadu",
  country: "IN",
  hours: "Monday–Saturday · 9 AM–7 PM IST",
  socials: {
    instagram: "https://www.instagram.com/astrale.in",
    linkedin: "https://www.linkedin.com/company/astrale-software",
    github: "https://github.com/astraleinfo",
  },
  // Google Apps Script web app that appends contact-form rows to the Google Sheet.
  sheetUrl:
    process.env.NEXT_PUBLIC_SHEET_URL ??
    "https://script.google.com/macros/s/AKfycbzcxtu9UE8Dm1bITZGmJDcM7b7u9RQ-doHwVfaeF9gss3MFx6SOqFpUhOumWFg7U2tS/exec",
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
};
