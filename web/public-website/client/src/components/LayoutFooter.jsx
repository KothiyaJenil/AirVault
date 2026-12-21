import { Footer as SharedFooter } from '@shared';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Categories', to: '/categories' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function LayoutFooter() {
  return (
    <SharedFooter
      brandName="AirVault"
      companyName="Advanced Air Parts Pty Ltd"
      abn="XX XXX XXX XXX" // Replace with actual ABN
      address="Guildford, NSW 2161, Australia"
      phone="(02) 9000 0000"
      email="sales@advancedairparts.com.au"
      navItems={FOOTER_LINKS}
    />
  );
}
