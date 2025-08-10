'use client';

import { useState } from 'react';
import OrganizationCard from "./OrganizationCard";
import LeagueCard from "./LeagueCard";
import TeamCard from "./TeamCard";
import TeamDetails from "./TeamDetails";

interface Organization {
    id: string;
    name: string;
    leagueCount: number;
    memberCount: number;
}

interface League {
    id: string;
    name: string;
    teamCount: number;
    playerCount: number;
    status: 'active' | 'inactive' | 'completed';
}

interface Team {
    id: string;
    name: string;
    playerCount: number;
    wins: number;
    losses: number;
}

interface TeamMember {
    id: string;
    name: string;
    role: 'player' | 'coach' | 'manager';
    number?: string;
    position?: string;
    status: 'active' | 'injured' | 'inactive';
}

export default function OrganizationsTab() {
    const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null);
    const [selectedLeagueId, setSelectedLeagueId] = useState<string | null>(null);
    const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);

    // Example data - replace with your actual data
    const organizations: Organization[] = [
        { id: '1', name: 'Basketball Association', leagueCount: 3, memberCount: 150 },
        { id: '2', name: 'Football Club', leagueCount: 2, memberCount: 100 },
    ];

    const leagues: Record<string, League[]> = {
        '1': [
            { id: 'l1', name: 'Summer League 2025', teamCount: 8, playerCount: 96, status: 'active' },
            { id: 'l2', name: 'Spring Tournament', teamCount: 6, playerCount: 72, status: 'completed' },
        ],
        '2': [
            { id: 'l3', name: 'Youth League', teamCount: 4, playerCount: 48, status: 'active' },
        ],
    };

    const teams: Record<string, Team[]> = {
        'l1': [
            { id: 't1', name: 'Thunder', playerCount: 12, wins: 5, losses: 2 },
            { id: 't2', name: 'Lightning', playerCount: 12, wins: 4, losses: 3 },
            { id: 't3', name: 'Hurricanes', playerCount: 12, wins: 3, losses: 4 },
        ],
        'l2': [
            { id: 't4', name: 'Titans', playerCount: 12, wins: 8, losses: 1 },
            { id: 't5', name: 'Dragons', playerCount: 12, wins: 6, losses: 3 },
        ],
        'l3': [
            { id: 't6', name: 'Eagles', playerCount: 12, wins: 2, losses: 1 },
            { id: 't7', name: 'Hawks', playerCount: 12, wins: 1, losses: 2 },
        ],
    };

    const teamMembers: Record<string, TeamMember[]> = {
        't1': [
            { id: 'm1', name: 'John Coach', role: 'coach', status: 'active' },
            { id: 'm2', name: 'Sarah Manager', role: 'manager', status: 'active' },
            { id: 'p1', name: 'Michael Jordan', role: 'player', number: '23', position: 'Forward', status: 'active' },
            { id: 'p2', name: 'LeBron James', role: 'player', number: '6', position: 'Forward', status: 'active' },
            { id: 'p3', name: 'Stephen Curry', role: 'player', number: '30', position: 'Guard', status: 'injured' },
        ],
        't2': [
            { id: 'm3', name: 'Mike Coach', role: 'coach', status: 'active' },
            { id: 'p4', name: 'Kevin Durant', role: 'player', number: '35', position: 'Forward', status: 'active' },
            { id: 'p5', name: 'Kyrie Irving', role: 'player', number: '11', position: 'Guard', status: 'inactive' },
        ],
    };

    const handleLeagueSelect = (leagueId: string) => {
        setSelectedLeagueId(leagueId);
    };

    // Reset league selection when changing organization
    const handleOrganizationSelect = (orgId: string) => {
        setSelectedOrgId(orgId);
        setSelectedLeagueId(null);
    };

    const handleBackToOrganizations = () => {
        setSelectedOrgId(null);
        setSelectedLeagueId(null);
    };

    const handleBackToLeagues = () => {
        setSelectedLeagueId(null);
    };

    // Show teams if a league is selected
    const handleBackToTeams = () => {
        setSelectedTeamId(null);
    };

    // Show team details if a team is selected
    if (selectedTeamId) {
        const team = Object.values(teams)
            .flat()
            .find(t => t.id === selectedTeamId);
        const members = teamMembers[selectedTeamId] || [];

        return (
            <TeamDetails
                id={selectedTeamId}
                name={team?.name || ''}
                members={members}
                onBack={handleBackToTeams}
            />
        );
    }

    // Show teams if a league is selected
    if (selectedLeagueId) {
        const league = Object.values(leagues)
            .flat()
            .find(l => l.id === selectedLeagueId);
        const leagueTeams = teams[selectedLeagueId] || [];

        return (
            <div className="bg-white shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <button
                                onClick={handleBackToLeagues}
                                className="text-sm text-blue-600 hover:text-blue-500 mb-2 flex items-center"
                            >
                                <span className="mr-1">←</span> Back to Leagues
                            </button>
                            <h3 className="text-lg font-medium text-gray-900">{league?.name}</h3>
                        </div>
                        <button className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                            <span className="mr-2">➕</span>
                            Add Team
                        </button>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {leagueTeams.map(team => (
                            <TeamCard
                                key={team.id}
                                {...team}
                                onSelect={setSelectedTeamId}
                            />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    // Show leagues if an organization is selected
    if (selectedOrgId) {
        const organization = organizations.find(org => org.id === selectedOrgId);
        const orgLeagues = leagues[selectedOrgId] || [];

        return (
            <div className="bg-white shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <button
                                onClick={handleBackToOrganizations}
                                className="text-sm text-blue-600 hover:text-blue-500 mb-2 flex items-center"
                            >
                                <span className="mr-1">←</span> Back to Organizations
                            </button>
                            <h3 className="text-lg font-medium text-gray-900">{organization?.name}</h3>
                        </div>
                        <button className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                            <span className="mr-2">➕</span>
                            Create League
                        </button>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {orgLeagues.map(league => (
                            <LeagueCard
                                key={league.id}
                                {...league}
                                onSelect={handleLeagueSelect}
                            />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-medium text-gray-900">Organizations</h3>
                    <button className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                        <span className="mr-2">➕</span>
                        New Organization
                    </button>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {organizations.map(org => (
                        <OrganizationCard
                            key={org.id}
                            {...org}
                            onSelect={handleOrganizationSelect}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
