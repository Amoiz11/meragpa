import AdminDashboard from './components/AdminDashboard';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Dashboard | MeraGPA',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F6F4FE]/30">
      <AdminDashboard />
    </div>
  );
}
