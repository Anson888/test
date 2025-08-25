'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { notFound } from 'next/navigation';
import { Team } from '@/constants/types';
import { initialTeams } from '@/constants/mockData';
import TeamDetails from '@/components/dashboard/tabs/OrganizationsTab/TeamDetails';

// In a real app, this would be a database query
const getTeam = (teamId: string): Team | undefined => {
    return Object.values(initialTeams)
        .flat()
        .find(team => team.id === teamId);
};

// Mock data for team members
const mockMembers = [
    { id: '1', name: 'John Coach', role: 'coach' as const, status: 'active' as const },
    { id: '2', name: 'Mary Manager', role: 'manager' as const, status: 'active' as const },
    { id: '3', name: 'Player One', role: 'player' as const, number: '1', position: 'Forward', status: 'active' as const },
    { id: '4', name: 'Player Two', role: 'player' as const, number: '2', position: 'Guard', status: 'injured' as const },
    { id: '5', name: 'Player Three', role: 'player' as const, number: '3', position: 'Center', status: 'active' as const },
];

export default function TeamPage({ params }: { params: Promise<{ teamId: string }> }) {
    const router = useRouter();
    const resolvedParams = use(params);
    const team = getTeam(resolvedParams.teamId);

    if (!team) {
        notFound();
    }

    const handleBack = () => {
        router.back();
    };

    return (
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
                <div className="space-y-6">
                    <TeamDetails
                        id={team.id}
                        name={team.name}
                        members={mockMembers}
                        onBack={handleBack}
                    />

                    {/* Schedule Card */}
                    <div className="bg-white border border-gray-200 rounded-lg shadow">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-medium text-gray-900">Team Schedule</h3>
                                <button
                                    onClick={() => router.push(`/dashboard/schedule/${team.orgId}/${team.leagueId}`)}
                                    className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                                >
                                    View Full Schedule
                                </button>
                            </div>
                            <div className="divide-y divide-gray-200">
                                {/* We can show next 3 upcoming games here */}
                                <p className="py-4 text-sm text-gray-500">No upcoming games scheduled</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
