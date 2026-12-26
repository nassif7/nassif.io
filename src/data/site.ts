export type NavItem = { label: string; href: string; action?: 'contact'; standalone?: boolean }

export const site = {
  title: 'Nassif Nassif',
  nav: [
    { label: '2026', href: '/2026', standalone: true },
    { label: 'Studio', href: 'https://studio.nassif.pro' },
  ] as NavItem[],
  footerQuote: 'Built with love, shipped with hope',
}
