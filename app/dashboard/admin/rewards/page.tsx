import { getRewardItems } from '@/lib/actions/reward-actions';
import RewardsDashboardClient from './RewardsDashboardClient';

export const dynamic = 'force-dynamic';

export default async function RewardsAdminPage() {
  const result = await getRewardItems();

  return (
    <RewardsDashboardClient
      initialRewards={result.success ? result.data ?? [] : []}
      initialError={
        result.success
          ? ''
          : result.message ?? 'Gagal memuat hadiah.'
      }
    />
  );
}
