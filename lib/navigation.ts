export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Barbers", href: "/#barbers" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
];
