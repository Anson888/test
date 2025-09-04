'use client';

import { useParams, useRouter } from 'next/navigation';
import { Team } from '@/types/types';
import { initialTeams } from '@/constants/mockData';
import TeamDetails from '@/components/dashboard/tabs/OrganizationsTab/TeamDetails';

export default function TeamPage() {
    const router = useRouter();
    const { leagueId, teamId } = useParams();

    const team = initialTeams[leagueId as string]?.find(t => t.id === teamId) as Team;

    const handleBackToLeague = () => {
        router.back();
    };

    return (
        <TeamDetails
            {...team}
            members={[]}
            onBack={handleBackToLeague}
        />
    );
}
