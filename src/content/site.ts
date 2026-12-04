/**
 * Site-wide profile and contact settings.
 *
 * Everything here is verified from the GitHub profile, the profile README,
 * or information supplied by Anshuman. Fill in the `null` values when ready.
 */
export const site = {
  name: "Anshuman Kumar",
  initials: "AK",
  title: "Anshuman Kumar · Medicine, Research & Engineering",
  description:
    "Anshuman Kumar is a student at Bellarmine College Preparatory and a student researcher at UC Santa Cruz, exploring the intersection of medicine, artificial intelligence and engineering.",
  tagline: "Medicine. Engineering. Research.",
  intro: "Exploring how technology can improve healthcare and solve meaningful scientific problems.",
  location: "San Jose, California",
  school: "Bellarmine College Preparatory",
  /** Public URL once deployed, e.g. "https://a6nkay-source.github.io/a6nkay-source". */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  links: {
    github: "https://github.com/a6nkay-source",
    linkedin: "https://www.linkedin.com/in/anshuman-kumar-43a2ab309/",
  },
  /** Professional email. Leave null to hide it; the contact section points to LinkedIn instead. */
  email: null as string | null,
  /**
   * Form backend. Any endpoint that accepts a JSON POST works
   * (e.g. a Formspree form URL). Set NEXT_PUBLIC_CONTACT_ENDPOINT in .env.local.
   */
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? null,
} as const;

export const navItems = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "recognition", label: "Recognition" },
  { id: "contact", label: "Contact" },
] as const;
