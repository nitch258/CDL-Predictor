export interface Team {
  id: string;
  name: string;
  abbreviation: string;
  wins: number;
  losses: number;
}

export interface Match {
  id: string;
  team1Id: string;
  team2Id: string;
  status: 'upcoming' | 'completed';
  team1Score?: number;
  team2Score?: number;
  date: string;
}

export const TEAMS: Team[] = [
  { id: 'faze', name: 'Atlanta FaZe', abbreviation: 'ATL', wins: 24, losses: 6 },
  { id: 'optic', name: 'OpTic Texas', abbreviation: 'TX', wins: 22, losses: 8 },
  { id: 'ultra', name: 'Toronto Ultra', abbreviation: 'TOR', wins: 20, losses: 10 },
  { id: 'subliners', name: 'New York Subliners', abbreviation: 'NYS', wins: 19, losses: 11 },
  { id: 'surge', name: 'Seattle Surge', abbreviation: 'SEA', wins: 15, losses: 15 },
  { id: 'thieves', name: 'Los Angeles Thieves', abbreviation: 'LAT', wins: 14, losses: 16 },
  { id: 'breach', name: 'Boston Breach', abbreviation: 'BOS', wins: 12, losses: 18 },
  { id: 'rokkr', name: 'Minnesota RØKKR', abbreviation: 'MIN', wins: 10, losses: 20 }
];

export const MATCHES: Match[] = [
  // Completed matches (Recent Results)
  { id: 'm1', team1Id: 'optic', team2Id: 'faze', status: 'completed', team1Score: 3, team2Score: 2, date: '2026-03-25T19:00:00Z' },
  { id: 'm2', team1Id: 'ultra', team2Id: 'subliners', status: 'completed', team1Score: 1, team2Score: 3, date: '2026-03-26T20:30:00Z' },
  { id: 'm3', team1Id: 'thieves', team2Id: 'surge', status: 'completed', team1Score: 3, team2Score: 0, date: '2026-03-27T19:00:00Z' },
  
  // Upcoming matches (To be predicted)
  { id: 'm4', team1Id: 'faze', team2Id: 'ultra', status: 'upcoming', date: '2026-03-30T19:00:00Z' },
  { id: 'm5', team1Id: 'optic', team2Id: 'rokkr', status: 'upcoming', date: '2026-03-30T20:30:00Z' },
  { id: 'm6', team1Id: 'subliners', team2Id: 'breach', status: 'upcoming', date: '2026-03-31T19:00:00Z' },
  { id: 'm7', team1Id: 'surge', team2Id: 'faze', status: 'upcoming', date: '2026-03-31T20:30:00Z' }
];
