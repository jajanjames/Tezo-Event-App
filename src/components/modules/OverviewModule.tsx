import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Calendar,
  Maximize2,
  Navigation,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { useOuting } from '../../context/OutingContext';
import {
  OUTING_META,
  THEME_DATA,
} from '../../data/initialOutingData';
import { RetreatDay } from '../../types/outing';

export const OverviewModule: React.FC = () => {
  const {
    setActiveModule,
    rankedTeams,
    members,
    schedule,
    navigateToTeamRoster,
    vybeMode,
    toggleVybeMode,
  } = useOuting();

  const [posterModalOpen, setPosterModalOpen] = useState(false);
  const [previewDay, setPreviewDay] = useState<RetreatDay>('Day 1');

  const orderedTeams = useMemo(
    () => [...rankedTeams].sort((a, b) => a.code.localeCompare(b.code)),
    [rankedTeams]
  );

  const leadingTeam = rankedTeams[0];
  const [focusedTeamId, setFocusedTeamId] = useState<string>(
    leadingTeam?.id || 'team-01'
  );

  const focusedTeam =
    rankedTeams.find((t) => t.id === focusedTeamId) || leadingTeam;
  const focusedCaptain = members.find(
    (m) => m.teamId === focusedTeam?.id && m.isCaptain
  );

  const maxTeamPoints = Math.max(
    ...rankedTeams.map((t) => t.totalPoints),
    1
  );

  const [countdown, setCountdown] = useState({
    days: 3,
    hours: 5,
    minutes: 42,
    seconds: 19,
  });

  useEffect(() => {
    const updateTimer = () => {
      const target = new Date(OUTING_META.kickoffIsoDate).getTime();
      const now = Date.now();
      const diff = Math.max(0, target - now);
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    updateTimer();
    const id = window.setInterval(updateTimer, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!posterModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPosterModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [posterModalOpen]);

  const nextActivity =
    schedule.find((s) => s.isHappeningNow) || schedule[0];
  const dayPreviewActivities = schedule.filter(
    (item) => item.day === previewDay
  );
  const leadingCaptain = members.find(
    (m) => m.teamId === leadingTeam?.id && m.isCaptain
  );

  const handleConsoleSwitchClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (e.clientX === 0 && e.clientY === 0) {
      const rect = e.currentTarget.getBoundingClientRect();
      toggleVybeMode({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
      return;
    }
    toggleVybeMode({ x: e.clientX, y: e.clientY });
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 1. COMPACT DASHBOARD HERO: LEFT STATUS + SWITCH, RIGHT FULL 16:9 BANNER */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 5 Columns: Event Header, Live Countdown & Mode Switch (Zero Landing CTAs) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div
              className={`text-xs sm:text-sm font-medium flex flex-wrap items-center gap-2 ${
                vybeMode ? 'text-[#EAD9F5]/80' : 'text-[#52525B]'
              }`}
            >
              <span>Annual Outing · VYBE 2026</span>
              <span aria-hidden="true">·</span>
              <span>{OUTING_META.datesDisplay}</span>
            </div>

            <h1
              className={`font-display font-extrabold tracking-tight leading-[1.08] ${
                vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
              }`}
              style={{
                fontSize: 'clamp(1.95rem, 1.35rem + 2.2vw, 2.85rem)',
              }}
            >
              Feel the Vibe.{' '}
              <span
                className={
                  vybeMode
                    ? 'bg-gradient-to-r from-[#FFD400] via-[#FF7A45] to-[#FF2A85] bg-clip-text text-transparent'
                    : 'text-[#5B21B6]'
                }
              >
                Live the Moment!
              </span>
            </h1>

            {/* Compact Live Countdown */}
            <div className="pt-1">
              <div
                className={`text-[11px] font-mono uppercase tracking-widest mb-2.5 ${
                  vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                }`}
              >
                Kickoff Countdown · Friday 07:30 AM
              </div>

              <div
                className="grid grid-cols-4 gap-2 sm:gap-4 select-none max-w-sm"
                aria-label="Countdown to VYBE 2026 kickoff"
              >
                {[
                  { label: 'Days', val: countdown.days },
                  { label: 'Hours', val: countdown.hours },
                  { label: 'Mins', val: countdown.minutes },
                  { label: 'Secs', val: countdown.seconds, isAccent: true },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className={`rounded-2xl px-2.5 py-2.5 border text-center ${
                      vybeMode
                        ? 'bg-white/[0.06] border-white/10'
                        : 'bg-white border-[#E5E0D8]'
                    }`}
                  >
                    <div
                      className={`text-2xl sm:text-3xl font-mono font-extrabold tabular-nums tracking-tight leading-none ${
                        unit.isAccent
                          ? vybeMode
                            ? 'text-[#FFD400]'
                            : 'text-[#5B21B6]'
                          : vybeMode
                          ? 'text-[#FFF8EC]'
                          : 'text-[#18181B]'
                      }`}
                    >
                      {String(unit.val).padStart(2, '0')}
                    </div>
                    <div
                      className={`text-[10px] font-mono uppercase tracking-wider mt-1 ${
                        unit.isAccent
                          ? vybeMode
                            ? 'text-[#FFD400]'
                            : 'text-[#5B21B6]'
                          : vybeMode
                          ? 'text-[#C4A3DB]'
                          : 'text-[#71717A]'
                      }`}
                    >
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Poster-Inspired Tactile 3D Lever Console */}
          <motion.button
            type="button"
            onClick={handleConsoleSwitchClick}
            whileHover={{ scale: 1.01, y: -1 }}
            whileTap={{ scale: 0.985 }}
            aria-pressed={vybeMode}
            aria-label="Flip the switch between Work Mode and VYBE Mode"
            className="relative w-full group cursor-pointer focus:outline-none select-none"
          >
            {vybeMode && (
              <div
                className="pointer-events-none absolute -bottom-4 inset-x-8 h-10 rounded-full blur-2xl opacity-85 transition-opacity duration-500"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,212,0,0.68) 0%, rgba(230,30,122,0.5) 60%, transparent 100%)',
                }}
              />
            )}

            <AnimatePresence>
              {vybeMode && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.7, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.7, y: 6 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 flex items-end gap-2 z-20"
                  aria-hidden="true"
                >
                  <span className="w-1 h-3 rounded-full bg-[#FFD400] -rotate-24" />
                  <span className="w-1 h-4 rounded-full bg-[#FFD400]" />
                  <span className="w-1 h-3 rounded-full bg-[#FFD400] rotate-24" />
                </motion.div>
              )}
            </AnimatePresence>

            <div
              className="relative rounded-3xl p-4 sm:p-5 border transition-all duration-500 overflow-hidden"
              style={{
                background: vybeMode
                  ? 'linear-gradient(105deg, #3D1C59 0%, #5B135E 48%, #B8125D 82%, #D91E6E 100%)'
                  : '#FFFFFF',
                borderColor: vybeMode
                  ? 'rgba(255, 212, 0, 0.35)'
                  : '#E5E0D8',
                boxShadow: vybeMode
                  ? '0 18px 36px -14px rgba(14, 0, 32, 0.8), inset 0 2px 1px rgba(255, 255, 255, 0.22), 0 -4px 0 0 #21033A inset'
                  : '0 8px 22px -12px rgba(15, 12, 20, 0.1), inset 0 -3px 0 0 #E5E0D8',
              }}
            >
              <div className="relative z-10 grid grid-cols-3 items-center gap-2">
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`text-xs font-display font-black uppercase leading-tight tracking-wide transition-colors ${
                      !vybeMode ? 'text-[#18181B]' : 'text-[#EAD9F5]/80'
                    }`}
                  >
                    <div>WORK</div>
                    <div>MODE</div>
                  </div>
                  <div
                    className={`mt-2 px-3 py-0.5 rounded-lg text-xs font-display font-black uppercase tracking-wider transition-all ${
                      !vybeMode
                        ? 'bg-[#18181B] text-white shadow-sm'
                        : 'bg-[#A58FB8]/75 text-[#24063E]'
                    }`}
                  >
                    OFF
                  </div>
                </div>

                <div className="relative flex flex-col items-center justify-center py-1">
                  <div
                    className={`w-16 h-16 sm:w-18 sm:h-18 rounded-full flex items-center justify-center relative transition-all duration-500 ${
                      vybeMode
                        ? 'shadow-[0_0_22px_rgba(255,212,0,0.65)]'
                        : 'shadow-inner border border-[#E5E0D8]'
                    }`}
                    style={{
                      background: vybeMode
                        ? 'radial-gradient(circle, #18022E 45%, #701C6B 72%, #FFD400 100%)'
                        : '#EFECE6',
                    }}
                  >
                    <div
                      className={`w-10 h-10 rounded-full border-2 shadow-inner ${
                        vybeMode
                          ? 'bg-[#130126] border-[#C4A3DB]/40'
                          : 'bg-[#D6D0C5] border-white'
                      }`}
                    />

                    <motion.div
                      initial={false}
                      animate={{
                        rotate: vybeMode ? 26 : -26,
                        x: vybeMode ? 6 : -6,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 340,
                        damping: 20,
                      }}
                      style={{ transformOrigin: 'bottom center' }}
                      className="absolute bottom-6 w-4.5 sm:w-5 h-13 sm:h-14 rounded-full shadow-xl flex flex-col items-center justify-start p-0.5"
                    >
                      <div
                        className="w-full h-full rounded-full relative overflow-hidden"
                        style={{
                          background: vybeMode
                            ? 'linear-gradient(90deg, #9B063B 0%, #FF245B 50%, #FFA800 100%)'
                            : '#52525B',
                          boxShadow:
                            '0 6px 14px rgba(0,0,0,0.35), inset 0 1px 2px rgba(255,255,255,0.55)',
                        }}
                      >
                        <div
                          className={`w-full h-3 rounded-full border-b border-white/40 ${
                            vybeMode
                              ? 'bg-gradient-to-b from-[#FF85A1] to-[#FF245B]'
                              : 'bg-[#71717A]'
                          }`}
                        />
                      </div>
                    </motion.div>
                  </div>

                  <div
                    className={`mt-1.5 text-[10px] font-mono font-bold uppercase tracking-widest transition-colors ${
                      vybeMode ? 'text-[#FFD400]' : 'text-[#E61E7A]'
                    }`}
                  >
                    {vybeMode ? '⟳ Flip Mode' : '⟲ Try VYBE Mode'}
                  </div>
                </div>

                <div className="flex flex-col items-center text-center">
                  <div
                    className={`text-xs font-display font-black uppercase leading-tight tracking-wide transition-colors ${
                      vybeMode ? 'text-[#FFD400]' : 'text-[#71717A]'
                    }`}
                  >
                    <div>VYBE</div>
                    <div>MODE</div>
                  </div>
                  <div
                    className={`mt-2 px-3.5 py-0.5 rounded-lg text-xs font-display font-black uppercase tracking-wider transition-all ${
                      vybeMode
                        ? 'bg-[#FFD400] text-[#1D003B] shadow-[0_0_20px_rgba(255,212,0,0.8)] scale-105'
                        : 'bg-[#EFECE6] text-[#71717A]'
                    }`}
                  >
                    ON
                  </div>
                </div>
              </div>
            </div>
          </motion.button>
        </div>

        {/* Right 7 Columns: Exact 16:9 Uncropped Official Poster Card */}
        <div className="lg:col-span-7 flex flex-col">
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            className="rounded-3xl overflow-hidden studio-card flex-1 flex flex-col justify-between"
          >
            <button
              type="button"
              onClick={() => setPosterModalOpen(true)}
              aria-label="Expand official VYBE 2026 artwork"
              className="relative block w-full text-left cursor-pointer group flex-1"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#280054]">
                <img
                  src={OUTING_META.officialPosterUrl}
                  alt="VYBE 2026 — Feel the Vibe. Live the Moment!"
                  className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              </div>

              <div
                className={`px-4 sm:px-5 py-3 border-t flex flex-wrap items-center justify-between gap-3 ${
                  vybeMode
                    ? 'bg-[#26024A]/90 border-white/10 text-[#FFF8EC]'
                    : 'bg-white border-[#E5E0D8] text-[#18181B]'
                }`}
              >
                <div className="text-xs sm:text-sm font-medium truncate">
                  {OUTING_META.venueName} · {orderedTeams.length} Competing Teams
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border shrink-0 transition-colors ${
                    vybeMode
                      ? 'bg-white/[0.08] border-white/15 text-[#FFD400]'
                      : 'bg-[#F7F5F2] border-[#E5E0D8] text-[#18181B]'
                  }`}
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Expand</span>
                </span>
              </div>
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. BENTO GRID: POINTS RACE + KEY METRICS */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 7 Columns: 6-Team Points Race */}
        <div className="lg:col-span-7 studio-card studio-card-hover rounded-3xl p-5 sm:p-8 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div
                className={`text-xs font-medium ${
                  vybeMode ? 'text-[#EAD9F5]/80' : 'text-[#52525B]'
                }`}
              >
                Live Standings · {orderedTeams.length} Squads
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-extrabold mt-1">
                Championship Points Race
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setActiveModule('leaderboard')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-semibold border inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0 ${
                vybeMode
                  ? 'bg-white/[0.08] border-white/12 hover:border-[#FFD400]/50 text-[#FFD400]'
                  : 'bg-[#F7F5F2] border-[#E5E0D8] hover:border-[#CFC8BC] text-[#18181B]'
              }`}
            >
              <span>Full Podium</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile (< sm): Clean Full-Name Horizontal Race Bars */}
          <div className="mt-6 space-y-2.5 sm:hidden">
            {orderedTeams.map((team) => {
              const isSelected = focusedTeam?.id === team.id;
              const widthPct = Math.max(
                18,
                Math.round((team.totalPoints / maxTeamPoints) * 100)
              );

              return (
                <button
                  key={team.id}
                  type="button"
                  onClick={() => {
                    setFocusedTeamId(team.id);
                    navigateToTeamRoster(team.id);
                  }}
                  className={`w-full min-h-[48px] p-2.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                    vybeMode
                      ? 'bg-[#210042]/75 border-white/10 hover:border-[#FFD400]/40'
                      : 'bg-[#F7F5F2] border-[#E5E0D8] hover:border-[#CFC8BC]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold mb-1.5">
                    <span className="flex items-center gap-1.5 truncate">
                      <span>{team.emoji}</span>
                      <span className="truncate">{team.name}</span>
                    </span>
                    <span
                      className={`font-mono font-bold tabular-nums shrink-0 ${
                        isSelected
                          ? vybeMode
                            ? 'text-[#FFD400]'
                            : 'text-[#5B21B6]'
                          : ''
                      }`}
                    >
                      {team.totalPoints} PTS
                    </span>
                  </div>
                  <div
                    className={`w-full h-2.5 rounded-full overflow-hidden ${
                      vybeMode ? 'bg-white/10' : 'bg-[#E5E0D8]'
                    }`}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${widthPct}%`,
                        background: vybeMode
                          ? `linear-gradient(90deg, ${team.gradientFrom} 0%, ${team.gradientTo} 100%)`
                          : team.accentHex,
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Tablet/Desktop (sm+): Interactive 6-Team Vertical Pillars */}
          <div className="hidden sm:block mt-7">
            <div className="grid grid-cols-6 gap-3.5 items-end h-44">
              {orderedTeams.map((team) => {
                const isSelected = focusedTeam?.id === team.id;
                const heightPct = Math.max(
                  28,
                  Math.round((team.totalPoints / maxTeamPoints) * 100)
                );

                return (
                  <button
                    key={team.id}
                    type="button"
                    onMouseEnter={() => setFocusedTeamId(team.id)}
                    onClick={() => {
                      setFocusedTeamId(team.id);
                      navigateToTeamRoster(team.id);
                    }}
                    className="group h-full flex flex-col items-center justify-end gap-2 cursor-pointer"
                  >
                    <span
                      className={`text-xs font-mono font-bold tabular-nums transition-colors ${
                        isSelected
                          ? vybeMode
                            ? 'text-[#FFD400]'
                            : 'text-[#18181B]'
                          : vybeMode
                          ? 'text-[#C4A3DB] group-hover:text-[#FFF8EC]'
                          : 'text-[#71717A] group-hover:text-[#18181B]'
                      }`}
                    >
                      {team.totalPoints}
                    </span>

                    <div
                      className={`w-full rounded-2xl overflow-hidden flex items-end p-1 h-full border transition-colors ${
                        vybeMode
                          ? 'bg-white/[0.04] border-white/[0.08]'
                          : 'bg-[#F7F5F2] border-[#E5E0D8]'
                      }`}
                    >
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${heightPct}%` }}
                        transition={{
                          type: 'spring',
                          stiffness: 160,
                          damping: 22,
                        }}
                        className="w-full rounded-xl transition-transform duration-300 group-hover:scale-[1.03]"
                        style={{
                          background: vybeMode
                            ? isSelected
                              ? 'linear-gradient(180deg, #FFD400 0%, #FF6B3D 52%, #E61E7A 100%)'
                              : 'linear-gradient(180deg, rgba(230,30,122,0.58) 0%, rgba(91,4,122,0.48) 100%)'
                            : isSelected
                            ? team.accentHex
                            : '#CFC8BC',
                        }}
                      />
                    </div>

                    <span
                      title={team.name}
                      className={`text-[11px] font-semibold truncate w-full text-center ${
                        isSelected
                          ? vybeMode
                            ? 'text-[#FFF8EC]'
                            : 'text-[#18181B]'
                          : vybeMode
                          ? 'text-[#C4A3DB]'
                          : 'text-[#71717A]'
                      }`}
                    >
                      {team.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Focused Squad Footer Bar */}
          {focusedTeam && (
            <button
              type="button"
              onClick={() => navigateToTeamRoster(focusedTeam.id)}
              className={`mt-5 pt-4 border-t w-full flex flex-wrap items-center justify-between gap-2 text-xs text-left cursor-pointer ${
                vybeMode ? 'border-white/10' : 'border-[#E5E0D8]'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-base">{focusedTeam.emoji}</span>
                <span className="font-bold truncate">{focusedTeam.name}</span>
                <span
                  className={`truncate ${
                    vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                  }`}
                >
                  · Capt. {focusedCaptain?.name}
                </span>
              </div>
              <span
                className={`font-mono font-bold shrink-0 ${
                  vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
                }`}
              >
                Rank #{focusedTeam.rank} · {focusedTeam.totalPoints} PTS →
              </span>
            </button>
          )}
        </div>

        {/* Right 5 Columns: 4 Metric Tiles */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {[
            {
              label: 'Leading Squad',
              value: leadingTeam?.name || 'Kiraak Crew',
              sub: `${leadingTeam?.totalPoints} PTS · ${
                leadingCaptain?.name.split(' ')[0]
              }`,
              icon: Trophy,
              accent: vybeMode ? '#FFD400' : '#B45309',
              onClick: () =>
                leadingTeam && navigateToTeamRoster(leadingTeam.id),
            },
            {
              label: 'Competing Teams',
              value: `${orderedTeams.length} Squads`,
              sub: `${members.length} Members & Captains`,
              icon: Users,
              accent: vybeMode ? '#FF2A85' : '#C81E52',
              onClick: () => setActiveModule('teams'),
            },
            {
              label: 'Up Next Session',
              value: nextActivity?.startTime || '01:30 PM',
              sub: nextActivity?.title || 'Opening Ceremony',
              icon: Calendar,
              accent: vybeMode ? '#FF8A3D' : '#5B21B6',
              onClick: () => setActiveModule('schedule'),
            },
            {
              label: 'Alpine Destination',
              value: '118 km',
              sub: '2h 15m Express Charter',
              icon: Navigation,
              accent: vybeMode ? '#FFD400' : '#047857',
              onClick: () => setActiveModule('destination'),
            },
          ].map((tile) => {
            const Icon = tile.icon;
            return (
              <motion.button
                key={tile.label}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                onClick={tile.onClick}
                className="studio-card studio-card-hover rounded-3xl p-5 sm:p-6 text-left flex flex-col justify-between cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-medium ${
                      vybeMode ? 'text-[#EAD9F5]/80' : 'text-[#52525B]'
                    }`}
                  >
                    {tile.label}
                  </span>
                  <Icon
                    className="w-4 h-4 shrink-0"
                    style={{ color: tile.accent }}
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-5 sm:mt-7">
                  <div className="text-xl sm:text-2xl font-display font-extrabold tracking-tight tabular-nums">
                    {tile.value}
                  </div>
                  <div
                    className={`text-xs mt-1.5 truncate ${
                      vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                    }`}
                  >
                    {tile.sub}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* 3. THREE-DAY SCHEDULE SECTION */}
      <section className="studio-card rounded-3xl p-5 sm:p-7 flex flex-col justify-between space-y-5">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <div
                className={`text-xs font-medium ${
                  vybeMode ? 'text-[#EAD9F5]/80' : 'text-[#52525B]'
                }`}
              >
                Dec 04 – Dec 06, 2026
              </div>
              <h2 className="text-lg sm:text-xl font-display font-bold mt-0.5">
                Three-Day Schedule
              </h2>
            </div>

            <div
              className={`grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 rounded-2xl border w-full sm:w-auto ${
                vybeMode
                  ? 'bg-white/[0.06] border-white/10'
                  : 'bg-[#F7F5F2] border-[#E5E0D8]'
              }`}
            >
              {(['Day 1', 'Day 2', 'Day 3'] as RetreatDay[]).map((day) => {
                const active = previewDay === day;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setPreviewDay(day)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? vybeMode
                          ? 'bg-gradient-to-r from-[#E61E7A] via-[#FF5E4D] to-[#FFA800] text-white font-bold shadow-sm'
                          : 'bg-[#18181B] text-white'
                        : vybeMode
                        ? 'text-[#EAD9F5]/80 hover:text-[#FFF8EC]'
                        : 'text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            {dayPreviewActivities.slice(0, 4).map((act) => (
              <button
                key={act.id}
                type="button"
                onClick={() => setActiveModule('schedule')}
                className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 cursor-pointer transition-colors ${
                  vybeMode
                    ? 'bg-white/[0.04] border-white/[0.08] hover:bg-white/[0.08] hover:border-[#FFD400]/30'
                    : 'bg-[#F7F5F2] border-[#E5E0D8] hover:border-[#CFC8BC]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0">
                  <span
                    className={`text-xs font-mono shrink-0 ${
                      vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
                    }`}
                  >
                    {act.startTime}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold">{act.title}</div>
                    <div
                      className={`text-xs mt-0.5 ${
                        vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                      }`}
                    >
                      {act.location} · {act.category}
                    </div>
                  </div>
                </div>

                {act.pointsAvailable && (
                  <span
                    className={`text-xs font-mono font-bold shrink-0 ${
                      vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
                    }`}
                  >
                    +{act.pointsAvailable} PTS
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className={vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'}>
            {dayPreviewActivities.length} sessions scheduled on {previewDay}
          </span>
          <button
            type="button"
            onClick={() => setActiveModule('schedule')}
            className={`min-h-[36px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
              vybeMode
                ? 'text-[#FFD400] hover:text-[#FFF8EC]'
                : 'text-[#18181B] hover:text-[#5B21B6]'
            }`}
          >
            <span>Full itinerary</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Full-Screen Official Poster Modal */}
      <AnimatePresence>
        {posterModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPosterModalOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Official VYBE 2026 Artwork"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`rounded-3xl max-w-4xl w-full max-h-[90dvh] overflow-y-auto p-4 sm:p-5 border shadow-2xl ${
                vybeMode
                  ? 'bg-[#26004D] border-white/15 text-[#FFF8EC]'
                  : 'bg-white border-[#E5E0D8] text-[#18181B]'
              }`}
            >
              <div className="flex items-center justify-between gap-3 mb-3 px-1">
                <div>
                  <h3 className="text-sm font-bold">
                    VYBE 2026 — Official Annual Outing Artwork
                  </h3>
                  <p
                    className={`text-xs ${
                      vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                    }`}
                  >
                    {THEME_DATA.tagline}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPosterModalOpen(false)}
                  aria-label="Close artwork dialog"
                  className={`min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center cursor-pointer ${
                    vybeMode
                      ? 'text-[#EAD9F5] hover:bg-white/10'
                      : 'text-[#52525B] hover:bg-[#EFECE6]'
                  }`}
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <img
                src={OUTING_META.officialPosterUrl}
                alt="VYBE 2026 Official Poster"
                className="w-full rounded-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
