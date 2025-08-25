'use client';

import { useParams, useRouter } from 'next/navigation';
import { organizations } from '@/constants/data';
import { Organization, League } from '@/constants/types';
import LeagueCard from '@/components/dashboard/tabs/OrganizationsTab/LeagueCard';
import { initialLeagues } from '@/constants/mockData';

export default function OrganizationPage() {
    const router = useRouter();
    const { orgId } = useParams();

    const organization = organizations.find(org => org.id === orgId) as Organization;
    const orgLeagues = initialLeagues[orgId as string] || [];

    const handleBackToOrganizations = () => {
        router.push('/dashboard/organizations');
    };

    const handleLeagueSelect = (leagueId: string) => {
        router.push(`/dashboard/organizations/${orgId}/leagues/${leagueId}`);
    };

    const handleScheduleGames = (leagueId: string) => {
        router.push(`/dashboard/schedule/${orgId}/${leagueId}`);
    };

    const handleViewSchedule = (leagueId: string) => {
        router.push(`/dashboard/schedule/${orgId}/${leagueId}`);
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
                        <h3 className="text-lg font-medium text-gray-900">{organization?.name}</h3>
                    </div>
                    <button
                        className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                    >
                        <span className="mr-2">➕</span>
                        Create League
                    </button>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {orgLeagues.map((league) => (
                        <LeagueCard
                            key={league.id}
                            {...league}
                            onSelect={handleLeagueSelect}
                            onScheduleGames={() => handleScheduleGames(league.id)}
                            onViewSchedule={() => handleViewSchedule(league.id)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
