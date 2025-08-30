export interface Organization {
    id: string;
    name: string;
    leagueCount: number;
    teamCount: number;
    playerCount: number;
    status: 'active' | 'inactive';
}

export interface League {
    id: string;
    name: string;
    teamCount: number;
    playerCount: number;
    status: 'active' | 'inactive';
}

export interface Team {
    id: string;
    name: string;
    playerCount: number;
    wins: number;
    losses: number;
    orgId: string;
    leagueId: string;
}

export interface Game {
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
