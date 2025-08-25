'use client';

import { useRouter } from 'next/navigation';
import { Team } from '@/constants/types';
import { initialTeams } from '@/constants/mockData';
import TeamCard from '@/components/dashboard/tabs/OrganizationsTab/TeamCard';

// Mock data for managed teams - in reality, this would come from your API
const userManagedTeams: Team[] = [
    initialTeams['l1'][0], // Dragons
    initialTeams['l2'][0], // Lions
];

export default function TeamsPage() {
    const router = useRouter();

    const handleTeamSelect = (teamId: string) => {
        router.push(`/dashboard/teams/${teamId}`);
    };

    return (
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-lg font-medium text-gray-900">My Teams</h3>
                        <p className="mt-1 text-sm text-gray-500">
                            Teams you manage and their current status
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {userManagedTeams.map((team) => (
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
