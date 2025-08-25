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
                <TeamDetails
                    id={team.id}
                    name={team.name}
                    members={mockMembers}
                    onBack={handleBack}
                />

                {/* TODO: Add team management features like:
                    - Roster management
                    - Game schedule
                    - Team stats
                    - Practice schedule
                    - Team announcements
                */}
            </div>
        </div>
    );
}
