'use client';

import { useParams, useRouter } from 'next/navigation';
import { Organization, League, Team } from '@/constants/types';
import { organizations } from '@/constants/data';
import { initialLeagues, initialTeams } from '@/constants/mockData';
import TeamCard from '@/components/dashboard/tabs/OrganizationsTab/TeamCard';


export default function LeaguePage() {
    const router = useRouter();
    const { orgId, leagueId } = useParams();

    const organization = organizations.find(org => org.id === orgId) as Organization;
    const league = initialLeagues[orgId as string]?.find(l => l.id === leagueId) as League;
    const leagueTeams = initialTeams[leagueId as string] || [];

    const handleBackToOrganization = () => {
        router.push(`/dashboard/organizations/${orgId}`);
    };

    const handleTeamSelect = (teamId: string) => {
        router.push(`/dashboard/organizations/${orgId}/leagues/${leagueId}/teams/${teamId}`);
    };

    return (
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <button
                            onClick={() => router.back()}
                            className="text-sm text-blue-600 hover:text-blue-500 mb-2 flex items-center"
                        >
                            <span className="mr-1">←</span> Back
                        </button>
                        <h3 className="text-lg font-medium text-gray-900">{league?.name}</h3>
                    </div>
                    <button
                        className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                    >
                        <span className="mr-2">➕</span>
                        Add Team
                    </button>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {leagueTeams.map((team: Team) => (
                        <TeamCard
                            key={team.id}
                            {...team}
                            onSelect={handleTeamSelect}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
