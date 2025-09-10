export interface Organization {
    Id: number;
    Name: string;
    Address: string;
    Phone: string;
    Email: string;
    Status: 'active' | 'inactive';
}

export interface League {
    Id: string;
    Name: string;
    OrganizationId: number;
    // Status: 'active' | 'inactive';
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
