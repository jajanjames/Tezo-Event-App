import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpDown,
  Check,
  Crown,
  Image as ImageIcon,
  Pencil,
  Search,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { useOuting } from '../../context/OutingContext';
import { OUTING_META } from '../../data/initialOutingData';

type SortOrder = 'default' | 'az' | 'za';

export const TeamsModule: React.FC = () => {
  const {
    rankedTeams,
    members,
    selectedTeamId,
    setSelectedTeamId,
    setActiveModule,
    updateTeamName,
    vybeMode,
  } = useOuting();

  const orderedTeams = useMemo(() => {
    return [...rankedTeams].sort((a, b) => a.code.localeCompare(b.code));
  }, [rankedTeams]);

  const activeTeam =
    orderedTeams.find((t) => t.id === selectedTeamId) || orderedTeams[0];

  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');
  const [editingTeamId, setEditingTeamId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState<string>('');
  const [teamsPosterOpen, setTeamsPosterOpen] = useState(false);

  const teamMembers = useMemo(
    () => members.filter((m) => m.teamId === activeTeam?.id),
    [members, activeTeam]
  );

  const captain = useMemo(
    () => teamMembers.find((m) => m.isCaptain) || teamMembers[0],
    [teamMembers]
  );

  const filteredSquadMembers = useMemo(() => {
    const base = teamMembers.filter((m) => m.id !== captain?.id);
    const q = searchQuery.trim().toLowerCase();
    const searched = q
      ? base.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.role.toLowerCase().includes(q) ||
            m.department.toLowerCase().includes(q) ||
            (m.employeeId && m.employeeId.toLowerCase().includes(q))
        )
      : base;

    if (sortOrder === 'az') {
      return [...searched].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortOrder === 'za') {
      return [...searched].sort((a, b) => b.name.localeCompare(a.name));
    }
    return searched;
  }, [teamMembers, captain, searchQuery, sortOrder]);

  const cycleSortOrder = () => {
    setSortOrder((prev) =>
      prev === 'default' ? 'az' : prev === 'az' ? 'za' : 'default'
    );
  };

  const sortLabel =
    sortOrder === 'az'
      ? 'A to Z'
      : sortOrder === 'za'
      ? 'Z to A'
      : 'Roster Order';

  const startEditingTeam = (teamId: string, currentName: string) => {
    setEditingTeamId(teamId);
    setDraftName(currentName);
  };

  const saveTeamName = (e: React.FormEvent, teamId: string) => {
    e.preventDefault();
    if (draftName.trim()) {
      updateTeamName(teamId, draftName.trim());
    }
    setEditingTeamId(null);
  };

  if (!activeTeam) return null;

  return (
    <div className="space-y-8">
      {/* 1. MINIMAL EDITORIAL HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div
            className={`text-xs font-medium mb-1.5 ${
              vybeMode ? 'text-[#ff1493]' : 'text-[#6D28D9]'
            }`}
          >
            8 Teams · 107 Attendees · VYBE 2026
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
            Meet the Teams
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setTeamsPosterOpen(true)}
            className={`px-4 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              vybeMode
                ? 'bg-white/[0.07] hover:bg-white/[0.13] text-white'
                : 'bg-white hover:bg-zinc-100 text-zinc-800 shadow-2xs'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5 text-[#ffd600]" />
            <span>Official Roster Poster</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveModule('leaderboard')}
            className={`px-4 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              vybeMode
                ? 'bg-[#ffd600] text-[#180030] hover:bg-[#ffe142]'
                : 'bg-zinc-950 text-white hover:bg-[#5B21B6]'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Leaderboard Podium</span>
          </motion.button>
        </div>
      </div>

      {/* 2. SMOOTH HORIZONTAL TEAM 01–08 SLIDING PILL TABS */}
      <div
        role="tablist"
        aria-label="Select Team"
        className={`p-1.5 rounded-2xl overflow-x-auto no-scrollbar ${
          vybeMode
            ? 'bg-[#210242]/75 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]'
            : 'bg-white shadow-2xs'
        }`}
      >
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1 min-w-[520px]">
          {orderedTeams.map((team) => {
            const isSelected = team.id === activeTeam.id;
            return (
              <button
                key={team.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedTeamId(team.id);
                  setEditingTeamId(null);
                }}
                className={`relative py-2.5 px-3 rounded-xl text-xs font-display font-bold transition-colors cursor-pointer select-none whitespace-nowrap flex items-center justify-center gap-1.5 ${
                  isSelected
                    ? 'text-white'
                    : vybeMode
                    ? 'text-purple-200/65 hover:text-white'
                    : 'text-zinc-500 hover:text-zinc-950'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeTeamTabPill"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-xl shadow-md"
                    style={{
                      background: `linear-gradient(135deg, ${team.gradientFrom} 0%, ${team.gradientTo} 100%)`,
                    }}
                  />
                )}
                <span className="relative z-10 text-sm">{team.emoji}</span>
                <span className="relative z-10 truncate">{team.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. ACTIVE TEAM SHOWCASE: CAPTAIN SPOTLIGHT + MEMBER PROFILE GRID */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTeam.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          {/* Minimal Borderless Captain Spotlight Card with Ambient Glow */}
          {captain && (
            <div className="relative rounded-3xl p-6 sm:p-9 overflow-hidden studio-card">
              {/* Soft Team-Colored Ambient Glow Orb */}
              {vybeMode && (
                <div
                  className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full blur-3xl opacity-25"
                  style={{ background: activeTeam.gradientTo }}
                />
              )}

              <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-7 sm:gap-9">
                {/* Left: Clean Captain Portrait with Subtle Offset Glow */}
                <div className="relative shrink-0">
                  <div
                    className="pointer-events-none absolute -bottom-2 -left-2 w-full h-full rounded-3xl opacity-45"
                    style={{
                      background: `linear-gradient(135deg, ${activeTeam.gradientFrom} 0%, ${activeTeam.gradientTo} 100%)`,
                    }}
                  />
                  <img
                    src={captain.avatarUrl}
                    alt={captain.name}
                    className="relative w-40 h-44 sm:w-48 sm:h-52 rounded-3xl object-cover shadow-xl"
                  />
                  <span
                    className="absolute -bottom-2.5 right-3 px-3 py-1 rounded-full text-[11px] font-mono font-bold text-white shadow-lg flex items-center gap-1"
                    style={{
                      background: `linear-gradient(135deg, ${activeTeam.gradientFrom} 0%, ${activeTeam.gradientTo} 100%)`,
                    }}
                  >
                    <Crown className="w-3 h-3" />
                    <span>Captain</span>
                  </span>
                </div>

                {/* Right: Captain Name, Editable Team Name, Narrative Bio & Fun Traits */}
                <div className="flex-1 min-w-0 text-center md:text-left space-y-4">
                  <div className="flex flex-wrap items-center justify-center md:justify-between gap-3">
                    {/* Editable Team Title + Code */}
                    <div className="flex items-center gap-2">
                      {editingTeamId === activeTeam.id ? (
                        <form
                          onSubmit={(e) => saveTeamName(e, activeTeam.id)}
                          className="flex items-center gap-1.5"
                        >
                          <input
                            type="text"
                            value={draftName}
                            onChange={(e) => setDraftName(e.target.value)}
                            autoFocus
                            placeholder="Team name..."
                            className={`px-3 py-1 rounded-xl text-xs font-bold border focus:outline-none ${
                              vybeMode
                                ? 'bg-[#15002c] border-[#ffd600] text-white'
                                : 'bg-zinc-50 border-zinc-900 text-zinc-950'
                            }`}
                          />
                          <button
                            type="submit"
                            title="Save team name"
                            className="p-1.5 rounded-lg bg-[#10b956] text-white cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingTeamId(null)}
                            className="p-1.5 rounded-lg bg-white/10 text-purple-200 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </form>
                      ) : (
                        <div className="inline-flex items-center gap-2">
                          <span
                            className={`text-xs font-mono font-bold uppercase tracking-wider ${
                              vybeMode ? 'text-[#ffd600]' : 'text-[#6D28D9]'
                            }`}
                          >
                            {activeTeam.emoji} {activeTeam.name}
                          </span>
                          <button
                            type="button"
                            title="Rename team"
                            onClick={() =>
                              startEditingTeam(activeTeam.id, activeTeam.name)
                            }
                            className={`p-1 rounded-lg transition-colors cursor-pointer ${
                              vybeMode
                                ? 'text-purple-300/60 hover:text-[#ffd600] hover:bg-white/10'
                                : 'text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100'
                            }`}
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Points & Rank Summary */}
                    <div
                      className={`text-xs font-mono font-bold ${
                        vybeMode ? 'text-[#ffd600]' : 'text-zinc-700'
                      }`}
                    >
                      Rank #{activeTeam.rank} · {activeTeam.totalPoints} PTS
                    </div>
                  </div>

                  {/* Captain Name & Role */}
                  <div>
                    <h2 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight">
                      {captain.name}
                    </h2>
                    <div
                      className={`text-xs sm:text-sm mt-1 ${
                        vybeMode ? 'text-purple-200/75' : 'text-zinc-500'
                      }`}
                    >
                      {captain.role} · {captain.employeeId || 'Emp. ID - 1810'}
                    </div>
                  </div>

                  {/* Narrative Bio */}
                  <p
                    className={`text-xs sm:text-sm leading-relaxed max-w-3xl ${
                      vybeMode ? 'text-purple-100/80' : 'text-zinc-600'
                    }`}
                  >
                    {captain.bio}
                  </p>

                  {/* Fun Traits Line */}
                  <div className="pt-1">
                    <span
                      className={`text-[11px] font-mono font-bold uppercase tracking-wider mr-2 ${
                        vybeMode ? 'text-[#ff1493]' : 'text-[#6D28D9]'
                      }`}
                    >
                      Fun Traits:
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-medium ${
                        vybeMode ? 'text-purple-100/90' : 'text-zinc-700'
                      }`}
                    >
                      {(
                        captain.funTraits || [
                          'Dance Floor Dynamo',
                          'Team Cheerleader',
                          'Fire-Captain',
                          'Meme Maestro',
                        ]
                      ).join(' · ')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 4. MINIMAL TEAM MEMBERS BAR + 3-COLUMN 3D-HOVER PROFILE CARDS */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-baseline gap-2.5">
                <h3 className="text-xl sm:text-2xl font-display font-extrabold">
                  Squad Members
                </h3>
                <span
                  className={`text-xs font-mono ${
                    vybeMode ? 'text-purple-300/65' : 'text-zinc-400'
                  }`}
                >
                  {filteredSquadMembers.length} members
                </span>
              </div>

              {/* Minimal Search & Sort Controls */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 sm:flex-initial sm:w-64">
                  <Search
                    className={`w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 ${
                      vybeMode ? 'text-purple-300/50' : 'text-zinc-400'
                    }`}
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search member or ID..."
                    className={`w-full pl-9 pr-3.5 py-2 rounded-full text-xs transition-colors focus:outline-none ${
                      vybeMode
                        ? 'bg-white/[0.06] text-white placeholder:text-purple-300/45 focus:bg-white/[0.1]'
                        : 'bg-white text-zinc-900 placeholder:text-zinc-400 shadow-2xs'
                    }`}
                  />
                </div>

                <button
                  type="button"
                  onClick={cycleSortOrder}
                  className={`px-3.5 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    vybeMode
                      ? 'bg-white/[0.06] hover:bg-white/[0.12] text-purple-100'
                      : 'bg-white hover:bg-zinc-100 text-zinc-700 shadow-2xs'
                  }`}
                >
                  <span className="opacity-70">Sort:</span>
                  <span className="font-bold">{sortLabel}</span>
                  <ArrowUpDown className="w-3.5 h-3.5 opacity-75" />
                </button>
              </div>
            </div>

            {/* 3-Column Minimal Borderless Member Cards with 3D Hover Tilt */}
            {filteredSquadMembers.length === 0 ? (
              <div
                className={`py-12 text-center rounded-3xl studio-card ${
                  vybeMode ? 'text-purple-200/60' : 'text-zinc-500'
                }`}
              >
                No squad members match “{searchQuery}”.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSquadMembers.map((member) => (
                  <motion.div
                    key={member.id}
                    whileHover={{ y: -4, scale: 1.01 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className="studio-card studio-card-hover rounded-2xl p-4 flex items-center gap-4 group"
                  >
                    {/* Member Profile Photo */}
                    <div className="relative shrink-0">
                      <img
                        src={member.avatarUrl}
                        alt={member.name}
                        loading="lazy"
                        className="w-13 h-13 rounded-2xl object-cover shadow-sm"
                      />
                    </div>

                    {/* Member Name, Role & Emp. ID */}
                    <div className="min-w-0 flex-1">
                      <div className="text-sm sm:text-[15px] font-display font-bold truncate">
                        {member.name}
                      </div>
                      <div
                        className={`text-xs truncate mt-0.5 ${
                          vybeMode ? 'text-purple-200/70' : 'text-zinc-500'
                        }`}
                      >
                        {member.role} · {member.department}
                      </div>
                      <div
                        className={`text-[11px] font-mono mt-0.5 ${
                          vybeMode ? 'text-[#ffd600]/85' : 'text-[#6D28D9]'
                        }`}
                      >
                        {member.employeeId || 'Emp. ID - 1895'}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Official "MEET THE TEAMS!" Poster Modal */}
      <AnimatePresence>
        {teamsPosterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setTeamsPosterOpen(false)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-4 sm:p-5 shadow-2xl ${
                vybeMode
                  ? 'bg-[#1b0238] text-white'
                  : 'bg-white text-zinc-950'
              }`}
            >
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#ffd600]" />
                  <div>
                    <h3 className="text-sm font-bold">
                      VYBE 2026 — Meet The 8 Official Teams
                    </h3>
                    <p
                      className={`text-xs ${
                        vybeMode ? 'text-purple-300/70' : 'text-zinc-500'
                      }`}
                    >
                      8 Teams | 1 VYBE 2026
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setTeamsPosterOpen(false)}
                  className={`p-2 rounded-full cursor-pointer ${
                    vybeMode
                      ? 'text-purple-200 hover:bg-white/10'
                      : 'text-zinc-500 hover:bg-zinc-100'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <img
                src={OUTING_META.teamsPosterUrl}
                alt="Meet The Teams — VYBE 2026 Official Roster Poster"
                className="w-full rounded-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
