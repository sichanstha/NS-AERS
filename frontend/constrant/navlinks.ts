export type NavLink = {
  name: string;
  path: string;
  isAnchor?: boolean;
};

export const navLinks: NavLink[] = [
  { name: "Home", path: "hero", isAnchor: true },
  { name: "How It Works", path: "how-it-works", isAnchor: true },
  { name: "Citizens", path: "citizens", isAnchor: true },
  { name: "Ambulances", path: "ambulances", isAnchor: true },
  { name: "Hospitals", path: "hospitals", isAnchor: true },
  { name: "About", path: "about", isAnchor: true },
];

export const authLink: NavLink = { name: "Login", path: "/auth/login" };

export const emergencyLink: NavLink = {
  name: "Emergency Assistance",
  path: "/emergency",
};
export const getHref = (link: NavLink) =>
  link.isAnchor ? `/#${link.path}` : link.path;