import { Outlet } from 'react-router';
import LayoutHeader from '../components/LayoutHeader';
import LayoutFooter from '../components/LayoutFooter';
import { StickyCallButton } from '@shared';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <LayoutHeader />

      <main className="flex-1">
        <Outlet />
      </main>

      <LayoutFooter />

      <StickyCallButton phoneNumber="(02) 9000 0000" />
    </div>
  );
}
