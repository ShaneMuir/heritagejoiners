/**
 * Primary navigation, shared by the desktop header, its dropdowns and the
 * mobile menu. One list, so the three can never drift apart.
 */

export interface NavChild {
  href: string;
  label: string;
}

export interface NavGroup {
  heading: string;
  links: NavChild[];
}

export interface NavItem {
  href: string;
  label: string;
  /** Simple dropdown (Our work, Advice). */
  children?: NavChild[];
  /** Mega menu (Services). */
  groups?: NavGroup[];
}

export const serviceNavGroups: NavGroup[] = [
  {
    heading: 'Doors',
    links: [
      { href: '/services/doors', label: 'Doors' },
      { href: '/services/internal-door-fitting', label: 'Internal door fitting' },
      { href: '/services/external-door-fitting', label: 'External door fitting' },
      { href: '/services/door-fitting-costs', label: 'Door fitting costs' },
    ],
  },
  {
    heading: 'Interiors',
    links: [
      { href: '/services/staircases', label: 'Staircase renovation' },
      { href: '/services/banister-replacement', label: 'Banister replacement' },
      { href: '/services/kitchens', label: 'Kitchens' },
      { href: '/services/bespoke-joinery', label: 'Fitted wardrobes and joinery' },
      { href: '/services/skirting-architrave', label: 'Skirting and architrave' },
      { href: '/services/flooring', label: 'Flooring' },
    ],
  },
  {
    heading: 'Loft conversions',
    links: [
      { href: '/services/extensions-conversions', label: 'Loft conversions' },
      { href: '/services/dormer-loft-conversions', label: 'Dormer lofts' },
      { href: '/services/velux-loft-conversions', label: 'Velux lofts' },
      { href: '/services/hip-to-gable-loft-conversions', label: 'Hip to gable lofts' },
      { href: '/services/loft-conversion-costs', label: 'Loft conversion costs' },
    ],
  },
  {
    heading: 'Carpentry and exterior',
    links: [
      { href: '/services/windows', label: 'Windows' },
      { href: '/services/first-fix-carpentry', label: 'First fix carpentry' },
      { href: '/services/second-fix-carpentry', label: 'Second fix carpentry' },
      { href: '/services/roofing-carpentry', label: 'Roof carpentry' },
      { href: '/services/outdoor-carpentry', label: 'Outdoor carpentry' },
      { href: '/services/cladding-panelling', label: 'Cladding and panelling' },
    ],
  },
  {
    heading: 'Repair and specialist',
    links: [
      { href: '/services/timber-repair', label: 'Timber repair' },
      { href: '/services/woodworm-treatment', label: 'Woodworm treatment' },
      { href: '/services/finishing', label: 'Finishing' },
      { href: '/services/timber-hardwoods', label: 'Timber and hardwoods' },
      { href: '/services/maintenance-repairs', label: 'Maintenance and repairs' },
    ],
  },
];

export const navItems: NavItem[] = [
  { href: '/services', label: 'Services', groups: serviceNavGroups },
  {
    href: '/case-studies',
    label: 'Our work',
    children: [
      { href: '/case-studies', label: 'Case studies' },
      { href: '/gallery', label: 'Photo gallery' },
      { href: '/reviews', label: 'Customer reviews' },
    ],
  },
  {
    href: '/guides',
    label: 'Advice',
    children: [
      { href: '/guides', label: 'Guides' },
      { href: '/blog', label: 'Blog' },
      { href: '/repair-or-replace', label: 'Repair or replace?' },
    ],
  },
  { href: '/about', label: 'About' },
  { href: '/areas', label: 'Areas' },
];

/** Normalise a path so /foo, /foo/ and /foo.html all compare equal. */
export function normalisePath(path: string): string {
  return path.replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '') || '/';
}

/** True when `path` is this item's page, one of its children, or beneath it. */
export function isActive(item: NavItem, path: string): boolean {
  const p = normalisePath(path);
  const hrefs = [
    item.href,
    ...(item.children ?? []).map((c) => c.href),
    ...(item.groups ?? []).flatMap((g) => g.links.map((l) => l.href)),
  ];
  return hrefs.some((h) => p === h || p.startsWith(`${h}/`));
}
