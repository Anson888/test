import { League, Team, Game } from '../types/types';

// export const initialLeagues: Record<string, League[]> = {
//     1: [
//         {
//             id: 'l1',
//             name: 'Summer Basketball League',
//             teamCount: 4,
//             playerCount: 48,
//             status: 'active'
//         },
//         {
//             id: 'l2',
//             name: 'Winter Basketball League',
//             teamCount: 6,
//             playerCount: 72,
//             status: 'active'
//         }
//     ],
//     2: [
//         {
//             id: 'l3',
//             name: 'Spring League',
//             teamCount: 4,
//             playerCount: 48,
//             status: 'active'
//         }
//     ]
// };

export const initialTeams: Record<string, Team[]> = {
    'l1': [
        { id: 't1', name: 'Dragons', playerCount: 12, wins: 3, losses: 1, orgId: 1, leagueId: 'l1' },
        { id: 't2', name: 'Phoenix', playerCount: 12, wins: 2, losses: 2, orgId: 1, leagueId: 'l1' },
        { id: 't3', name: 'Knights', playerCount: 12, wins: 2, losses: 2, orgId: 1, leagueId: 'l1' },
        { id: 't4', name: 'Warriors', playerCount: 12, wins: 1, losses: 3, orgId: 1, leagueId: 'l1' }
    ],
    'l2': [
        { id: 't5', name: 'Lions', playerCount: 12, wins: 3, losses: 0, orgId: 1, leagueId: 'l2' },
        { id: 't6', name: 'Eagles', playerCount: 12, wins: 2, losses: 1, orgId: 1, leagueId: 'l2' },
        { id: 't7', name: 'Hawks', playerCount: 12, wins: 1, losses: 2, orgId: 1, leagueId: 'l2' }
    ]
};

export const initialGames: Record<string, Game[]> = {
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
        }
    ]
};
