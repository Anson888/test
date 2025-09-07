'use client';

import { useParams, useRouter } from 'next/navigation';
import { Team } from '@/types/types';
import { initialTeams } from '@/constants/mockData';
import TeamCard from '@/components/dashboard/tabs/OrganizationsTab/TeamCard';
import TeamFormModal from '@/components/TeamFormModal';
import { useState } from 'react';

export default function TeamsPage() {
    const router = useRouter();
    const { teamId } = useParams();
    const [showTeamModal, setShowTeamModal] = useState(false);
    const teams = initialTeams["l1"];
    console.log(teams);
    const handleBack = () => {
        router.push('/dashboard/teams');
    };

    const handleTeamSelect = (id: string) => {
        router.push(`/dashboard/teams/${id}`);
    };

    return (
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <button
                            onClick={handleBack}
                            className="text-sm text-blue-600 hover:text-blue-500 mb-2 flex items-center"
                        >
                            <span className="mr-1">←</span> Back
                        </button>
                        <h3 className="text-lg font-medium text-gray-900">Teams</h3>
                    </div>
                    <button
                        className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                        onClick={() => setShowTeamModal(true)}
                    >
                        <span className="mr-2">➕</span>
                        Add Team
                    </button>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-8">
                    {teams.map((team: Team) => (
                        <TeamCard
                            key={team.id}
                            {...team}
                            onSelect={handleTeamSelect}
                        />
                    ))}
                </div>
            </div>
            <TeamFormModal show={showTeamModal} onClose={() => setShowTeamModal(false)} />
        </div>
    );
}
