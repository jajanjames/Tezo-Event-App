import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpDown,
  Check,
  Crown,
  Pencil,
  Search,
  Sparkles,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { useOuting } from '../../context/OutingContext';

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
  const [allSquadsOpen, setAllSquadsOpen] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!allSquadsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAllSquadsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [allSquadsOpen]);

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

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % orderedTeams.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + orderedTeams.length) % orderedTeams.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = orderedTeams.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const targetTeam = orderedTeams[nextIdx];
      if (targetTeam) {
        setSelectedTeamId(targetTeam.id);
        setEditingTeamId(null);
        tabRefs.current[nextIdx]?.focus();
      }
    }
  };

  if (!activeTeam) return null;

  return (
    <div className="space-y-7 sm:space-y-8">
      {/* 1. EDITORIAL HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div
            className={`text-xs font-semibold uppercase tracking-wider mb-1.5 ${
              vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
            }`}
          >
            {orderedTeams.length} Teams · {members.length} Attendees · VYBE 2026
          </div>
          <h1
            className="font-display font-extrabold tracking-tight"
            style={{ fontSize: 'clamp(1.85rem, 1.35rem + 2vw, 2.75rem)' }}
          >
            Meet the Teams
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setAllSquadsOpen(true)}
            className={`min-h-[44px] px-4 py-2.5 rounded-full text-xs font-semibold border inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              vybeMode
                ? 'bg-white/[0.08] border-white/15 hover:bg-white/[0.14] text-[#FFF8EC]'
                : 'bg-white border-[#E5E0D8] hover:border-[#CFC8BC] text-[#18181B]'
            }`}
          >
            <Users
              className={`w-4 h-4 ${
                vybeMode ? 'text-[#FFD400]' : 'text-[#B45309]'
              }`}
              aria-hidden="true"
            />
            <span>All {orderedTeams.length} Squads Overview</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveModule('leaderboard')}
            className={`min-h-[44px] px-4 py-2.5 rounded-full text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              vybeMode
                ? 'bg-gradient-to-r from-[#FFD400] to-[#FF9E00] text-[#1D003B] shadow-[0_6px_18px_rgba(255,168,0,0.35)] hover:brightness-105'
                : 'bg-[#18181B] text-white hover:bg-[#5B21B6]'
            }`}
          >
            <Trophy className="w-4 h-4" aria-hidden="true" />
            <span>Leaderboard Podium</span>
          </motion.button>
        </div>
      </div>

      {/* 2. 6-TEAM SELECTOR */}
      <div
        role="tablist"
        aria-label="Select Team"
        className={`p-1.5 rounded-2xl border ${
          vybeMode
            ? 'bg-[#210045]/80 border-white/12'
            : 'bg-white border-[#E5E0D8]'
        }`}
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
          {orderedTeams.map((team, idx) => {
            const isSelected = team.id === activeTeam.id;
            return (
              <button
                key={team.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                role="tab"
                type="button"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                onClick={() => {
                  setSelectedTeamId(team.id);
                  setEditingTeamId(null);
                }}
                className={`relative min-h-[44px] py-2 px-3 rounded-xl text-xs font-display font-bold transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 ${
                  isSelected
                    ? 'text-white'
                    : vybeMode
                    ? 'text-[#EAD9F5]/75 hover:text-[#FFF8EC] hover:bg-white/[0.06]'
                    : 'text-[#52525B] hover:text-[#18181B] hover:bg-[#F7F5F2]'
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
                    className="absolute inset-0 rounded-xl shadow-sm"
                    style={{
                      background: vybeMode
                        ? `linear-gradient(135deg, ${team.gradientFrom} 0%, ${team.gradientTo} 100%)`
                        : team.accentHex,
                    }}
                  />
                )}
                <span className="relative z-10 text-sm shrink-0">
                  {team.emoji}
                </span>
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
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          {/* Clean Captain Spotlight Card */}
          {captain && (
            <div className="rounded-3xl p-5 sm:p-8 studio-card">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
                {/* Left: Clean Captain Portrait with Accent Frame */}
                <div className="relative shrink-0">
                  <div
                    className="p-1 rounded-3xl"
                    style={{
                      background: vybeMode
                        ? `linear-gradient(135deg, ${activeTeam.gradientFrom} 0%, ${activeTeam.gradientTo} 100%)`
                        : activeTeam.accentHex,
                    }}
                  >
                    <img
                      src={captain.avatarUrl}
                      alt={captain.name}
                      className="w-36 h-40 sm:w-44 sm:h-48 rounded-[20px] object-cover block"
                    />
                  </div>
                  <span
                    className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-3 px-3 py-1 rounded-full text-[11px] font-mono font-bold text-white shadow-md flex items-center gap-1 whitespace-nowrap"
                    style={{
                      background: vybeMode
                        ? `linear-gradient(135deg, ${activeTeam.gradientFrom} 0%, ${activeTeam.gradientTo} 100%)`
                        : activeTeam.accentHex,
                    }}
                  >
                    <Crown className="w-3 h-3" aria-hidden="true" />
                    <span>Captain</span>
                  </span>
                </div>

                {/* Right: Captain Name, Editable Team Name, Bio & Traits */}
                <div className="flex-1 min-w-0 text-center md:text-left space-y-4">
                  <div className="flex flex-wrap items-center justify-center md:justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {editingTeamId === activeTeam.id ? (
                        <form
                          onSubmit={(e) => saveTeamName(e, activeTeam.id)}
                          className="flex items-center gap-1.5"
                        >
                          <label htmlFor="rename-team-input" className="sr-only">
                            Team name
                          </label>
                          <input
                            id="rename-team-input"
                            type="text"
                            value={draftName}
                            onChange={(e) => setDraftName(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Escape') setEditingTeamId(null);
                            }}
                            autoFocus
                            placeholder="Team name..."
                            className={`min-h-[40px] px-3 py-1.5 rounded-xl text-base sm:text-xs font-bold border focus:outline-none ${
                              vybeMode
                                ? 'bg-[#1D003B] border-[#FFD400] text-[#FFF8EC]'
                                : 'bg-[#F7F5F2] border-[#18181B] text-[#18181B]'
                            }`}
                          />
                          <button
                            type="submit"
                            aria-label="Save team name"
                            className="min-w-[40px] min-h-[40px] rounded-xl bg-[#047857] text-white flex items-center justify-center cursor-pointer"
                          >
                            <Check className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingTeamId(null)}
                            aria-label="Cancel rename"
                            className={`min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center cursor-pointer ${
                              vybeMode
                                ? 'bg-white/10 text-[#EAD9F5]'
                                : 'bg-[#EFECE6] text-[#52525B]'
                            }`}
                          >
                            <X className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </form>
                      ) : (
                        <div className="inline-flex items-center gap-2">
                          <span
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-white"
                            style={{
                              background: vybeMode
                                ? `linear-gradient(135deg, ${activeTeam.gradientFrom} 0%, ${activeTeam.gradientTo} 100%)`
                                : activeTeam.accentHex,
                            }}
                          >
                            <span>{activeTeam.emoji}</span>
                            <span>{activeTeam.name}</span>
                          </span>
                          <button
                            type="button"
                            aria-label={`Rename ${activeTeam.name}`}
                            onClick={() =>
                              startEditingTeam(activeTeam.id, activeTeam.name)
                            }
                            className={`min-w-[36px] min-h-[36px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                              vybeMode
                                ? 'text-[#C4A3DB] hover:text-[#FFD400] hover:bg-white/10'
                                : 'text-[#71717A] hover:text-[#18181B] hover:bg-[#EFECE6]'
                            }`}
                          >
                            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>

                    <div
                      className={`text-xs font-mono font-bold ${
                        vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
                      }`}
                    >
                      Rank #{activeTeam.rank} · {activeTeam.totalPoints} PTS
                    </div>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight">
                      {captain.name}
                    </h2>
                    <div
                      className={`text-xs sm:text-sm mt-1 ${
                        vybeMode ? 'text-[#EAD9F5]/80' : 'text-[#52525B]'
                      }`}
                    >
                      {captain.role} · {captain.employeeId || 'Emp. ID - 1810'}
                    </div>
                  </div>

                  <p
                    className={`text-sm leading-relaxed max-w-3xl ${
                      vybeMode ? 'text-[#EAD9F5]/85' : 'text-[#52525B]'
                    }`}
                  >
                    {captain.bio}
                  </p>

                  <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-2">
                    {(
                      captain.funTraits || [
                        'Dance Floor Dynamo',
                        'Team Cheerleader',
                        'Fire-Captain',
                        'Meme Maestro',
                      ]
                    ).map((trait) => (
                      <span
                        key={trait}
                        className={`px-3 py-1 rounded-full text-xs font-medium border ${
                          vybeMode
                            ? 'bg-white/[0.06] border-white/12 text-[#FFF8EC]'
                            : 'bg-[#F7F5F2] border-[#E5E0D8] text-[#18181B]'
                        }`}
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 4. SQUAD MEMBERS DIRECTORY */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-baseline gap-2.5">
                <h3 className="text-xl sm:text-2xl font-display font-extrabold">
                  Squad Members
                </h3>
                <span
                  className={`text-xs font-mono ${
                    vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                  }`}
                >
                  {filteredSquadMembers.length} members
                </span>
              </div>

              {/* Search & Sort Controls (16px font on mobile prevents iOS zoom) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="relative flex-1 sm:flex-initial sm:w-64">
                  <Search
                    className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
                      vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                    }`}
                    aria-hidden="true"
                  />
                  <label htmlFor="squad-member-search" className="sr-only">
                    Search squad member or ID
                  </label>
                  <input
                    id="squad-member-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search member or ID..."
                    className={`w-full min-h-[44px] pl-10 pr-10 py-2 rounded-full border text-base sm:text-xs transition-colors focus:outline-none ${
                      vybeMode
                        ? 'bg-white/[0.07] border-white/12 text-[#FFF8EC] placeholder:text-[#C4A3DB] focus:border-[#FFD400]'
                        : 'bg-white border-[#E5E0D8] text-[#18181B] placeholder:text-[#71717A] focus:border-[#18181B]'
                    }`}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className={`absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[32px] min-h-[32px] rounded-full flex items-center justify-center cursor-pointer ${
                        vybeMode
                          ? 'text-[#C4A3DB] hover:text-[#FFF8EC] hover:bg-white/10'
                          : 'text-[#71717A] hover:text-[#18181B] hover:bg-[#EFECE6]'
                      }`}
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={cycleSortOrder}
                  className={`min-h-[44px] px-4 py-2 rounded-full border text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                    vybeMode
                      ? 'bg-white/[0.07] border-white/12 hover:border-[#FFD400]/50 text-[#FFF8EC]'
                      : 'bg-white border-[#E5E0D8] hover:border-[#CFC8BC] text-[#18181B]'
                  }`}
                >
                  <span className="opacity-70">Sort:</span>
                  <span className="font-bold">{sortLabel}</span>
                  <ArrowUpDown className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                </button>
              </div>
            </div>

            {filteredSquadMembers.length === 0 ? (
              <div
                className={`py-12 px-4 text-center rounded-3xl studio-card space-y-3 ${
                  vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                }`}
              >
                <div>No squad members match “{searchQuery}”.</div>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                    vybeMode
                      ? 'bg-[#FFD400] text-[#1D003B]'
                      : 'bg-[#18181B] text-white'
                  }`}
                >
                  Clear search
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
                {filteredSquadMembers.map((member) => (
                  <motion.div
                    key={member.id}
                    whileHover={{ y: -2 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className="studio-card studio-card-hover rounded-2xl p-4 flex items-center gap-3.5 group"
                  >
                    <img
                      src={member.avatarUrl}
                      alt={member.name}
                      loading="lazy"
                      className={`w-13 h-13 rounded-2xl object-cover shrink-0 border ${
                        vybeMode ? 'border-white/15' : 'border-[#E5E0D8]'
                      }`}
                    />

                    <div className="min-w-0 flex-1">
                      <div className="text-sm sm:text-[15px] font-display font-bold truncate">
                        {member.name}
                      </div>
                      <div
                        className={`text-xs truncate mt-0.5 ${
                          vybeMode ? 'text-[#EAD9F5]/80' : 'text-[#52525B]'
                        }`}
                      >
                        {member.role} · {member.department}
                      </div>
                      <div
                        className={`text-[11px] font-mono mt-0.5 ${
                          vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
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

      {/* Live 6-Team All-Squads Overview Modal */}
      <AnimatePresence>
        {allSquadsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAllSquadsOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="All 6 Teams Complete Roster"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`rounded-3xl max-w-5xl w-full max-h-[90dvh] overflow-y-auto p-5 sm:p-6 border shadow-2xl ${
                vybeMode
                  ? 'bg-[#26004D] border-white/15 text-[#FFF8EC]'
                  : 'bg-white border-[#E5E0D8] text-[#18181B]'
              }`}
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2.5">
                  <Sparkles
                    className={`w-4 h-4 shrink-0 ${
                      vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base font-display font-bold">
                      VYBE 2026 — All {orderedTeams.length} Official Squads
                    </h3>
                    <p
                      className={`text-xs ${
                        vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                      }`}
                    >
                      {orderedTeams.length} Teams · {members.length} Total Members & Captains
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAllSquadsOpen(false)}
                  aria-label="Close all squads dialog"
                  className={`min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center cursor-pointer ${
                    vybeMode
                      ? 'text-[#EAD9F5] hover:bg-white/10'
                      : 'text-[#52525B] hover:bg-[#EFECE6]'
                  }`}
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {orderedTeams.map((team) => {
                  const squad = members.filter((m) => m.teamId === team.id);
                  const teamCapt = squad.find((m) => m.isCaptain);
                  const rosterList = squad.filter((m) => !m.isCaptain);

                  return (
                    <div
                      key={team.id}
                      className={`rounded-2xl p-4 border space-y-3 ${
                        vybeMode
                          ? 'bg-white/[0.05] border-white/12'
                          : 'bg-[#F7F5F2] border-[#E5E0D8]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedTeamId(team.id);
                            setAllSquadsOpen(false);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-display font-bold text-white cursor-pointer"
                          style={{
                            background: vybeMode
                              ? `linear-gradient(135deg, ${team.gradientFrom} 0%, ${team.gradientTo} 100%)`
                              : team.accentHex,
                          }}
                        >
                          <span>{team.emoji}</span>
                          <span>{team.name}</span>
                        </button>
                        <span
                          className={`text-[11px] font-mono ${
                            vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                          }`}
                        >
                          {squad.length} total
                        </span>
                      </div>

                      {teamCapt && (
                        <div
                          className={`px-3 py-2 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                            vybeMode
                              ? 'bg-[#1D003B]/70 border-[#FFD400]/30'
                              : 'bg-white border-[#E5E0D8]'
                          }`}
                        >
                          <span className="font-bold truncate">
                            {teamCapt.name}
                          </span>
                          <span
                            className={`text-[10px] font-mono uppercase font-bold shrink-0 ${
                              vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
                            }`}
                          >
                            Captain
                          </span>
                        </div>
                      )}

                      <ol className="space-y-1 text-xs">
                        {rosterList.map((m, idx) => (
                          <li
                            key={m.id}
                            className={`flex items-baseline gap-2 ${
                              vybeMode ? 'text-[#EAD9F5]/85' : 'text-[#52525B]'
                            }`}
                          >
                            <span className="font-mono text-[10px] opacity-60 w-4 shrink-0">
                              {idx + 1}.
                            </span>
                            <span className="truncate">{m.name}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
