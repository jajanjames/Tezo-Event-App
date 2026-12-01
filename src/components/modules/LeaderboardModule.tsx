import React from 'react';
import { motion } from 'motion/react';
import { Trophy } from 'lucide-react';
import { useOuting } from '../../context/OutingContext';

export const LeaderboardModule: React.FC = () => {
  const {
    rankedTeams,
    members,
    scoreRecords,
    navigateToTeamRoster,
    vybeMode,
  } = useOuting();

  const maxPoints = rankedTeams[0]?.totalPoints || 1;
  const totalAwarded = scoreRecords.reduce((sum, rec) => sum + rec.points, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div
            className={`text-xs font-semibold uppercase tracking-wider mb-1.5 ${
              vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
            }`}
          >
            Live Standings · All {rankedTeams.length} Teams
          </div>
          <h1
            className={`font-display font-extrabold tracking-tight ${
              vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
            }`}
            style={{ fontSize: 'clamp(1.85rem, 1.35rem + 2vw, 2.75rem)' }}
          >
            Championship Standings
          </h1>
        </div>

        <div
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-mono self-start sm:self-auto ${
            vybeMode
              ? 'bg-white/[0.06] border-white/12 text-[#EAD9F5]'
              : 'bg-white border-[#E5E0D8] text-[#52525B]'
          }`}
        >
          <Trophy
            className={`w-3.5 h-3.5 ${
              vybeMode ? 'text-[#FFD400]' : 'text-[#B45309]'
            }`}
            aria-hidden="true"
          />
          <span>{totalAwarded} total pts awarded</span>
        </div>
      </div>

      {/* All-6 Precision Standings Card */}
      <div className="studio-card rounded-3xl overflow-hidden">
        <div
          className={`px-5 sm:px-7 py-4 border-b flex flex-wrap items-center justify-between gap-2 ${
            vybeMode ? 'border-white/10' : 'border-[#E5E0D8]'
          }`}
        >
          <h2
            className={`text-base font-display font-bold ${
              vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
            }`}
          >
            Points Race · All {rankedTeams.length} Squads
          </h2>
          <span
            className={`text-xs ${
              vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
            }`}
          >
            Tap any squad to view roster
          </span>
        </div>

        <div
          className={`divide-y ${
            vybeMode ? 'divide-white/10' : 'divide-[#E5E0D8]'
          }`}
        >
          {rankedTeams.map((team, idx) => {
            const captain = members.find(
              (m) => m.teamId === team.id && m.isCaptain
            );
            const pct = Math.max(
              14,
              Math.round((team.totalPoints / maxPoints) * 100)
            );
            const deltaFromLeader = maxPoints - team.totalPoints;

            return (
              <button
                key={team.id}
                type="button"
                onClick={() => navigateToTeamRoster(team.id)}
                className={`w-full px-5 sm:px-7 py-4.5 text-left transition-colors flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 cursor-pointer group ${
                  vybeMode
                    ? 'hover:bg-white/[0.04]'
                    : 'hover:bg-[#F7F5F2]/80'
                }`}
              >
                {/* Rank + Team Identity */}
                <div className="flex items-center gap-3.5 sm:w-64 shrink-0 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-full text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                      idx === 0
                        ? vybeMode
                          ? 'bg-[#FFD400] text-[#1D003B]'
                          : 'bg-[#18181B] text-white'
                        : idx < 3
                        ? vybeMode
                          ? 'bg-white/12 text-[#FFF8EC]'
                          : 'bg-[#EFECE6] text-[#18181B]'
                        : vybeMode
                        ? 'bg-white/[0.05] text-[#C4A3DB]'
                        : 'bg-[#F7F5F2] text-[#71717A]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <span className="text-xl leading-none shrink-0">
                    {team.emoji}
                  </span>

                  <div className="min-w-0">
                    <div
                      className={`text-sm sm:text-[15px] font-display font-bold truncate transition-colors ${
                        vybeMode
                          ? 'text-[#FFF8EC] group-hover:text-[#FFD400]'
                          : 'text-[#18181B] group-hover:text-[#5B21B6]'
                      }`}
                    >
                      {team.name}
                    </div>
                    {captain && (
                      <div
                        className={`text-xs truncate ${
                          vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                        }`}
                      >
                        Capt. {captain.name}
                      </div>
                    )}
                  </div>
                </div>

                {/* Slim Precision Progress Track */}
                <div className="flex-1 flex items-center gap-4 min-w-0">
                  <div
                    className={`flex-1 h-2.5 rounded-full overflow-hidden ${
                      vybeMode ? 'bg-white/10' : 'bg-[#EFECE6]'
                    }`}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{
                        type: 'spring',
                        stiffness: 150,
                        damping: 24,
                        delay: idx * 0.05,
                      }}
                      className="h-full rounded-full"
                      style={{
                        background: vybeMode
                          ? `linear-gradient(90deg, ${team.gradientFrom} 0%, ${team.gradientTo} 100%)`
                          : team.accentHex,
                      }}
                    />
                  </div>

                  <div className="flex items-baseline gap-2.5 shrink-0 text-right">
                    <span
                      className={`text-[11px] font-mono hidden md:inline w-14 ${
                        idx === 0
                          ? vybeMode
                            ? 'text-[#FFD400]'
                            : 'text-[#5B21B6]'
                          : vybeMode
                          ? 'text-[#C4A3DB]'
                          : 'text-[#71717A]'
                      }`}
                    >
                      {idx === 0 ? 'Leader' : `-${deltaFromLeader} pts`}
                    </span>
                    <span
                      className={`text-sm sm:text-base font-mono font-extrabold tabular-nums w-18 ${
                        vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
                      }`}
                    >
                      {team.totalPoints}{' '}
                      <span className="text-[11px] font-semibold opacity-65">
                        PTS
                      </span>
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
