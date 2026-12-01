import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useOuting } from '../../context/OutingContext';

export const LeaderboardModule: React.FC = () => {
  const {
    rankedTeams,
    scoreRecords,
    navigateToTeamRoster,
    vybeMode,
  } = useOuting();
  const [selectedEvent, setSelectedEvent] = useState<string>('All events');

  const maxPoints = rankedTeams[0]?.totalPoints || 1;

  // Unique event options for the "Event breakdown" dropdown filter
  const eventOptions = useMemo(() => {
    const unique = Array.from(
      new Set(scoreRecords.map((rec) => rec.activityName))
    );
    return ['All events', ...unique];
  }, [scoreRecords]);

  // Filtered rows for the "Event breakdown" table
  const filteredBreakdown = useMemo(() => {
    if (selectedEvent === 'All events') return scoreRecords;
    return scoreRecords.filter((rec) => rec.activityName === selectedEvent);
  }, [scoreRecords, selectedEvent]);

  // First 8 items for the "Recent points" feed
  const recentPointsFeed = useMemo(
    () => scoreRecords.slice(0, 8),
    [scoreRecords]
  );

  return (
    <div className="space-y-10">
      {/* SECTION 1: Points race Horizontal Pill Bars */}
      <section className="studio-card rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div
              className={`text-xs font-medium mb-1 ${
                vybeMode ? 'text-[#ff1493]' : 'text-[#6D28D9]'
              }`}
            >
              Live Standings · All {rankedTeams.length} Teams
            </div>
            <h1
              className={`text-2xl sm:text-3xl font-display font-extrabold tracking-tight ${
                vybeMode ? 'text-white' : 'text-zinc-950'
              }`}
            >
              Points race
            </h1>
          </div>
          <span
            className={`text-xs font-mono ${
              vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
            }`}
          >
            Click any team to view its Captain & members
          </span>
        </div>

        <div className="space-y-3.5">
          {rankedTeams.map((team, idx) => {
            const pct = Math.max(
              22,
              Math.round((team.totalPoints / maxPoints) * 100)
            );

            return (
              <motion.button
                key={team.id}
                type="button"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => navigateToTeamRoster(team.id)}
                className="w-full flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-5 text-left group cursor-pointer"
              >
                <div className="w-full sm:w-52 shrink-0 flex items-center gap-3">
                  <span
                    className={`text-sm font-mono font-medium w-4 text-right ${
                      vybeMode ? 'text-purple-300/80' : 'text-zinc-400'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="text-lg leading-none select-none">
                    {team.emoji}
                  </span>
                  <span
                    className={`text-[15px] sm:text-base font-display font-bold truncate transition-colors ${
                      vybeMode
                        ? 'text-white group-hover:text-[#ffd600]'
                        : 'text-zinc-950 group-hover:text-[#6D28D9]'
                    }`}
                  >
                    {team.name}
                  </span>
                </div>

                <div
                  className={`flex-1 h-9 rounded-full overflow-hidden relative flex items-center ${
                    vybeMode ? 'bg-white/[0.05]' : 'bg-zinc-100'
                  }`}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{
                      type: 'spring',
                      stiffness: 140,
                      damping: 24,
                      delay: idx * 0.05,
                    }}
                    className="h-full rounded-full flex items-center justify-end px-4 shadow-sm"
                    style={{
                      background: `linear-gradient(90deg, ${team.gradientFrom} 0%, ${team.gradientTo} 100%)`,
                    }}
                  >
                    <span className="text-xs sm:text-[13px] font-mono font-extrabold tabular-nums tracking-tight text-white drop-shadow-2xs">
                      {team.totalPoints} PTS
                    </span>
                  </motion.div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: Two-Column Matrix — "Recent points" & "Event breakdown" */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Card: Recent points */}
        <div className="studio-card rounded-3xl p-6 sm:p-8">
          <h2
            className={`text-xl font-display font-bold mb-6 ${
              vybeMode ? 'text-white' : 'text-zinc-950'
            }`}
          >
            Recent points
          </h2>

          <ul className="space-y-4">
            {recentPointsFeed.map((rec) => {
              const team = rankedTeams.find((t) => t.id === rec.teamId);
              return (
                <motion.li
                  key={rec.id}
                  whileHover={{ x: 3 }}
                  className="flex items-baseline gap-3 text-sm sm:text-[14.5px] leading-snug"
                >
                  <span
                    className="w-2 h-2 rounded-full bg-[#ff1493] shrink-0 translate-y-0.5"
                    style={{
                      boxShadow: vybeMode
                        ? '0 0 8px rgba(255, 20, 147, 0.7)'
                        : 'none',
                    }}
                  />
                  <div
                    className={
                      vybeMode ? 'text-purple-100/90' : 'text-zinc-700'
                    }
                  >
                    <button
                      type="button"
                      onClick={() => team && navigateToTeamRoster(team.id)}
                      className={`font-bold hover:underline cursor-pointer ${
                        vybeMode ? 'text-white' : 'text-zinc-950'
                      }`}
                    >
                      {team?.name}
                    </button>{' '}
                    <span>scored</span>{' '}
                    <span
                      className={`font-mono font-extrabold tabular-nums ${
                        vybeMode ? 'text-[#ffd600]' : 'text-[#6D28D9]'
                      }`}
                    >
                      +{rec.points}
                    </span>{' '}
                    <span>in {rec.activityName}</span>{' '}
                    <span
                      className={`text-xs font-mono ml-1.5 ${
                        vybeMode ? 'text-purple-300/65' : 'text-zinc-400'
                      }`}
                    >
                      {rec.timestamp}
                    </span>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>

        {/* Right Card: Event breakdown */}
        <div className="studio-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <h2
              className={`text-xl font-display font-bold ${
                vybeMode ? 'text-white' : 'text-zinc-950'
              }`}
            >
              Event breakdown
            </h2>

            <div className="relative">
              <select
                value={selectedEvent}
                onChange={(e) => setSelectedEvent(e.target.value)}
                aria-label="Filter by event"
                className={`appearance-none pl-3.5 pr-9 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer focus:outline-none ${
                  vybeMode
                    ? 'bg-white/[0.07] text-white hover:bg-white/[0.12]'
                    : 'bg-zinc-100 text-zinc-800 hover:bg-zinc-200'
                }`}
              >
                {eventOptions.map((ev) => (
                  <option
                    key={ev}
                    value={ev}
                    className={
                      vybeMode
                        ? 'bg-[#1d0636] text-white'
                        : 'bg-white text-zinc-900'
                    }
                  >
                    {ev}
                  </option>
                ))}
              </select>
              <ChevronDown
                className={`w-4 h-4 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${
                  vybeMode ? 'text-purple-300' : 'text-zinc-400'
                }`}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr
                  className={`border-b text-xs font-medium ${
                    vybeMode
                      ? 'border-white/10 text-purple-300/75'
                      : 'border-zinc-200 text-zinc-400'
                  }`}
                >
                  <th className="pb-3 font-medium">Team</th>
                  <th className="pb-3 font-medium">Activity</th>
                  <th className="pb-3 font-medium text-right">Points</th>
                </tr>
              </thead>
              <tbody
                className={`divide-y text-sm ${
                  vybeMode ? 'divide-white/[0.06]' : 'divide-zinc-100'
                }`}
              >
                {filteredBreakdown.map((rec) => {
                  const team = rankedTeams.find((t) => t.id === rec.teamId);
                  return (
                    <tr
                      key={rec.id}
                      onClick={() => team && navigateToTeamRoster(team.id)}
                      className={`transition-colors cursor-pointer ${
                        vybeMode
                          ? 'hover:bg-white/[0.03]'
                          : 'hover:bg-zinc-50/80'
                      }`}
                    >
                      <td
                        className={`py-3.5 pr-4 font-semibold whitespace-nowrap ${
                          vybeMode ? 'text-white' : 'text-zinc-950'
                        }`}
                      >
                        {team?.emoji} {team?.name}
                      </td>
                      <td
                        className={`py-3.5 pr-4 text-xs sm:text-[13.5px] ${
                          vybeMode ? 'text-purple-200/75' : 'text-zinc-600'
                        }`}
                      >
                        {rec.activityName}
                      </td>
                      <td
                        className={`py-3.5 text-right font-mono font-extrabold tabular-nums whitespace-nowrap ${
                          vybeMode ? 'text-[#ffd600]' : 'text-[#6D28D9]'
                        }`}
                      >
                        +{rec.points}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
