import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Crown, Trophy } from 'lucide-react';
import { useOuting } from '../../context/OutingContext';

export const TeamsModule: React.FC = () => {
  const {
    rankedTeams,
    members,
    selectedTeamId,
    setSelectedTeamId,
    setActiveModule,
    vybeMode,
  } = useOuting();

  // Default to selectedTeamId or first team expanded so Captain & Member photos expand immediately
  const [expandedTeamId, setExpandedTeamId] = useState<string | null>(
    selectedTeamId || rankedTeams[0]?.id || null
  );

  React.useEffect(() => {
    if (selectedTeamId) {
      setExpandedTeamId(selectedTeamId);
    }
  }, [selectedTeamId]);

  const toggleTeamExpand = (teamId: string) => {
    setSelectedTeamId(teamId);
    setExpandedTeamId((prev) => (prev === teamId ? null : teamId));
  };

  return (
    <div className="space-y-8">
      {/* Open Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-xl">
          <div
            className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
              vybeMode ? 'text-[#ff1f8f]' : 'text-[#6D28D9]'
            }`}
          >
            Teams
          </div>
          <h1
            className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${
              vybeMode ? 'text-white' : 'text-zinc-950'
            }`}
          >
            Four Competing Squads
          </h1>
          <p
            className={`text-sm sm:text-base mt-2 ${
              vybeMode ? 'text-purple-200/70' : 'text-zinc-500'
            }`}
          >
            Click any team to reveal its Captain’s portrait and the full member
            photo lineup.
          </p>
        </div>

        <motion.button
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setActiveModule('leaderboard')}
          className={`self-start sm:self-auto px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
            vybeMode
              ? 'bg-[#250946] border border-[#b166ff]/30 text-[#ffd600] hover:border-[#ff1f8f]'
              : 'bg-zinc-950 text-white hover:bg-[#5B21B6]'
          }`}
        >
          <Trophy className="w-3.5 h-3.5" />
          Leaderboard Podium
        </motion.button>
      </div>

      {/* Streamlined Team Cards: Team Logo + Team Name + Points -> Click to Expand Captain & Member Photos */}
      <div className="space-y-4">
        {rankedTeams.map((team, idx) => {
          const isExpanded = expandedTeamId === team.id;
          const teamMembers = members.filter((m) => m.teamId === team.id);
          const captain =
            teamMembers.find((m) => m.isCaptain) || teamMembers[0];
          const squadMembers = teamMembers.filter(
            (m) => m.id !== captain?.id
          );

          return (
            <div
              key={team.id}
              className="studio-card rounded-3xl overflow-hidden transition-all"
            >
              {/* Top Gradient Hairline */}
              <div
                className="h-1.5 w-full"
                style={{
                  background: `linear-gradient(90deg, ${team.gradientFrom} 0%, ${team.gradientTo} 100%)`,
                }}
              />

              {/* Primary Summary Row: Team Logo + Team Name + Points */}
              <button
                type="button"
                onClick={() => toggleTeamExpand(team.id)}
                aria-expanded={isExpanded}
                className={`w-full px-6 sm:px-8 py-5 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                  vybeMode
                    ? 'hover:bg-white/[0.03]'
                    : 'hover:bg-zinc-50/80'
                }`}
              >
                {/* Left: Team Logo Emblem + Team Name */}
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-md border border-white/15"
                    style={{
                      background: `linear-gradient(135deg, ${team.gradientFrom} 0%, ${team.gradientTo} 100%)`,
                    }}
                  >
                    {team.emoji}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-[11px] font-mono font-bold uppercase px-2 py-0.5 rounded-md ${
                          vybeMode
                            ? 'bg-white/10 text-purple-200'
                            : 'bg-zinc-100 text-zinc-600'
                        }`}
                      >
                        Rank #{idx + 1}
                      </span>
                      <span
                        className={`text-xs ${
                          vybeMode ? 'text-purple-300/65' : 'text-zinc-400'
                        }`}
                      >
                        {teamMembers.length} members
                      </span>
                    </div>
                    <h2
                      className={`text-xl sm:text-2xl font-display font-extrabold truncate mt-1 ${
                        vybeMode ? 'text-white' : 'text-zinc-950'
                      }`}
                    >
                      {team.name}
                    </h2>
                  </div>
                </div>

                {/* Right: Team Points + Expand Chevron */}
                <div className="flex items-center gap-5 shrink-0">
                  <div className="text-right">
                    <div
                      className={`text-2xl sm:text-3xl font-mono font-extrabold tabular-nums leading-none ${
                        vybeMode ? 'text-[#ffd600]' : 'text-zinc-950'
                      }`}
                    >
                      {team.totalPoints}
                    </div>
                    <div
                      className={`text-[10.5px] font-mono uppercase tracking-wider mt-1 ${
                        vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
                      }`}
                    >
                      Points
                    </div>
                  </div>

                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.22 }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
                      isExpanded
                        ? vybeMode
                          ? 'bg-[#ff1f8f] border-[#ff1f8f] text-white'
                          : 'bg-zinc-950 border-zinc-950 text-white'
                        : vybeMode
                        ? 'border-[#b166ff]/30 text-purple-200'
                        : 'border-zinc-200 text-zinc-500'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </div>
              </button>

              {/* Expandable Drawer: Captain Photo Spotlight + Rest of Team Members' Photos */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      duration: 0.28,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="overflow-hidden"
                  >
                    <div
                      className={`px-6 sm:px-8 pb-7 pt-3 border-t space-y-6 ${
                        vybeMode
                          ? 'border-[#b166ff]/15 bg-[#150428]/55'
                          : 'border-zinc-100 bg-zinc-50/60'
                      }`}
                    >
                      {/* Captain Photo Spotlight */}
                      {captain && (
                        <div>
                          <div
                            className={`text-[11px] font-mono font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5 ${
                              vybeMode ? 'text-[#ffd600]' : 'text-[#6D28D9]'
                            }`}
                          >
                            <Crown className="w-3.5 h-3.5" />
                            Team Captain
                          </div>

                          <div
                            className={`p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center gap-4 ${
                              vybeMode
                                ? 'bg-[#1f073b] border-[#b166ff]/25'
                                : 'bg-white border-zinc-200/80'
                            }`}
                          >
                            <img
                              src={captain.avatarUrl}
                              alt={captain.name}
                              className="w-20 h-20 rounded-2xl object-cover shrink-0 border-2 border-[#ffd600]"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3
                                  className={`text-lg font-display font-bold ${
                                    vybeMode ? 'text-white' : 'text-zinc-950'
                                  }`}
                                >
                                  {captain.name}
                                </h3>
                                <span
                                  className={`px-2 py-0.5 rounded-md text-[10.5px] font-semibold ${
                                    vybeMode
                                      ? 'bg-[#ffd600]/20 text-[#ffd600]'
                                      : 'bg-purple-100 text-[#6D28D9]'
                                  }`}
                                >
                                  Captain
                                </span>
                              </div>
                              <div
                                className={`text-xs mt-0.5 ${
                                  vybeMode
                                    ? 'text-purple-200/75'
                                    : 'text-zinc-500'
                                }`}
                              >
                                {captain.role} · {captain.department}
                              </div>
                              <p
                                className={`text-xs mt-2 leading-relaxed italic ${
                                  vybeMode
                                    ? 'text-purple-100/80'
                                    : 'text-zinc-600'
                                }`}
                              >
                                “{team.captainMessage}”
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Rest of the Team Members Photo Grid */}
                      <div>
                        <div
                          className={`text-[11px] font-mono font-bold uppercase tracking-wider mb-3 ${
                            vybeMode ? 'text-purple-300/70' : 'text-zinc-500'
                          }`}
                        >
                          Squad Members ({squadMembers.length})
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {squadMembers.map((member) => (
                            <motion.div
                              key={member.id}
                              whileHover={{ y: -2 }}
                              className={`p-4 rounded-2xl border flex items-center gap-3.5 transition-colors ${
                                vybeMode
                                  ? 'bg-[#1f073b]/90 border-[#b166ff]/20 hover:border-[#ff1f8f]/50'
                                  : 'bg-white border-zinc-200/80 hover:border-zinc-950'
                              }`}
                            >
                              <img
                                src={member.avatarUrl}
                                alt={member.name}
                                className="w-14 h-14 rounded-xl object-cover shrink-0 border border-white/15"
                              />
                              <div className="min-w-0">
                                <div
                                  className={`text-sm font-bold truncate ${
                                    vybeMode ? 'text-white' : 'text-zinc-950'
                                  }`}
                                >
                                  {member.name}
                                </div>
                                <div
                                  className={`text-xs truncate mt-0.5 ${
                                    vybeMode
                                      ? 'text-purple-200/75'
                                      : 'text-zinc-500'
                                  }`}
                                >
                                  {member.role}
                                </div>
                                <div
                                  className={`text-[11px] truncate mt-0.5 ${
                                    vybeMode
                                      ? 'text-[#ff1f8f]'
                                      : 'text-[#6D28D9]'
                                  }`}
                                >
                                  {member.department}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
