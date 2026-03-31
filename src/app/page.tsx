import { MATCHES, TEAMS } from '@/lib/mockData';
import { v1Predictor } from '@/lib/predictor';
import { format } from 'date-fns';
import { Trophy, Crosshair, Calendar, Target, Activity } from 'lucide-react';

function getTeam(id: string) {
  return TEAMS.find(t => t.id === id);
}

export default function Home() {
  const upcomingMatches = MATCHES.filter(m => m.status === 'upcoming').sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()).map(m => ({
    ...m,
    prediction: v1Predictor(m)
  }));

  const recentMatches = MATCHES.filter(m => m.status === 'completed').sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <main className="min-h-screen pb-20">
      {/* Header */}
      <header className="border-b border-[#27272a] bg-[#09090b]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-[#e11d48] p-2 rounded-lg">
              <Crosshair className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">CDL <span className="text-[#e11d48]">Predictor</span></h1>
          </div>
          <p className="text-sm font-medium text-[#a1a1aa] bg-[#27272a] px-3 py-1 rounded-full flex items-center gap-2">
            <Activity className="w-4 h-4 text-green-400" /> Live Data Sync
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-12 space-y-16">
        
        {/* Core Predictions Section */}
        <section>
          <div className="flex items-center space-x-3 mb-6">
            <Target className="w-6 h-6 text-[#e11d48]" />
            <h2 className="text-2xl font-semibold text-white">Algorithm Predictions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingMatches.map((match) => {
              const team1 = getTeam(match.team1Id)!;
              const team2 = getTeam(match.team2Id)!;
              const winner = getTeam(match.prediction.predictedWinnerId)!;
              const isT1Winner = winner.id === team1.id;
              const isT2Winner = winner.id === team2.id;
              
              return (
                <div key={match.id} className="bg-[#18181b] border border-[#27272a] rounded-2xl overflow-hidden hover:border-[#e11d48]/50 transition-all duration-300 group shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                  <div className="p-4 bg-[#27272a]/30 flex justify-between items-center text-sm text-[#a1a1aa]">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {format(new Date(match.date), "MMM d, yyyy - h:mm a")}
                    </span>
                    <span className="text-xs font-semibold bg-[#27272a] px-2 py-1 rounded text-white">Upcoming</span>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-8 relative">
                      <div className={`text-center flex-1 transition-transform group-hover:scale-105 ${isT1Winner ? 'text-white' : 'text-[#a1a1aa]'}`}>
                        <div className="font-bold text-xl">{team1.abbreviation}</div>
                        <div className="text-xs mt-1">{team1.wins}W - {team1.losses}L</div>
                      </div>
                      <div className="mx-4 text-sm font-bold text-[#e11d48] italic">VS</div>
                      <div className={`text-center flex-1 transition-transform group-hover:scale-105 ${isT2Winner ? 'text-white' : 'text-[#a1a1aa]'}`}>
                        <div className="font-bold text-xl">{team2.abbreviation}</div>
                        <div className="text-xs mt-1">{team2.wins}W - {team2.losses}L</div>
                      </div>
                    </div>

                    <div className="bg-[#09090b] rounded-xl p-4 border border-[#27272a] flex items-center justify-between">
                      <div className="text-sm text-[#a1a1aa]">Predicted Favorite</div>
                      <div className="flex items-center space-x-3">
                        <Trophy className="w-5 h-5 text-yellow-500" />
                        <span className="font-bold text-white text-lg">{winner.name}</span>
                        <span className="bg-[#e11d48]/20 text-[#e11d48] font-bold px-2 py-1 rounded text-sm">
                          {match.prediction.confidencePercentage}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Recent Results Section */}
        <section>
          <div className="flex items-center space-x-3 mb-6">
            <Activity className="w-6 h-6 text-white" />
            <h2 className="text-2xl font-semibold text-white">Recent Results</h2>
          </div>
          <div className="bg-[#18181b] border border-[#27272a] rounded-2xl overflow-hidden divide-y divide-[#27272a]">
            {recentMatches.map((match) => {
              const team1 = getTeam(match.team1Id)!;
              const team2 = getTeam(match.team2Id)!;
              const t1Won = match.team1Score! > match.team2Score!;
              const t2Won = match.team2Score! > match.team1Score!;

              return (
                <div key={match.id} className="p-4 sm:px-6 flex items-center justify-between hover:bg-[#27272a]/20 transition-colors">
                  <div className="flex items-center gap-6 flex-1">
                    <div className="text-sm text-[#a1a1aa] w-24">
                      {format(new Date(match.date), "MMM d")}
                    </div>
                    <div className="flex items-center flex-1 justify-center gap-4">
                      <span className={`font-semibold text-lg text-right flex-1 ${t1Won ? 'text-white' : 'text-[#a1a1aa]'}`}>{team1.abbreviation}</span>
                      <div className="bg-[#09090b] px-4 py-1 rounded border border-[#27272a] font-bold flex gap-4">
                        <span className={t1Won ? 'text-[#e11d48]' : 'text-[#a1a1aa]'}>{match.team1Score}</span>
                        <span className="text-[#27272a]">-</span>
                        <span className={t2Won ? 'text-[#e11d48]' : 'text-[#a1a1aa]'}>{match.team2Score}</span>
                      </div>
                      <span className={`font-semibold text-lg text-left flex-1 ${t2Won ? 'text-white' : 'text-[#a1a1aa]'}`}>{team2.abbreviation}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
