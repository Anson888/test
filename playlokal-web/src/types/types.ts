export interface Organization {
    id: number;
    name: string;
    address: string;
    phone: string;
    email: string;
    leagueCount: number;
    teamCount: number;
    memberCount: number;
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
    orgId: number;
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
