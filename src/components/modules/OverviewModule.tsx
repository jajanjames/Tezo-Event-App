import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Calendar,
  Maximize2,
  Navigation,
  Shield,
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
      if (diff > 0) {
        setCountdown({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    };
    updateTimer();
    const id = window.setInterval(updateTimer, 1000);
    return () => window.clearInterval(id);
  }, []);

  const nextActivity =
    schedule.find((s) => s.isHappeningNow) || schedule[0];
  const dayPreviewActivities = schedule.filter(
    (item) => item.day === previewDay
  );
  const leadingCaptain = members.find(
    (m) => m.teamId === leadingTeam?.id && m.isCaptain
  );

  return (
    <div className="space-y-8">
      {/* 1. MINIMAL HERO STAGE + INTERACTIVE WORK MODE / VYBE MODE LEVER SWITCH */}
      <section className="pt-2 pb-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left 7 Columns: Clean Minimal Editorial Title + Unboxed Live Countdown */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <div
              className={`text-xs sm:text-sm font-medium flex flex-wrap items-center gap-2 ${
                vybeMode ? 'text-purple-200/75' : 'text-zinc-500'
              }`}
            >
              <span>Annual Outing · VYBE 2026</span>
              <span aria-hidden="true">·</span>
              <span>{OUTING_META.datesDisplay}</span>
            </div>

            <h1
              className={`text-4xl sm:text-6xl font-display font-extrabold tracking-tight leading-[1.05] ${
                vybeMode ? 'text-[#fff8ec]' : 'text-zinc-950'
              }`}
              style={{ textWrap: 'balance' }}
            >
              Feel the Vibe.{' '}
              <span
                className={
                  vybeMode
                    ? 'bg-gradient-to-r from-[#ffd600] via-[#ff1493] to-[#ffd600] bg-clip-text text-transparent'
                    : 'text-[#6D28D9]'
                }
              >
                Live the Moment!
              </span>
            </h1>
          </div>

          {/* Unboxed Minimal Live Countdown Row (No Heavy Boxes, Responsive 4-Column Grid on Mobile) */}
          <div className="pt-1">
            <div
              className={`text-[11px] font-mono uppercase tracking-widest mb-2.5 ${
                vybeMode ? 'text-purple-300/70' : 'text-zinc-400'
              }`}
            >
              Countdown to Kickoff · Friday 07:30 AM
            </div>

            <div
              className="grid grid-cols-4 sm:inline-flex sm:items-baseline gap-3 sm:gap-7 select-none"
              aria-label="Countdown to VYBE 2026 kickoff"
            >
              {[
                { label: 'Days', val: countdown.days },
                { label: 'Hours', val: countdown.hours },
                { label: 'Minutes', val: countdown.minutes },
                { label: 'Seconds', val: countdown.seconds, isGold: true },
              ].map((unit, idx) => (
                <React.Fragment key={unit.label}>
                  <div className="flex flex-col">
                    <span
                      className={`text-3xl sm:text-5xl font-mono font-extrabold tabular-nums tracking-tight leading-none ${
                        unit.isGold
                          ? vybeMode
                            ? 'text-[#ffd600] drop-shadow-[0_0_20px_rgba(255,214,0,0.45)]'
                            : 'text-[#6D28D9]'
                          : vybeMode
                          ? 'text-[#fff8ec]'
                          : 'text-zinc-950'
                      }`}
                    >
                      {String(unit.val).padStart(2, '0')}
                    </span>
                    <span
                      className={`text-[10px] sm:text-xs font-mono uppercase tracking-wider mt-1.5 ${
                        unit.isGold
                          ? vybeMode
                            ? 'text-[#ffd600]'
                            : 'text-[#6D28D9]'
                          : vybeMode
                          ? 'text-purple-300/60'
                          : 'text-zinc-400'
                      }`}
                    >
                      {unit.label}
                    </span>
                  </div>

                  {idx < 3 && (
                    <span
                      className={`hidden sm:inline-block text-3xl font-mono font-light -translate-y-4 ${
                        vybeMode ? 'text-[#ff1493]/50' : 'text-zinc-300'
                      }`}
                      aria-hidden="true"
                    >
                      :
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Clean Action Strip */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveModule('teams')}
              className={`px-6 py-3 rounded-full font-display font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                vybeMode
                  ? 'bg-[#ffd600] text-[#16002c] shadow-[0_10px_28px_-6px_rgba(255,214,0,0.45)] hover:bg-[#ffe142]'
                  : 'bg-zinc-950 text-white hover:bg-[#5B21B6]'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Explore 8 Teams</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveModule('leaderboard')}
              className={`px-6 py-3 rounded-full font-display font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                vybeMode
                  ? 'bg-white/[0.08] hover:bg-white/[0.14] text-white'
                  : 'bg-white hover:bg-zinc-100 text-zinc-900 shadow-2xs'
              }`}
            >
              <Trophy className="w-4 h-4 text-[#ffd600]" />
              <span>Leaderboard Podium</span>
            </motion.button>
          </div>
        </div>

        {/* Right 5 Columns: Creative Interactive Tactile Lever Switch Console (Modeled directly from final_1x_adb824ac.png) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <motion.button
            type="button"
            onClick={toggleVybeMode}
            whileHover={{ scale: 1.015, y: -2 }}
            whileTap={{ scale: 0.985 }}
            aria-pressed={vybeMode}
            aria-label="Flip the switch between Work Mode and VYBE Mode"
            className="relative w-full max-w-[400px] group cursor-pointer focus:outline-none select-none"
          >
            {/* Under-Console Horizon Glow matching the poster */}
            <div
              className={`pointer-events-none absolute -bottom-5 inset-x-8 h-12 rounded-full blur-2xl transition-opacity duration-500 ${
                vybeMode ? 'opacity-90' : 'opacity-35'
              }`}
              style={{
                background:
                  'radial-gradient(circle, rgba(255,180,0,0.65) 0%, rgba(255,20,147,0.45) 60%, transparent 100%)',
              }}
            />

            {/* 3D Console Deck Plate */}
            <div
              className="relative rounded-3xl p-6 sm:p-7 border transition-all duration-500 overflow-hidden"
              style={{
                background: vybeMode
                  ? 'linear-gradient(135deg, #2d124d 0%, #4a0e4e 50%, #6b094c 100%)'
                  : 'linear-gradient(135deg, #27272a 0%, #3f3f46 100%)',
                borderColor: vybeMode
                  ? 'rgba(255, 20, 147, 0.45)'
                  : 'rgba(255, 255, 255, 0.15)',
                boxShadow: vybeMode
                  ? '0 22px 45px -15px rgba(0, 0, 0, 0.75), inset 0 2px 1px rgba(255, 255, 255, 0.18), 0 -4px 0 0 #1b0530 inset'
                  : '0 18px 36px -15px rgba(0, 0, 0, 0.35), inset 0 2px 1px rgba(255, 255, 255, 0.15)',
              }}
            >
              {/* 4 Corner Console Rivets */}
              <span className="absolute top-3.5 left-4 w-2 h-2 rounded-full bg-white/25 shadow-inner" />
              <span className="absolute top-3.5 right-4 w-2 h-2 rounded-full bg-white/25 shadow-inner" />
              <span className="absolute bottom-3.5 left-4 w-2 h-2 rounded-full bg-white/25 shadow-inner" />
              <span className="absolute bottom-3.5 right-4 w-2 h-2 rounded-full bg-white/25 shadow-inner" />

              <div className="relative z-10 grid grid-cols-3 items-center gap-2">
                {/* Left Side: WORK MODE [OFF] */}
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`text-xs sm:text-sm font-display font-black uppercase leading-tight tracking-wide transition-colors ${
                      !vybeMode ? 'text-white' : 'text-[#e2d4ec]/80'
                    }`}
                  >
                    <div>WORK</div>
                    <div>MODE</div>
                  </div>
                  <div
                    className={`mt-2.5 px-3.5 py-1 rounded-lg text-xs sm:text-sm font-display font-black uppercase tracking-wider transition-all ${
                      !vybeMode
                        ? 'bg-white text-zinc-950 shadow-[0_0_16px_rgba(255,255,255,0.6)]'
                        : 'bg-[#9b7aa8]/75 text-[#22063b]'
                    }`}
                  >
                    OFF
                  </div>
                </div>

                {/* Center: 3D Pivoting Red-Gold Lever in Glowing Socket */}
                <div className="relative flex flex-col items-center justify-center py-2">
                  {/* Glowing Ring Around Socket */}
                  <div
                    className={`w-20 h-20 sm:w-22 sm:h-22 rounded-full flex items-center justify-center relative transition-all duration-500 ${
                      vybeMode
                        ? 'shadow-[0_0_26px_rgba(255,166,0,0.55)]'
                        : 'shadow-inner'
                    }`}
                    style={{
                      background:
                        'radial-gradient(circle, #19032e 45%, #5c2778 72%, #ffb700 100%)',
                    }}
                  >
                    <div className="w-12 h-12 rounded-full bg-[#120124] border-2 border-[#9b7aa8]/40 shadow-inner" />

                    {/* Animated 3D Lever Arm */}
                    <motion.div
                      initial={false}
                      animate={{
                        rotate: vybeMode ? 26 : -26,
                        x: vybeMode ? 8 : -8,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 340,
                        damping: 20,
                      }}
                      style={{ transformOrigin: 'bottom center' }}
                      className="absolute bottom-8 w-5 sm:w-6 h-16 sm:h-18 rounded-full shadow-xl flex flex-col items-center justify-start p-0.5"
                    >
                      {/* Red-Orange Metallic Cylinder Body */}
                      <div
                        className="w-full h-full rounded-full relative overflow-hidden"
                        style={{
                          background:
                            'linear-gradient(90deg, #8a0030 0%, #ff1e56 48%, #ff9900 100%)',
                          boxShadow:
                            '0 6px 14px rgba(0,0,0,0.5), inset 0 1px 2px rgba(255,255,255,0.6)',
                        }}
                      >
                        {/* Top Specular Cap */}
                        <div className="w-full h-3.5 rounded-full bg-gradient-to-b from-[#ff7597] to-[#ff1e56] border-b border-white/40" />
                      </div>
                    </motion.div>
                  </div>

                  {/* Curved Golden Arrow Indicator Underneath Socket */}
                  <div
                    className={`mt-2 text-[10px] font-mono font-bold uppercase tracking-widest transition-colors ${
                      vybeMode ? 'text-[#ffd600]' : 'text-zinc-300'
                    }`}
                  >
                    {vybeMode ? '⟳ Click to Flip' : '⟲ Click to Flip'}
                  </div>
                </div>

                {/* Right Side: VYBE MODE [ON] */}
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`text-xs sm:text-sm font-display font-black uppercase leading-tight tracking-wide transition-colors ${
                      vybeMode ? 'text-[#ffd600]' : 'text-zinc-400'
                    }`}
                  >
                    <div>VYBE</div>
                    <div>MODE</div>
                  </div>
                  <div
                    className={`mt-2.5 px-4 py-1 rounded-lg text-xs sm:text-sm font-display font-black uppercase tracking-wider transition-all ${
                      vybeMode
                        ? 'bg-[#ffd600] text-[#240046] shadow-[0_0_22px_rgba(255,214,0,0.75)] scale-105'
                        : 'bg-zinc-700 text-zinc-400'
                    }`}
                  >
                    ON
                  </div>
                </div>
              </div>
            </div>
          </motion.button>
        </div>
      </section>

      {/* 2. OFFICIAL VYBE 2026 KEY ART BANNER SHOWCASE (Clean Minimal Frame) */}
      <motion.section
        whileHover={{ y: -3 }}
        transition={{ type: 'spring', stiffness: 300, damping: 26 }}
        onClick={() => setPosterModalOpen(true)}
        className="relative rounded-3xl overflow-hidden cursor-pointer group studio-card"
      >
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-[#1a0033]">
          <img
            src={OUTING_META.officialPosterUrl}
            alt="VYBE 2026 — Feel the Vibe. Live the Moment!"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120024]/70 via-transparent to-transparent" />

          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 text-white">
            <div className="text-xs sm:text-sm font-medium text-white/90">
              {OUTING_META.venueName} · {OUTING_META.totalTeams} Competing
              Teams
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-black/50 hover:bg-black/75 backdrop-blur-md text-xs font-semibold inline-flex items-center gap-1.5 transition-colors">
              <Maximize2 className="w-3.5 h-3.5 text-[#ffd600]" />
              <span>Expand Artwork</span>
            </span>
          </div>
        </div>
      </motion.section>

      {/* 3. MINIMAL BORDERLESS BENTO GRID WITH 3D HOVER TILT */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 7 Columns: Minimal 8-Team Points Race */}
        <div className="lg:col-span-7 studio-card studio-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div
                className={`text-xs font-medium ${
                  vybeMode ? 'text-purple-200/70' : 'text-zinc-500'
                }`}
              >
                Live Standings · 8 Squads
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-extrabold mt-1">
                Championship Points Race
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setActiveModule('leaderboard')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                vybeMode
                  ? 'bg-white/[0.07] hover:bg-white/[0.14] text-[#ffd600]'
                  : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900'
              }`}
            >
              <span>Full Podium</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Interactive 8-Team Vertical Pillars */}
          <div className="mt-7">
            <div className="grid grid-cols-8 gap-2 sm:gap-3.5 items-end h-40 sm:h-44">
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
                    className="group h-full flex flex-col items-center justify-end gap-2 cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`text-[10.5px] sm:text-xs font-mono font-bold tabular-nums transition-colors ${
                        isSelected
                          ? vybeMode
                            ? 'text-[#ffd600]'
                            : 'text-zinc-950'
                          : vybeMode
                          ? 'text-purple-300/55 group-hover:text-white'
                          : 'text-zinc-400 group-hover:text-zinc-900'
                      }`}
                    >
                      {team.totalPoints}
                    </span>

                    <div
                      className={`w-full rounded-2xl overflow-hidden flex items-end p-1 h-full transition-colors ${
                        vybeMode ? 'bg-white/[0.035]' : 'bg-zinc-100'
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
                          background: isSelected
                            ? 'linear-gradient(180deg, #ffd600 0%, #ff1493 100%)'
                            : vybeMode
                            ? 'linear-gradient(180deg, rgba(255,20,147,0.55) 0%, rgba(110,7,158,0.45) 100%)'
                            : 'linear-gradient(180deg, #c4b5fd 0%, #7c3aed 100%)',
                        }}
                      />
                    </div>

                    <span
                      className={`text-[10.5px] sm:text-xs font-mono font-semibold ${
                        isSelected
                          ? vybeMode
                            ? 'text-white'
                            : 'text-zinc-950'
                          : vybeMode
                          ? 'text-purple-300/60'
                          : 'text-zinc-400'
                      }`}
                    >
                      T0{team.code.replace('TEAM 0', '')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Focused Squad Footer Bar */}
          {focusedTeam && (
            <div
              onClick={() => navigateToTeamRoster(focusedTeam.id)}
              className={`mt-5 pt-4 border-t flex items-center justify-between gap-3 text-xs cursor-pointer ${
                vybeMode ? 'border-white/[0.07]' : 'border-zinc-100'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <span className="text-base">{focusedTeam.emoji}</span>
                <span className="font-bold">{focusedTeam.name}</span>
                <span
                  className={
                    vybeMode ? 'text-purple-300/65' : 'text-zinc-500'
                  }
                >
                  · Capt. {focusedCaptain?.name}
                </span>
              </div>
              <span
                className={`font-mono font-bold shrink-0 ${
                  vybeMode ? 'text-[#ffd600]' : 'text-[#6D28D9]'
                }`}
              >
                Rank #{focusedTeam.rank} · {focusedTeam.totalPoints} PTS →
              </span>
            </div>
          )}
        </div>

        {/* Right 5 Columns: 4 Minimal 3D-Hover Metric Tiles */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {[
            {
              label: 'Leading Squad',
              value: leadingTeam?.name || 'Team 01',
              sub: `${leadingTeam?.totalPoints} PTS · ${
                leadingCaptain?.name.split(' ')[0]
              }`,
              icon: Trophy,
              accent: '#ffd600',
              onClick: () =>
                leadingTeam && navigateToTeamRoster(leadingTeam.id),
            },
            {
              label: 'Competing Teams',
              value: `${OUTING_META.totalTeams} Squads`,
              sub: `${OUTING_META.totalAttendees} Members & Captains`,
              icon: Users,
              accent: '#ff1493',
              onClick: () => setActiveModule('teams'),
            },
            {
              label: 'Up Next Session',
              value: nextActivity?.startTime || '01:30 PM',
              sub: nextActivity?.title || 'Opening Ceremony',
              icon: Calendar,
              accent: '#b166ff',
              onClick: () => setActiveModule('schedule'),
            },
            {
              label: 'Alpine Destination',
              value: '118 km',
              sub: '2h 15m Express Charter',
              icon: Navigation,
              accent: '#ffd600',
              onClick: () => setActiveModule('destination'),
            },
          ].map((tile) => {
            const Icon = tile.icon;
            return (
              <motion.button
                key={tile.label}
                type="button"
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                onClick={tile.onClick}
                className="studio-card studio-card-hover rounded-3xl p-6 text-left flex flex-col justify-between cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-medium ${
                      vybeMode ? 'text-purple-200/70' : 'text-zinc-500'
                    }`}
                  >
                    {tile.label}
                  </span>
                  <Icon
                    className="w-4 h-4 transition-transform group-hover:scale-110"
                    style={{ color: tile.accent }}
                  />
                </div>

                <div className="mt-7">
                  <div className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight tabular-nums">
                    {tile.value}
                  </div>
                  <div
                    className={`text-xs mt-1.5 truncate ${
                      vybeMode ? 'text-purple-200/70' : 'text-zinc-500'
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

      {/* 4. THREE-DAY SCHEDULE SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-12 studio-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <div
                  className={`text-xs font-medium ${
                    vybeMode ? 'text-purple-200/70' : 'text-zinc-500'
                  }`}
                >
                  Dec 04 – Dec 06, 2026
                </div>
                <h2 className="text-lg sm:text-xl font-display font-bold mt-0.5">
                  Three-Day Schedule
                </h2>
              </div>

              <div
                className={`inline-flex items-center gap-1 p-1 rounded-full ${
                  vybeMode ? 'bg-white/[0.06]' : 'bg-zinc-100'
                }`}
              >
                {(['Day 1', 'Day 2', 'Day 3'] as RetreatDay[]).map((day) => {
                  const active = previewDay === day;
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setPreviewDay(day)}
                      className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? vybeMode
                            ? 'bg-gradient-to-r from-[#ff1493] to-[#9d00ff] text-white'
                            : 'bg-zinc-950 text-white'
                          : vybeMode
                          ? 'text-purple-200/70 hover:text-white'
                          : 'text-zinc-500 hover:text-zinc-900'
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
                <div
                  key={act.id}
                  onClick={() => setActiveModule('schedule')}
                  className={`p-3.5 rounded-2xl flex items-center justify-between gap-4 cursor-pointer transition-colors ${
                    vybeMode
                      ? 'bg-white/[0.035] hover:bg-white/[0.07]'
                      : 'bg-zinc-50 hover:bg-zinc-100/80'
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`text-xs font-mono shrink-0 ${
                        vybeMode ? 'text-purple-200/75' : 'text-zinc-500'
                      }`}
                    >
                      {act.startTime}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">
                        {act.title}
                      </div>
                      <div
                        className={`text-xs truncate mt-0.5 ${
                          vybeMode ? 'text-purple-200/60' : 'text-zinc-500'
                        }`}
                      >
                        {act.location} · {act.category}
                      </div>
                    </div>
                  </div>

                  {act.pointsAvailable && (
                    <span
                      className={`text-xs font-mono font-bold shrink-0 ${
                        vybeMode ? 'text-[#ffd600]' : 'text-[#6D28D9]'
                      }`}
                    >
                      +{act.pointsAvailable} PTS
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between text-xs">
            <span
              className={vybeMode ? 'text-purple-200/70' : 'text-zinc-500'}
            >
              {dayPreviewActivities.length} sessions scheduled on {previewDay}
            </span>
            <button
              type="button"
              onClick={() => setActiveModule('schedule')}
              className={`font-semibold inline-flex items-center gap-1 cursor-pointer ${
                vybeMode
                  ? 'text-[#ffd600] hover:text-white'
                  : 'text-zinc-800 hover:text-[#6D28D9]'
              }`}
            >
              Full itinerary
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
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
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`rounded-3xl max-w-4xl w-full p-4 sm:p-5 shadow-2xl ${
                vybeMode
                  ? 'bg-[#1b0238] text-white'
                  : 'bg-white text-zinc-950'
              }`}
            >
              <div className="flex items-center justify-between mb-3 px-1">
                <div>
                  <h3 className="text-sm font-bold">
                    VYBE 2026 — Official Annual Outing Artwork
                  </h3>
                  <p
                    className={`text-xs ${
                      vybeMode ? 'text-purple-300/70' : 'text-zinc-500'
                    }`}
                  >
                    {THEME_DATA.tagline}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPosterModalOpen(false)}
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
