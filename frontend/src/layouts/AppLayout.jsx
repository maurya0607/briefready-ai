import { Outlet } from 'react-router-dom';
import AppNavbar from '../components/AppNavbar';

export default function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      <AppNavbar />
      <main className="flex-1 w-full p-gutter-md sm:p-gutter-lg lg:p-gutter-xl pt-24 sm:pt-24 lg:pt-24">
        <Outlet />
      </main>
    </div>
  );
}
