type NavigationItem =
  | { label: string; href: string; children?: never }
  | { label: string; href?: never; children: NavigationLink[] };

type NavigationLink = { label: string; href: string };

export const navigationLinks: NavigationItem[] = [
  {
    label: "About",
    children: [
      {
        href: "/about/terms-of-reference",
        label: "Terms of Reference",
      },
      {
        href: "https://icaci.org/files/documents/reference_docs/ICA_Code_of_Conduct_20260228_EN.pdf",
        label: "Code of Conduct",
      },
      {
        href: "/about/research-agenda",
        label: "Research Agenda",
      },
    ],
  },
  {
    label: "Activities",
    children: [
      {
        href: "/activities/online-community-meet-ups",
        label: "Online Community Meet-Ups",
      },
      { href: "/past-activities", label: "Past Activities" },
    ],
  },
  {
    label: "Resources",
    children: [
      { href: "/resources/map-tutorials", label: "NGC Map Tutorials" },
      { href: "/resources/papers", label: "Papers and Publications" },
      {
        href: "/resources/30daymapchallenge/2026",
        label: "30 Day Map Challenge 2026",
      },
      {
        href: "/resources/30daymapchallenge/2025",
        label: "30 Day Map Challenge 2025",
      },
      { href: "/resources/branding", label: "Branding" },
      {
        href: "/resources/eurocarto-2024-contributions",
        label: "Young scholar voices (EuroCarto 24)",
      },
      {
        href: "/resources/padlet-cartographic-networks",
        label: "Padlet Cartographic Networks",
      },
    ],
  },
  { label: "Contact", href: "/#contact" },
];
