import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Crown, Star, Trophy } from 'lucide-react';
import { useOuting } from '../../context/OutingContext';
import { OUTING_META } from '../../data/initialOutingData';

export const LeaderboardModule: React.FC = () => {
  const {
    rankedTeams,
    members,
    scoreRecords,
    navigateToTeamRoster,
    vybeMode,
  } = useOuting();
  const [selectedEvent, setSelectedEvent] = useState<string>('All events');

  const [countdown, setCountdown] = useState({
    days: 8,
    hours: 10,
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

  const maxPoints = rankedTeams[0]?.totalPoints || 1;
  const totalPointsPool = useMemo(
    () => rankedTeams.reduce((sum, t) => sum + t.totalPoints, 0),
    [rankedTeams]
  );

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

  // Podium order: Left (#2), Center (#1), Right (#3)
  const firstPlace = rankedTeams[0];
  const secondPlace = rankedTeams[1];
  const thirdPlace = rankedTeams[2];

  const getTeamCaptain = (teamId: string) =>
    members.find((m) => m.teamId === teamId && m.isCaptain) ||
    members.find((m) => m.teamId === teamId);

  const renderPodiumColumn = (
    team: typeof firstPlace | undefined,
    rankNumber: 1 | 2 | 3
  ) => {
    if (!team) return null;
    const captain = getTeamCaptain(team.id);
    const isFirst = rankNumber === 1;

    return (
      <motion.button
        key={team.id}
        type="button"
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        onClick={() => navigateToTeamRoster(team.id)}
        className={`relative flex flex-col items-center text-center group cursor-pointer w-full max-w-[230px] mx-auto ${
          isFirst ? 'order-1 sm:order-2 sm:-mt-8' : rankNumber === 2 ? 'order-2 sm:order-1' : 'order-3'
        }`}
      >
        {/* Spotlight Cone Beam Background */}
        <div
          className="pointer-events-none absolute top-14 inset-x-3 bottom-3 rounded-t-full opacity-35 transition-opacity duration-300 group-hover:opacity-55"
          style={{
            background: isFirst
              ? 'linear-gradient(180deg, rgba(255, 214, 0, 0.32) 0%, rgba(255, 31, 143, 0.14) 65%, transparent 100%)'
              : 'linear-gradient(180deg, rgba(177, 102, 255, 0.28) 0%, rgba(112, 26, 69, 0.12) 65%, transparent 100%)',
          }}
        />

        {/* Floating Crown Emblem Above Avatar */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: rankNumber * 0.3,
          }}
          className="mb-2.5 relative z-10"
        >
          <Crown
            className={`w-7 h-7 ${
              isFirst
                ? 'text-[#ffd600] fill-[#ffd600]/80 drop-shadow-[0_0_10px_rgba(255,214,0,0.65)]'
                : 'text-[#ff1f8f] fill-[#ff1f8f]/75 drop-shadow-[0_0_10px_rgba(255,31,143,0.5)]'
            }`}
          />
        </motion.div>

        {/* Circular Portrait Ring with Team Emblem Badge */}
        <div className="relative z-10 mb-3">
          <div
            className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 transition-transform duration-300 group-hover:scale-105 ${
              isFirst
                ? 'bg-gradient-to-b from-[#ffd600] via-[#ff1f8f] to-[#701a45] shadow-[0_0_28px_rgba(255,214,0,0.35)]'
                : 'bg-gradient-to-b from-[#b166ff] via-[#ff1f8f] to-[#340d5c] shadow-[0_0_22px_rgba(177,102,255,0.28)]'
            }`}
          >
            {captain?.avatarUrl ? (
              <img
                src={captain.avatarUrl}
                alt={team.name}
                className="w-full h-full rounded-full object-cover bg-[#17052c]"
              />
            ) : (
              <div className="w-full h-full rounded-full bg-[#17052c] flex items-center justify-center text-3xl">
                {team.emoji}
              </div>
            )}
          </div>

          {/* Mini Team Logo Pill on Portrait Corner */}
          <span
            className={`absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-sm border shadow-md ${
              vybeMode
                ? 'bg-[#1a0533] border-[#b166ff]/40'
                : 'bg-white border-zinc-200'
            }`}
          >
            {team.emoji}
          </span>
        </div>

        {/* Team Name & Captain Subtitle */}
        <div className="relative z-10 mb-4">
          <div
            className={`text-base sm:text-lg font-display font-extrabold tracking-tight transition-colors ${
              vybeMode
                ? 'text-white group-hover:text-[#ffd600]'
                : 'text-zinc-950 group-hover:text-[#6D28D9]'
            }`}
          >
            {team.name}
          </div>
          <div
            className={`text-[11px] mt-0.5 ${
              vybeMode ? 'text-purple-300/65' : 'text-zinc-500'
            }`}
          >
            Capt. {captain?.name}
          </div>
        </div>

        {/* Circular Rank Badge Sitting on the Glowing Pedestal */}
        <div className="relative z-20 -mb-4">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-mono font-extrabold border-2 shadow-lg ${
              isFirst
                ? 'bg-gradient-to-b from-[#ffd600] to-[#b58900] border-[#fff3a1] text-[#140428]'
                : 'bg-gradient-to-b from-[#b166ff] to-[#5b3493] border-[#e2c4ff] text-white'
            }`}
          >
            {rankNumber}
          </div>
        </div>

        {/* Glowing Pedestal Base Bar */}
        <div
          className={`relative z-10 w-full rounded-2xl pt-6 pb-3.5 px-4 border backdrop-blur-md transition-all ${
            isFirst
              ? vybeMode
                ? 'bg-gradient-to-b from-[#ffd600]/25 via-[#8c7026]/25 to-[#21073e]/90 border-[#ffd600]/45 shadow-[0_10px_30px_-10px_rgba(255,214,0,0.3)]'
                : 'bg-gradient-to-b from-amber-50 to-white border-amber-300 shadow-sm'
              : vybeMode
              ? 'bg-gradient-to-b from-[#ff1f8f]/20 via-[#5b3493]/25 to-[#1d0636]/90 border-[#b166ff]/35 shadow-[0_10px_28px_-10px_rgba(255,31,143,0.22)]'
              : 'bg-gradient-to-b from-purple-50/70 to-white border-purple-200 shadow-xs'
          }`}
        >
          <div
            className={`text-xl sm:text-2xl font-mono font-extrabold tabular-nums tracking-tight ${
              isFirst
                ? vybeMode
                  ? 'text-[#ffd600]'
                  : 'text-amber-600'
                : vybeMode
                ? 'text-[#ff1f8f]'
                : 'text-[#6D28D9]'
            }`}
          >
            {team.totalPoints} PTS
          </div>
        </div>
      </motion.button>
    );
  };

  return (
    <div className="space-y-12">
      {/* SECTION 1: Championship Podium Arena (Inspired by Reference Image in VYBE Colors) */}
      <section
        className={`relative rounded-3xl p-6 sm:p-10 overflow-hidden border transition-colors ${
          vybeMode
            ? 'bg-gradient-to-b from-[#17042e] via-[#130326] to-[#1a0533] border-[#b166ff]/25 shadow-2xl'
            : 'bg-white border-zinc-200/80 shadow-xs'
        }`}
      >
        {/* Ambient Cosmic Glow Orbs */}
        {vybeMode && (
          <>
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[240px] rounded-full bg-[#ff1f8f]/15 blur-3xl" />
            <div className="pointer-events-none absolute top-36 left-1/2 -translate-x-1/2 w-[420px] h-[240px] rounded-full bg-[#ffd600]/10 blur-3xl" />
          </>
        )}

        {/* Top Championship Prize Pool & Race Ends Card */}
        <div
          className={`relative z-10 max-w-xl mx-auto rounded-2xl p-5 sm:p-6 border backdrop-blur-md ${
            vybeMode
              ? 'bg-gradient-to-br from-[#2a0c4e]/90 via-[#1d0636]/95 to-[#2c0b3a]/90 border-[#ffd600]/35 shadow-[0_0_40px_-12px_rgba(255,214,0,0.25)]'
              : 'bg-zinc-50/90 border-zinc-200/90'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  vybeMode
                    ? 'bg-gradient-to-br from-[#ffd600] to-[#ff1f8f] text-[#140428] shadow-md'
                    : 'bg-zinc-950 text-[#ffd600]'
                }`}
              >
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <div
                  className={`text-xs font-medium ${
                    vybeMode ? 'text-purple-200/80' : 'text-zinc-500'
                  }`}
                >
                  VYBE 2026 Championship Cup
                </div>
                <div
                  className={`text-2xl sm:text-3xl font-mono font-extrabold tabular-nums tracking-tight ${
                    vybeMode ? 'text-[#ffd600]' : 'text-zinc-950'
                  }`}
                >
                  {totalPointsPool} PTS
                </div>
              </div>
            </div>

            <div
              className={`text-xs sm:text-right ${
                vybeMode ? 'text-purple-300/70' : 'text-zinc-500'
              }`}
            >
              Total points scored across teams
            </div>
          </div>

          {/* Divider with "RACE ENDS:" */}
          <div className="my-4 flex items-center gap-3">
            <div
              className={`h-px flex-1 ${
                vybeMode
                  ? 'bg-gradient-to-r from-transparent via-[#ffd600]/40 to-[#ffd600]/60'
                  : 'bg-zinc-200'
              }`}
            />
            <span
              className={`text-[10.5px] font-mono font-bold uppercase tracking-widest ${
                vybeMode ? 'text-purple-200' : 'text-zinc-500'
              }`}
            >
              ⏱ RACE ENDS:
            </span>
            <div
              className={`h-px flex-1 ${
                vybeMode
                  ? 'bg-gradient-to-l from-transparent via-[#ffd600]/40 to-[#ffd600]/60'
                  : 'bg-zinc-200'
              }`}
            />
          </div>

          {/* Compact Countdown Badges Inside Top Trophy Box */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3">
            {[
              { label: 'Days', val: countdown.days },
              { label: 'Hours', val: countdown.hours },
              { label: 'Minutes', val: countdown.minutes },
              { label: 'Seconds', val: countdown.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className={`px-3 py-1.5 rounded-xl text-center min-w-[60px] border ${
                  vybeMode
                    ? 'bg-[#140328]/90 border-[#b166ff]/25'
                    : 'bg-white border-zinc-200'
                }`}
              >
                <div
                  className={`text-sm sm:text-base font-mono font-bold tabular-nums leading-none ${
                    vybeMode ? 'text-white' : 'text-zinc-950'
                  }`}
                >
                  {String(item.val).padStart(2, '0')}
                </div>
                <div
                  className={`text-[10px] mt-1 ${
                    vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
                  }`}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3-Pillar Podium Stage (#2 Left, #1 Center Elevated, #3 Right) */}
        <div className="relative z-10 mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 items-end max-w-3xl mx-auto">
          {renderPodiumColumn(secondPlace, 2)}
          {renderPodiumColumn(firstPlace, 1)}
          {renderPodiumColumn(thirdPlace, 3)}
        </div>

        {/* Tagline Callout Below Podium */}
        <div className="relative z-10 text-center max-w-lg mx-auto mt-10">
          <div
            className={`text-xs sm:text-sm font-display font-extrabold uppercase tracking-wider ${
              vybeMode ? 'text-[#ffd600]' : 'text-[#6D28D9]'
            }`}
          >
            CLIMB THE VYBE LEADERBOARD AND CLAIM THE CUP
          </div>
          <p
            className={`text-xs mt-1.5 leading-relaxed ${
              vybeMode ? 'text-purple-200/65' : 'text-zinc-500'
            }`}
          >
            Every pre-outing challenge and resort arena event counts toward the
            grand championship total. Click any squad to inspect its roster.
          </p>
        </div>

        {/* All-Squad Competition Standings List (Matches Bottom Table in Reference Image) */}
        <div className="relative z-10 mt-8 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#ffd600] text-[#140428] flex items-center justify-center">
                <Star className="w-3 h-3 fill-current" />
              </span>
              <h2
                className={`text-base font-display font-bold ${
                  vybeMode ? 'text-white' : 'text-zinc-950'
                }`}
              >
                Team Standings
              </h2>
            </div>
            <span
              className={`px-3 py-1 rounded-lg text-[11px] font-mono ${
                vybeMode
                  ? 'bg-[#250946] text-purple-200/80 border border-[#b166ff]/20'
                  : 'bg-zinc-100 text-zinc-600'
              }`}
            >
              All 4 Squads
            </span>
          </div>

          {/* Table Header Labels */}
          <div
            className={`px-5 py-2 grid grid-cols-12 text-xs font-medium ${
              vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
            }`}
          >
            <div className="col-span-2 sm:col-span-1">#</div>
            <div className="col-span-6 sm:col-span-7">Team & Captain</div>
            <div className="col-span-2 text-right hidden sm:block">Wins</div>
            <div className="col-span-4 sm:col-span-2 text-right">Points</div>
          </div>

          <div className="space-y-2.5">
            {rankedTeams.map((team, idx) => {
              const captain = getTeamCaptain(team.id);
              return (
                <motion.button
                  key={team.id}
                  type="button"
                  whileHover={{ x: 3 }}
                  onClick={() => navigateToTeamRoster(team.id)}
                  className={`w-full px-5 py-3.5 rounded-2xl border grid grid-cols-12 items-center text-left transition-colors cursor-pointer ${
                    vybeMode
                      ? 'bg-[#1f073b]/90 border-[#b166ff]/20 hover:border-[#ff1f8f]/50'
                      : 'bg-zinc-50/80 border-zinc-200/80 hover:border-zinc-950'
                  }`}
                >
                  <div className="col-span-2 sm:col-span-1">
                    <span
                      className={`inline-flex w-6 h-6 rounded-lg text-xs font-mono font-bold items-center justify-center ${
                        idx === 0
                          ? 'bg-[#ffd600]/20 text-[#ffd600]'
                          : vybeMode
                          ? 'bg-white/5 text-purple-200'
                          : 'bg-zinc-200/70 text-zinc-700'
                      }`}
                    >
                      {idx + 1}
                    </span>
                  </div>

                  <div className="col-span-6 sm:col-span-7 flex items-center gap-3 min-w-0">
                    {captain?.avatarUrl ? (
                      <img
                        src={captain.avatarUrl}
                        alt={team.name}
                        className="w-8 h-8 rounded-full object-cover shrink-0 border border-[#b166ff]/30"
                      />
                    ) : (
                      <span className="text-lg">{team.emoji}</span>
                    )}
                    <div className="min-w-0">
                      <div
                        className={`text-sm font-bold truncate ${
                          vybeMode ? 'text-white' : 'text-zinc-950'
                        }`}
                      >
                        {team.emoji} {team.name}
                      </div>
                      <div
                        className={`text-[11px] truncate ${
                          vybeMode ? 'text-purple-300/60' : 'text-zinc-500'
                        }`}
                      >
                        Capt. {captain?.name}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`col-span-2 text-right font-mono text-xs hidden sm:block ${
                      vybeMode ? 'text-purple-200/75' : 'text-zinc-500'
                    }`}
                  >
                    {team.winsCount} events
                  </div>

                  <div
                    className={`col-span-4 sm:col-span-2 text-right font-mono font-extrabold text-sm tabular-nums ${
                      vybeMode ? 'text-[#ffd600]' : 'text-[#6D28D9]'
                    }`}
                  >
                    {team.totalPoints} PTS
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: Points race Horizontal Pill Bars */}
      <section className="space-y-6">
        <div className="flex items-baseline justify-between">
          <h2
            className={`text-2xl font-display font-extrabold tracking-tight ${
              vybeMode ? 'text-white' : 'text-zinc-950'
            }`}
          >
            Points race
          </h2>
          <span
            className={`text-xs font-mono ${
              vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
            }`}
          >
            Head-to-head progress bar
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
                whileHover={{ x: 3 }}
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
                    vybeMode ? 'bg-[#21093d]' : 'bg-zinc-200/75'
                  }`}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{
                      type: 'spring',
                      stiffness: 140,
                      damping: 24,
                      delay: idx * 0.07,
                    }}
                    className="h-full rounded-full flex items-center justify-end px-4 shadow-sm"
                    style={{
                      background: `linear-gradient(90deg, ${team.gradientFrom} 0%, ${team.gradientTo} 100%)`,
                    }}
                  >
                    <span className="text-xs sm:text-[13px] font-mono font-extrabold tabular-nums tracking-tight text-[#120424]">
                      {team.totalPoints}
                    </span>
                  </motion.div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: Two-Column Matrix — "Recent points" & "Event breakdown" */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Card: Recent points */}
        <div
          className={`rounded-3xl p-6 sm:p-8 border transition-colors ${
            vybeMode
              ? 'bg-[#1d0636] border-[#b166ff]/20'
              : 'bg-white border-zinc-200/80 shadow-xs'
          }`}
        >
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
                    className="w-2.5 h-2.5 rounded-full bg-[#ff1f8f] shrink-0 translate-y-0.5"
                    style={{
                      boxShadow: vybeMode
                        ? '0 0 8px rgba(255, 31, 143, 0.7)'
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
        <div
          className={`rounded-3xl p-6 sm:p-8 border transition-colors ${
            vybeMode
              ? 'bg-[#1d0636] border-[#b166ff]/20'
              : 'bg-white border-zinc-200/80 shadow-xs'
          }`}
        >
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
                className={`appearance-none pl-3.5 pr-9 py-1.5 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer focus:outline-none ${
                  vybeMode
                    ? 'bg-[#250946] border-[#b166ff]/30 text-white hover:border-[#ff1f8f]'
                    : 'bg-zinc-50 border-zinc-200 text-zinc-800 hover:border-zinc-950'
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
                className={`w-4 h-4 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 ${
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
                      ? 'border-[#b166ff]/20 text-purple-300/75'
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
                  vybeMode ? 'divide-[#b166ff]/15' : 'divide-zinc-100'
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
                        {team?.name}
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
