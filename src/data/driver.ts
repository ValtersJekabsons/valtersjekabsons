export const driver = {
  name: "Valters Jēkabsons",
  alternateNames: ["Valters Jekabsons", "Valters Jēkabsons #92"],
  number: 92,
  country: "Latvia",
  discipline: "Drift racing",
  classes: ["LAF Street"],
  team: "Brokesports",
  email: "contact@valtersjekabsons.com",
  website: "https://valtersjekabsons.com",
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/about/" },
  { label: "The car", href: "/car/" },
  { label: "Videos", href: "/videos/" },
  { label: "Photos", href: "/photos/" },
  { label: "Partners", href: "/partners/" },
  { label: "Contact me", href: "/contact/" },
] as const;
