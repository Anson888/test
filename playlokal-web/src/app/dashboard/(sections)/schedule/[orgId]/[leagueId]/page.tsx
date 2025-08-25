'use client';

import { useParams, useRouter } from 'next/navigation';
import { initialGames, initialLeagues } from '@/constants/mockData';
import { Organization, League } from '@/constants/types';
import { organizations } from '@/constants/data';
import ScheduleGamesForm from '@/components/dashboard/tabs/OrganizationsTab/ScheduleGamesForm';
import GameSchedule from '@/components/dashboard/tabs/OrganizationsTab/GameSchedule';
import { useState } from 'react';

export default function SchedulePage() {
    const router = useRouter();
    const { orgId, leagueId } = useParams();
    const [isSchedulingGames, setIsSchedulingGames] = useState(false);
    const [isEditingGame, setIsEditingGame] = useState<string | null>(null);

    const organization = organizations.find(org => org.id === orgId) as Organization;
    const league = initialLeagues[orgId as string]?.find(l => l.id === leagueId) as League;
    const games = initialGames[leagueId as string] || [];

    const handleBackToLeague = () => {
        router.back();
    };

    const handleEditGame = (gameId: string) => {
        setIsEditingGame(gameId);
    };

    const handleScheduleGames = (scheduleData: any) => {
        // Your schedule generation logic here
        console.log('Schedule data:', scheduleData);
        setIsSchedulingGames(false);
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
                        <h3 className="text-lg font-medium text-gray-900">
                            {league?.name} Schedule
                        </h3>
                    </div>
                    <button
                        onClick={() => setIsSchedulingGames(true)}
                        className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                    >
                        <span className="mr-2">➕</span>
                        Schedule Games
                    </button>
                </div>

                <GameSchedule
                    leagueId={leagueId as string}
                    games={games}
                    onEditGame={handleEditGame}
                />

                {isSchedulingGames && (
                    <ScheduleGamesForm
                        leagueId={leagueId as string}
                        onClose={() => setIsSchedulingGames(false)}
                        onSubmit={handleScheduleGames}
                    />
                )}
            </div>
        </div>
    );
}
