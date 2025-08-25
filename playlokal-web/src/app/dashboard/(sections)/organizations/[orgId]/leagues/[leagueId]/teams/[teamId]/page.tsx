'use client';

import { useParams, useRouter } from 'next/navigation';
import { Organization, League, Team } from '@/constants/types';
import { organizations } from '@/constants/data';
import { initialLeagues, initialTeams } from '@/constants/mockData';
import TeamDetails from '@/components/dashboard/tabs/OrganizationsTab/TeamDetails';

export default function TeamPage() {
    const router = useRouter();
    const { orgId, leagueId, teamId } = useParams();

    const organization = organizations.find(org => org.id === orgId) as Organization;
    const league = initialLeagues[orgId as string]?.find(l => l.id === leagueId) as League;
    const team = initialTeams[leagueId as string]?.find(t => t.id === teamId) as Team;

    const handleBackToLeague = () => {
        router.push(`/dashboard/organizations/${orgId}/leagues/${leagueId}`);
    };

    return (
        <TeamDetails
            {...team}
            members={[]}
            onBack={handleBackToLeague}
        />
    );
}
