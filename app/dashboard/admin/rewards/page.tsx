
import type { Metadata } from 'next';
import RewardsDashboardClient from './RewardsDashboardClient';

export const metadata: Metadata = {
  title: 'RizNet Rewards | Admin Dashboard',
  description: 'Kelola hadiah, kode redeem, dan tiket undian RizNet.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RewardsAdminPage() {
  return <RewardsDashboardClient />;
}
