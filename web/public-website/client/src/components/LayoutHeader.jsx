import { Link } from 'react-router';
import {
  Header as SharedHeader,
  Button,
} from '@shared';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Categories', to: '/categories' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function LayoutHeader() {
  return (
    <SharedHeader
      brandName="AirVault"
      subtitle="Advanced Air Parts"
      navItems={NAV_ITEMS}
      rightActions={
        <Link to="/login">
          <Button size="sm">Trade Login</Button>
        </Link>
      }
    />
  );
}
