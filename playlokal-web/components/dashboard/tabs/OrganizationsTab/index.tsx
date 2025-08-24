'use client';

import { useState } from 'react';
import OrganizationCard from "./OrganizationCard";
import LeagueCard from "./LeagueCard";
import TeamCard from "./TeamCard";
import TeamDetails from "./TeamDetails";
import AddTeamForm from "./AddTeamForm";
import AddLeagueForm from "./AddLeagueForm";
import ScheduleGamesForm from "./ScheduleGamesForm";
import GameSchedule from "./GameSchedule";
import EditGameForm from "./EditGameForm";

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

interface Game {
    id: string;
    round: number;
    homeTeam: string;
    awayTeam: string;
    date: string;
    time: string;
    location: string;
    homeScore?: number;
    awayScore?: number;
}

const initialLeagues: Record<string, League[]> = {
    '1': [
        { id: 'l1', name: 'Summer League 2025', teamCount: 8, playerCount: 96, status: 'active' },
        { id: 'l2', name: 'Spring Tournament', teamCount: 6, playerCount: 72, status: 'completed' },
    ],
    '2': [
        { id: 'l3', name: 'Youth League', teamCount: 4, playerCount: 48, status: 'active' },
    ],
};

const initialTeams: Record<string, Team[]> = {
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

export default function OrganizationsTab() {
    const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null);
    const [selectedLeagueId, setSelectedLeagueId] = useState<string | null>(null);
    const [isAddingTeam, setIsAddingTeam] = useState(false);
    const [isAddingLeague, setIsAddingLeague] = useState(false);
    const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);
    const [teamsData, setTeamsData] = useState<Record<string, Team[]>>(initialTeams);
    const [leaguesData, setLeaguesData] = useState<Record<string, League[]>>(initialLeagues);
    const [games, setGames] = useState<Record<string, Game[]>>({
        'l1': [
            {
                id: 'g1',
                round: 1,
                homeTeam: 't1',
                awayTeam: 't2',
                date: '2025-08-25',
                time: '19:00',
                location: 'Main Court',
                homeScore: 89,
                awayScore: 82
            },
            {
                id: 'g2',
                round: 1,
                homeTeam: 't3',
                awayTeam: 't4',
                date: '2025-08-25',
                time: '20:30',
                location: 'Main Court'
            },
            {
                id: 'g3',
                round: 2,
                homeTeam: 't2',
                awayTeam: 't3',
                date: '2025-09-01',
                time: '19:00',
                location: 'Main Court',
                homeScore: 95,
                awayScore: 88
            },
            {
                id: 'g4',
                round: 2,
                homeTeam: 't4',
                awayTeam: 't1',
                date: '2025-09-01',
                time: '20:30',
                location: 'Secondary Court'
            },
            {
                id: 'g5',
                round: 3,
                homeTeam: 't1',
                awayTeam: 't3',
                date: '2025-09-08',
                time: '19:00',
                location: 'Main Court'
            },
            {
                id: 'g6',
                round: 3,
                homeTeam: 't2',
                awayTeam: 't4',
                date: '2025-09-08',
                time: '20:30',
                location: 'Main Court'
            }
        ]
    });
    const [isSchedulingGames, setIsSchedulingGames] = useState(false);
    const [isEditingGame, setIsEditingGame] = useState<string | null>(null);
    const [viewingSchedule, setViewingSchedule] = useState<string | null>(null);
    const [schedulingLeagueId, setSchedulingLeagueId] = useState<string | null>(null);

    // Example data - replace with your actual data
    const organizations: Organization[] = [
        { id: '1', name: 'Basketball Association', leagueCount: 3, memberCount: 150 },
        { id: '2', name: 'Football Club', leagueCount: 2, memberCount: 100 },
    ];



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
        const team = Object.values(teamsData)
            .flat()
            .find((t): t is Team => t.id === selectedTeamId);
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

    const handleAddTeam = (teamData: { name: string; shortName: string; description?: string }) => {
        if (!selectedLeagueId) return;

        // Generate a unique ID for the new team
        const newTeamId = `t${Date.now()}`;

        // Create new team object
        const newTeam: Team = {
            id: newTeamId,
            name: teamData.name,
            playerCount: 0,
            wins: 0,
            losses: 0
        };

        // Update teams state by adding new team to the selected league
        setTeamsData(prevTeams => ({
            ...prevTeams,
            [selectedLeagueId]: [...(prevTeams[selectedLeagueId] || []), newTeam]
        }));

        setIsAddingTeam(false);
    };

    const handleAddLeague = (leagueData: { name: string; status: 'active' | 'inactive' | 'completed' }) => {
        if (!selectedOrgId) return;

        // Generate a unique ID for the new league
        const newLeagueId = `l${Date.now()}`;

        // Create new league object
        const newLeague: League = {
            id: newLeagueId,
            name: leagueData.name,
            teamCount: 0,
            playerCount: 0,
            status: leagueData.status
        };

        // Update leagues state by adding new league to the selected organization
        setLeaguesData(prevLeagues => ({
            ...prevLeagues,
            [selectedOrgId]: [...(prevLeagues[selectedOrgId] || []), newLeague]
        }));

        setIsAddingLeague(false);
    };

    const handleScheduleGames = (scheduleData: {
        startDate: string;
        gamesPerMatchup: number;
        frequency: 'weekly' | 'biweekly' | 'monthly';
        location: string;
        gameLength: number;
        defaultStartTime: string;
        daysOfWeek: string[];
        breakBetweenGames: number;
    }) => {
        if (!schedulingLeagueId) return;
        const teams = teamsData[schedulingLeagueId] || [];
        if (teams.length < 2) return;

        // Generate round-robin schedule
        const rounds: Game[] = [];
        const teamCount = teams.length;
        const roundCount = teamCount - 1;
        const matchesPerRound = Math.floor(teamCount / 2);

        // Create a copy of teams array for rotation
        let teamRotation = teams.map((t: Team) => t.id);
        if (teamCount % 2 !== 0) {
            teamRotation.push('bye'); // Add bye for odd number of teams
        }

        const startDate = new Date(scheduleData.startDate);
        let currentDate = new Date(startDate);

        // Generate rounds
        for (let round = 0; round < roundCount * scheduleData.gamesPerMatchup; round++) {
            const roundNumber = Math.floor(round / scheduleData.gamesPerMatchup) + 1;

            // Schedule games for this round
            for (let match = 0; match < matchesPerRound; match++) {
                const homeTeam = teamRotation[match];
                const awayTeam = teamRotation[teamCount - 1 - match];

                if (homeTeam !== 'bye' && awayTeam !== 'bye') {
                    // Find next available game day
                    while (!scheduleData.daysOfWeek.includes(currentDate.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase())) {
                        currentDate.setDate(currentDate.getDate() + 1);
                    }

                    rounds.push({
                        id: `g${Date.now()}-${round}-${match}`,
                        round: roundNumber,
                        homeTeam: homeTeam,
                        awayTeam: awayTeam,
                        date: currentDate.toISOString().split('T')[0],
                        time: scheduleData.defaultStartTime,
                        location: scheduleData.location,
                    });

                    // Add break between games
                    const nextGameTime = new Date(currentDate);
                    nextGameTime.setMinutes(nextGameTime.getMinutes() + scheduleData.gameLength + scheduleData.breakBetweenGames);

                    // If next game would be too late, move to next day
                    if (nextGameTime.getHours() >= 22) {
                        currentDate.setDate(currentDate.getDate() + 1);
                    }
                }
            }

            // Rotate teams (first position stays fixed)
            const firstTeam = teamRotation[1];
            const lastTeam = teamRotation[teamRotation.length - 1];
            for (let i = 1; i < teamRotation.length - 1; i++) {
                teamRotation[i] = teamRotation[i + 1];
            }
            teamRotation[teamRotation.length - 1] = firstTeam;

            // Move to next week/biweek/month based on frequency
            if ((round + 1) % scheduleData.gamesPerMatchup === 0) {
                switch (scheduleData.frequency) {
                    case 'weekly':
                        currentDate.setDate(currentDate.getDate() + 7);
                        break;
                    case 'biweekly':
                        currentDate.setDate(currentDate.getDate() + 14);
                        break;
                    case 'monthly':
                        currentDate.setMonth(currentDate.getMonth() + 1);
                        break;
                }
            }
        }

        // Update games state
        setGames(prevGames => ({
            ...prevGames,
            [schedulingLeagueId]: rounds
        }));
        setIsSchedulingGames(false);
    };

    const handleEditGame = (gameId: string, updates: Partial<Game>) => {
        if (!selectedLeagueId) return;

        setGames(prevGames => ({
            ...prevGames,
            [selectedLeagueId]: prevGames[selectedLeagueId].map(game =>
                game.id === gameId ? { ...game, ...updates } : game
            )
        }));
        setIsEditingGame(null);
    };

    // Show teams if a league is selected
    if (selectedLeagueId) {
        const league = Object.values(leaguesData)
            .flat()
            .find((l): l is League => l.id === selectedLeagueId);
        const leagueTeams = teamsData[selectedLeagueId] || [];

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
                        <button
                            onClick={() => setIsAddingTeam(true)}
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
                                onSelect={setSelectedTeamId}
                            />
                        ))}
                    </div>
                </div>
                {isAddingTeam && (
                    <AddTeamForm
                        leagueId={selectedLeagueId}
                        onClose={() => setIsAddingTeam(false)}
                        onSubmit={handleAddTeam}
                    />
                )}
            </div>
        );
    }

    // Show leagues if an organization is selected
    if (selectedOrgId) {
        const organization = organizations.find(org => org.id === selectedOrgId);
        const orgLeagues = leaguesData[selectedOrgId] || [];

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
                        <button
                            onClick={() => setIsAddingLeague(true)}
                            className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                        >
                            <span className="mr-2">➕</span>
                            Create League
                        </button>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {orgLeagues.map((league: League) => (
                            <LeagueCard
                                key={league.id}
                                {...league}
                                onSelect={handleLeagueSelect}
                                onScheduleGames={() => {
                                    setSchedulingLeagueId(league.id);
                                    setIsSchedulingGames(true);
                                }}
                                onViewSchedule={() => setViewingSchedule(league.id)}
                            />
                        ))}
                    </div>
                </div>
                {isAddingLeague && (
                    <AddLeagueForm
                        organizationId={selectedOrgId}
                        onClose={() => setIsAddingLeague(false)}
                        onSubmit={handleAddLeague}
                    />
                )}
                {isSchedulingGames && schedulingLeagueId && (
                    <ScheduleGamesForm
                        leagueId={schedulingLeagueId}
                        onClose={() => {
                            setIsSchedulingGames(false);
                            setSchedulingLeagueId(null);
                        }}
                        onSubmit={(scheduleData) => {
                            handleScheduleGames(scheduleData);
                            setIsSchedulingGames(false);
                            setSchedulingLeagueId(null);
                        }}
                    />
                )}
                {viewingSchedule && (
                    <div className="mt-8">
                        <div className="flex justify-between items-center mb-4">
                            <div>
                                <h3 className="text-lg font-medium text-gray-900">Game Schedule</h3>
                                <p className="text-sm text-gray-500 mt-1">
                                    {leaguesData[selectedOrgId]?.find(l => l.id === viewingSchedule)?.name}
                                </p>
                            </div>
                            <button
                                onClick={() => setViewingSchedule(null)}
                                className="text-sm text-gray-600 hover:text-gray-500"
                            >
                                Close Schedule
                            </button>
                        </div>
                        <GameSchedule
                            leagueId={viewingSchedule}
                            games={games[viewingSchedule] || []}
                            onEditGame={(gameId) => {
                                const game = games[viewingSchedule]?.find(g => g.id === gameId);
                                if (game) {
                                    setIsEditingGame(gameId);
                                }
                            }}
                        />
                        {isEditingGame && viewingSchedule && (
                            <EditGameForm
                                game={games[viewingSchedule].find(g => g.id === isEditingGame)!}
                                onClose={() => setIsEditingGame(null)}
                                onSubmit={handleEditGame}
                            />
                        )}
                    </div>
                )}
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
