import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { useOuting } from '../../context/OutingContext';
import { TeamMember } from '../../types/outing';

export const CaptainsMembersModule: React.FC = () => {
  const {
    rankedTeams,
    members,
    selectedTeamId,
    setSelectedTeamId,
    vybeMode,
  } = useOuting();

  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const activeTeam =
    rankedTeams.find((t) => t.id === selectedTeamId) || rankedTeams[0];
  const teamMembers = members.filter((m) => m.teamId === activeTeam.id);
  const captain = teamMembers.find((m) => m.isCaptain) || teamMembers[0];

  return (
    <div className="space-y-8">
      {/* Open Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div
            className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
              vybeMode ? 'text-[#ff1f8f]' : 'text-[#6D28D9]'
            }`}
          >
            Rosters
          </div>
          <h1
            className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${
              vybeMode ? 'text-white' : 'text-zinc-950'
            }`}
          >
            Captains & Members
          </h1>
        </div>

        {/* Clean 4-Team Segmented Switcher */}
        <div
          className={`inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl self-start md:self-auto ${
            vybeMode
              ? 'bg-[#1d0636] border border-[#b166ff]/20'
              : 'bg-zinc-200/60'
          }`}
        >
          {rankedTeams.map((team) => {
            const isSelected = team.id === activeTeam.id;
            return (
              <button
                key={team.id}
                onClick={() => setSelectedTeamId(team.id)}
                className={`relative px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? vybeMode
                      ? 'text-white'
                      : 'text-zinc-950'
                    : vybeMode
                    ? 'text-purple-200/70 hover:text-white'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="rosterTeamPill"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 34,
                    }}
                    className={`absolute inset-0 rounded-xl shadow-xs ${
                      vybeMode ? '' : 'bg-white'
                    }`}
                    style={
                      vybeMode
                        ? {
                            background: `linear-gradient(90deg, ${team.gradientFrom} 0%, ${team.gradientTo} 100%)`,
                          }
                        : undefined
                    }
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span>{team.emoji}</span>
                  <span>{team.name}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Individual Team Page View */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTeam.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="space-y-8"
        >
          {/* Editorial Captain Spotlight Card with Portrait Photo */}
          {captain && (
            <div className="studio-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start sm:items-center gap-5">
                <img
                  src={captain.avatarUrl}
                  alt={captain.name}
                  className="w-20 h-20 rounded-2xl object-cover shrink-0 shadow-md border-2 border-[#ffd600]"
                />
                <div className="max-w-xl">
                  <div
                    className={`text-xs font-medium ${
                      vybeMode ? 'text-purple-300/70' : 'text-zinc-400'
                    }`}
                  >
                    <span>
                      Captain of {activeTeam.emoji} {activeTeam.name}
                    </span>
                    <span
                      className={`mx-1.5 ${
                        vybeMode ? 'text-purple-400/40' : 'text-zinc-300'
                      }`}
                      aria-hidden="true"
                    >
                      ·
                    </span>
                    <span>{captain.department}</span>
                  </div>
                  <h2
                    className={`text-xl font-display font-bold mt-0.5 ${
                      vybeMode ? 'text-white' : 'text-zinc-950'
                    }`}
                  >
                    {captain.name}
                  </h2>
                  <p
                    className={`text-sm mt-2 leading-relaxed ${
                      vybeMode ? 'text-purple-200/75' : 'text-zinc-500'
                    }`}
                  >
                    “{activeTeam.captainMessage}”
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedMember(captain)}
                className={`px-4 py-2 rounded-xl border text-xs font-semibold transition-colors self-start md:self-center whitespace-nowrap cursor-pointer shrink-0 ${
                  vybeMode
                    ? 'border-[#b166ff]/30 text-purple-100 hover:border-[#ffd600] hover:text-[#ffd600]'
                    : 'border-zinc-200 text-zinc-700 hover:border-zinc-950 hover:text-zinc-950'
                }`}
              >
                Captain profile
              </button>
            </div>
          )}

          {/* Clean Member Directory with Portrait Photos */}
          <div className="space-y-4">
            <div className="flex items-baseline justify-between">
              <h2
                className={`text-base font-display font-bold ${
                  vybeMode ? 'text-white' : 'text-zinc-950'
                }`}
              >
                {activeTeam.emoji} {activeTeam.name} Roster
              </h2>
              <span
                className={`text-xs font-mono ${
                  vybeMode ? 'text-purple-300/65' : 'text-zinc-400'
                }`}
              >
                {teamMembers.length} members · {activeTeam.totalPoints} pts
              </span>
            </div>

            <div
              className={`studio-card rounded-3xl divide-y overflow-hidden ${
                vybeMode ? 'divide-[#b166ff]/15' : 'divide-zinc-100'
              }`}
            >
              {teamMembers.map((member) => (
                <button
                  key={member.id}
                  onClick={() => setSelectedMember(member)}
                  className={`w-full px-5 sm:px-7 py-4 text-left transition-colors flex items-center justify-between gap-4 cursor-pointer group ${
                    vybeMode
                      ? 'hover:bg-white/[0.03]'
                      : 'hover:bg-zinc-50/80'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={member.avatarUrl}
                      alt={member.name}
                      className="w-11 h-11 rounded-full object-cover shrink-0 border border-white/20"
                    />
                    <div className="min-w-0">
                      <div
                        className={`text-sm font-bold truncate ${
                          vybeMode ? 'text-white' : 'text-zinc-950'
                        }`}
                      >
                        {member.name}
                        {member.isCaptain && (
                          <span
                            className={`ml-2 text-[11px] font-semibold ${
                              vybeMode ? 'text-[#ffd600]' : 'text-[#6D28D9]'
                            }`}
                          >
                            Captain
                          </span>
                        )}
                      </div>
                      <div
                        className={`text-xs truncate mt-0.5 ${
                          vybeMode ? 'text-purple-200/65' : 'text-zinc-500'
                        }`}
                      >
                        {member.role} · {member.department}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`hidden sm:block text-xs truncate max-w-xs ${
                      vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
                    }`}
                  >
                    {member.specialty}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Clean Member Profile Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-2xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`rounded-3xl max-w-md w-full p-6 shadow-2xl border ${
                vybeMode
                  ? 'bg-[#1b0633] border-[#b166ff]/25 text-white'
                  : 'bg-white border-zinc-200 text-zinc-950'
              }`}
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3.5">
                  <img
                    src={selectedMember.avatarUrl}
                    alt={selectedMember.name}
                    className="w-14 h-14 rounded-2xl object-cover border border-[#ffd600]"
                  />
                  <div>
                    <h3 className="text-base font-bold">
                      {selectedMember.name}
                    </h3>
                    <div
                      className={`text-xs ${
                        vybeMode ? 'text-purple-200/70' : 'text-zinc-500'
                      }`}
                    >
                      {selectedMember.role} · {selectedMember.department}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedMember(null)}
                  className={`p-2 rounded-full cursor-pointer ${
                    vybeMode
                      ? 'text-purple-200 hover:bg-white/10'
                      : 'text-zinc-400 hover:bg-zinc-100'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p
                className={`text-sm leading-relaxed mb-5 ${
                  vybeMode ? 'text-purple-100/85' : 'text-zinc-600'
                }`}
              >
                {selectedMember.bio}
              </p>

              <div
                className={`pt-4 border-t text-xs ${
                  vybeMode ? 'border-[#b166ff]/15' : 'border-zinc-100'
                }`}
              >
                <div
                  className={`mb-1 ${
                    vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
                  }`}
                >
                  Participating Events
                </div>
                <div
                  className={`font-medium ${
                    vybeMode ? 'text-[#ffd600]' : 'text-zinc-900'
                  }`}
                >
                  {selectedMember.eventsParticipating.join(' · ')}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
