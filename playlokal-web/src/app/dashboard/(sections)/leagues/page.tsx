'use client';
import LeagueCard from '@/components/dashboard/tabs/OrganizationsTab/LeagueCard';
import LeagueFormModal from '@/components/LeagueFormModal';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

// Mock data for demonstration
type LeagueStatus = "active" | "inactive" | "completed";

interface League {
    id: string;
    name: string;
    teamCount: number;
    playerCount: number;
    status: LeagueStatus;
}

const leagues: League[] = [
    {
        id: 'l1',
        name: 'Summer Basketball League',
        teamCount: 4,
        playerCount: 48,
        status: 'active',
    },
    {
        id: 'l2',
        name: 'Winter Basketball League',
        teamCount: 3,
        playerCount: 36,
        status: 'inactive',
    },
    {
        id: 'l3',
        name: 'Spring Soccer League',
        teamCount: 6,
        playerCount: 72,
        status: 'completed',
    },
];

export default function LeaguesPage() {
    const [showLeagueModal, setShowLeagueModal] = useState(false);
    const handleSelect = (id: string) => {
        // Navigate to league details or perform other actions
        router.push(`/dashboard/organizations/${1}/leagues/${id}`);
    };

    const router = useRouter();
    const handleViewSchedule = (leagueId: string) => {
        router.push(`/dashboard/schedule/${1}/${leagueId}`);
    };

    return (
        <div className="bg-white shadow rounded-lg">
            <div className="flex justify-between items-center mb-4 p-1">
                <h3 className="text-lg font-medium text-gray-900 mb-6">Leagues</h3>
                <button
                    className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                    onClick={() => setShowLeagueModal(true)}
                >
                    <span className="mr-2">➕</span>
                    Create League
                </button>

            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {leagues.map((league) => (
                    <LeagueCard
                        key={league.id}
                        {...league}
                        onSelect={handleSelect}
                        onViewSchedule={handleViewSchedule}
                        onScheduleGames={handleViewSchedule}
                    />
                ))}
            </div>
            <LeagueFormModal show={showLeagueModal} onClose={() => setShowLeagueModal(false)} />
        </div>
    );
}
