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
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-8">
                    {leagueTeams.map((team: Team) => (
                        <TeamCard
                            key={team.id}
                            {...team}
                            onSelect={handleTeamSelect}
                        />
                    ))}
                </div>

                {/* Seasons Section */}
                <div className="mt-8">
                    <h4 className="text-md font-semibold text-blue-700 mb-4">Seasons</h4>
                    <div className="space-y-4">
                        {/* Mock seasons data for this league */}
                        {[{
                            id: 's1',
                            name: 'Summer 2025',
                            startDate: '2025-06-01',
                            endDate: '2025-08-31',
                        }, {
                            id: 's2',
                            name: 'Winter 2025',
                            startDate: '2025-09-01',
                            endDate: '2025-12-15',
                        }].map(season => (
                            <div key={season.id} className="border rounded-lg p-4 flex justify-between items-center">
                                <div>
                                    <div className="font-medium text-gray-900">{season.name}</div>
                                    <div className="text-sm text-gray-500">{season.startDate} - {season.endDate}</div>
                                </div>
                                <div className="flex space-x-4">
                                    <a href={`/dashboard/seasons`} className="text-blue-600 hover:underline text-sm font-medium">Standings</a>
                                    <a href={`/dashboard/schedule/${orgId}/${leagueId}`} className="text-blue-600 hover:underline text-sm font-medium">Schedule</a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
