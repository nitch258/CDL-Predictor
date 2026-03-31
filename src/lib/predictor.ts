import { Team, Match, TEAMS, MATCHES } from './mockData';

export interface PredictionResult {
  matchId: string;
  predictedWinnerId: string;
  confidencePercentage: number;
}

export function v1Predictor(match: Match): PredictionResult {
  const team1 = TEAMS.find(t => t.id === match.team1Id);
  const team2 = TEAMS.find(t => t.id === match.team2Id);

  if (!team1 || !team2) {
    throw new Error('Teams not found for match ' + match.id);
  }

  const team1WinRate = team1.wins / (team1.wins + team1.losses);
  const team2WinRate = team2.wins / (team2.wins + team2.losses);

  // Baseline V1 Prediction: Higher win rate is the favorite
  const isTeam1Favorite = team1WinRate > team2WinRate;
  const predictedWinnerId = isTeam1Favorite ? team1.id : team2.id;
  
  // Calculate a generic confidence score.
  // E.g., if Team 1 WR is 0.7 and Team 2 is 0.5, total is 1.2
  // 0.7 / 1.2 = 58.33% confidence. 
  // Just a simple approximation for MVP Phase 1.
  const totalRate = team1WinRate + team2WinRate;
  const confidencePercentage = isTeam1Favorite 
    ? (team1WinRate / totalRate) * 100 
    : (team2WinRate / totalRate) * 100;

  return {
    matchId: match.id,
    predictedWinnerId,
    confidencePercentage: Number(confidencePercentage.toFixed(1))
  };
}
