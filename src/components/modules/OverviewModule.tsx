import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Bus,
  Calendar,
  MapPin,
  Maximize2,
  Navigation,
  Sparkles,
  X,
} from 'lucide-react';
import { useOuting } from '../../context/OutingContext';
import {
  OUTING_META,
  OUTING_PHOTOS,
  ROUTE_CHECKPOINTS,
  THEME_DATA,
} from '../../data/initialOutingData';
import { RetreatDay } from '../../types/outing';

export const OverviewModule: React.FC = () => {
  const {
    setActiveModule,
    rankedTeams,
    schedule,
    announcements,
    vybeMode,
    toggleVybeMode,
  } = useOuting();

  const [posterModalOpen, setPosterModalOpen] = useState(false);
  const [previewDay, setPreviewDay] = useState<RetreatDay>('Day 1');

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

  const nextActivity =
    schedule.find((s) => s.isHappeningNow) || schedule[0];
  const leadingTeam = rankedTeams[0];
  const latestAlert =
    announcements.find((a) => a.isPinned) || announcements[0];

  const dayPreviewActivities = schedule.filter(
    (item) => item.day === previewDay
  );

  const timeUnits = [
    { label: 'DAYS', value: countdown.days, accent: '#ff1f8f' },
    { label: 'HOURS', value: countdown.hours, accent: '#b166ff' },
    { label: 'MINUTES', value: countdown.minutes, accent: '#ff1f8f' },
    { label: 'SECONDS', value: countdown.seconds, accent: '#ffd600', isGold: true },
  ];

  return (
    <div className="space-y-10">
      {/* Editorial Top Header + High-Impact Single Unified Countdown Stage (No 4 Separate Boxes) */}
      <div className="space-y-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div
              className={`inline-flex items-center gap-2 text-xs font-medium mb-2.5 ${
                vybeMode ? 'text-purple-200/75' : 'text-zinc-500'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full animate-pulse ${
                  vybeMode ? 'bg-[#ff1f8f]' : 'bg-[#6D28D9]'
                }`}
              />
              <span>{OUTING_META.datesDisplay}</span>
              <span
                className={vybeMode ? 'text-purple-400/40' : 'text-zinc-300'}
                aria-hidden="true"
              >
                /
              </span>
              <span>{OUTING_META.venueName}</span>
            </div>

            <h1
              className={`text-3xl sm:text-5xl font-display font-extrabold tracking-tight ${
                vybeMode ? 'text-white' : 'text-zinc-950'
              }`}
              style={{ textWrap: 'balance' }}
            >
              Feel the Vibe.{' '}
              <span
                className={
                  vybeMode
                    ? 'bg-gradient-to-r from-[#ff1f8f] via-[#b166ff] to-[#ffd600] bg-clip-text text-transparent'
                    : 'bg-gradient-to-r from-[#5B21B6] via-[#9333EA] to-[#E11D74] bg-clip-text text-transparent'
                }
              >
                Live the Moment.
              </span>
            </h1>
          </div>

          {/* Interactive Global VYBE Mode Pill Switch */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={toggleVybeMode}
            aria-pressed={vybeMode}
            className={`self-start lg:self-end px-4 py-2.5 rounded-2xl border flex items-center gap-3.5 transition-all duration-300 cursor-pointer shrink-0 whitespace-nowrap ${
              vybeMode
                ? 'bg-[#1b0633] border-[#ff1f8f]/40 shadow-lg shadow-[#ff1f8f]/10'
                : 'bg-white border-zinc-200 shadow-xs'
            }`}
          >
            <span
              className={`text-xs font-semibold transition-colors whitespace-nowrap ${
                !vybeMode ? 'text-zinc-950' : 'text-purple-300/50'
              }`}
            >
              Work Mode
            </span>

            <div
              className={`relative w-12 h-6.5 rounded-full p-0.5 transition-colors duration-300 shrink-0 ${
                vybeMode
                  ? 'bg-gradient-to-r from-[#701a45] via-[#b166ff] to-[#ff1f8f]'
                  : 'bg-zinc-200'
              }`}
            >
              <motion.div
                layout
                transition={{
                  type: 'spring',
                  stiffness: 520,
                  damping: 32,
                }}
                className={`w-5.5 h-5.5 rounded-full shadow-sm ${
                  vybeMode ? 'ml-5.5 bg-[#ffd600]' : 'ml-0 bg-white'
                }`}
              />
            </div>

            <span
              className={`text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                vybeMode ? 'text-[#ffd600]' : 'text-zinc-400'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>VYBE Mode</span>
            </span>
          </motion.button>
        </div>

        {/* High-Emphasis Unified Countdown Stage (All 4 Time Units Together in ONE Continuous Section — Mobile Responsive) */}
        <div
          className={`relative rounded-2xl sm:rounded-3xl px-4 sm:px-10 py-5 sm:py-7 border overflow-hidden transition-all ${
            vybeMode
              ? 'bg-gradient-to-r from-[#1b0634] via-[#230842] to-[#1b0634] border-[#b166ff]/30 shadow-[0_16px_40px_-15px_rgba(255,31,143,0.22)]'
              : 'bg-zinc-50/90 border-zinc-200/85'
          }`}
        >
          {/* Ambient Glow Accent */}
          {vybeMode && (
            <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-40 rounded-full bg-[#ff1f8f]/15 blur-3xl" />
          )}

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
            {/* Left Label */}
            <div className="space-y-1 text-center md:text-left">
              <div
                className={`inline-flex items-center justify-center md:justify-start gap-2 text-[10.5px] sm:text-[11px] font-mono font-bold uppercase tracking-widest ${
                  vybeMode ? 'text-[#ffd600]' : 'text-[#6D28D9]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#ff1f8f] animate-ping shrink-0" />
                <span>COUNTDOWN TO KICKOFF</span>
              </div>
              <div
                className={`text-xs sm:text-sm font-medium ${
                  vybeMode ? 'text-purple-100/80' : 'text-zinc-600'
                }`}
              >
                Friday, Dec 04 · 07:30 AM Charter Departure
              </div>
            </div>

            {/* Right Unified Monumental Digits (Responsive 4-column layout on mobile so it never overflows) */}
            <div
              className="grid grid-cols-4 sm:flex sm:items-baseline sm:justify-end gap-2 sm:gap-6 md:gap-7 select-none w-full md:w-auto pt-1 md:pt-0"
              aria-label="Countdown to VYBE 2026 kickoff"
            >
              {timeUnits.map((unit, idx) => {
                const formatted = String(unit.value).padStart(2, '0');
                return (
                  <React.Fragment key={unit.label}>
                    <div className="text-center sm:text-left flex flex-col items-center sm:items-start">
                      <div className="relative h-9 sm:h-14 md:h-16 flex items-center justify-center sm:justify-start overflow-hidden">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={formatted}
                            initial={{ y: 20, opacity: 0, filter: 'blur(3px)' }}
                            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                            exit={{ y: -20, opacity: 0, filter: 'blur(3px)' }}
                            transition={{
                              type: 'spring',
                              stiffness: 460,
                              damping: 32,
                              mass: 0.7,
                            }}
                            className={`text-2xl xs:text-3xl sm:text-5xl md:text-6xl font-mono font-extrabold tabular-nums tracking-tight leading-none ${
                              unit.isGold
                                ? vybeMode
                                  ? 'text-[#ffd600] drop-shadow-[0_0_18px_rgba(255,214,0,0.45)]'
                                  : 'text-[#6D28D9]'
                                : vybeMode
                                ? 'text-white'
                                : 'text-zinc-950'
                            }`}
                          >
                            {formatted}
                          </motion.span>
                        </AnimatePresence>
                      </div>
                      <div
                        className={`text-[9.5px] sm:text-xs font-mono font-semibold uppercase tracking-wider sm:tracking-widest mt-1 sm:mt-1.5 ${
                          unit.isGold
                            ? vybeMode
                              ? 'text-[#ffd600]'
                              : 'text-[#6D28D9]'
                            : vybeMode
                            ? 'text-purple-300/70'
                            : 'text-zinc-400'
                        }`}
                      >
                        {unit.label}
                      </div>
                    </div>

                    {idx < timeUnits.length - 1 && (
                      <span
                        className={`hidden sm:inline-block text-2xl sm:text-3xl md:text-4xl font-mono font-light -translate-y-4 ${
                          vybeMode ? 'text-[#ff1f8f]/65' : 'text-zinc-300'
                        }`}
                        aria-hidden="true"
                      >
                        :
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Focal Editorial Showcase: Official VYBE 2026 Poster + Quick Actions */}
      <div className="rounded-3xl overflow-hidden studio-card">
        <div
          onClick={() => setPosterModalOpen(true)}
          className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-zinc-950 cursor-pointer group"
        >
          <img
            src={OUTING_META.officialPosterUrl}
            alt="VYBE 2026 Official Annual Outing Poster"
            className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.02] ${
              vybeMode
                ? 'saturate-105 brightness-100'
                : 'saturate-[0.8] brightness-95'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80 pointer-events-none" />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPosterModalOpen(true);
            }}
            className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Expand Key Art
          </button>
        </div>

        {/* Sleek Bottom Action Bar */}
        <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 vybe-ambient-glow">
          <div className="text-xs">
            <span
              className={`font-semibold ${
                vybeMode ? 'text-white' : 'text-zinc-900'
              }`}
            >
              VYBE 2026 Official Kickoff
            </span>
            <span
              className={`mx-2 ${
                vybeMode ? 'text-purple-400/40' : 'text-zinc-300'
              }`}
            >
              ·
            </span>
            <span className={vybeMode ? 'text-purple-200/75' : 'text-zinc-500'}>
              160 attendees across 4 competing teams
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveModule('leaderboard')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                vybeMode
                  ? 'bg-gradient-to-r from-[#701a45] to-[#ff1f8f] text-white hover:opacity-95'
                  : 'bg-zinc-950 text-white hover:bg-[#5B21B6]'
              }`}
            >
              Leaderboard Podium
            </motion.button>
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveModule('teams')}
              className={`px-4 py-2 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                vybeMode
                  ? 'border-[#b166ff]/30 text-purple-100 hover:border-[#ffd600] hover:text-[#ffd600]'
                  : 'border-zinc-200 text-zinc-700 hover:border-zinc-950 hover:text-zinc-950'
              }`}
            >
              View Teams
            </motion.button>
          </div>
        </div>
      </div>

      {/* Interactive Route & Directions + Day-by-Day Schedule Showcase on Home */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 5 Columns: Interactive Route & Directions Card */}
        <div className="lg:col-span-5 studio-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span
                className={`text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 ${
                  vybeMode ? 'text-[#ff1f8f]' : 'text-[#6D28D9]'
                }`}
              >
                <Navigation className="w-3.5 h-3.5" />
                Route & Directions
              </span>
              <span
                className={`text-xs font-mono ${
                  vybeMode ? 'text-[#ffd600]' : 'text-zinc-500'
                }`}
              >
                {OUTING_META.travelDuration}
              </span>
            </div>

            <div>
              <h2
                className={`text-xl font-display font-bold ${
                  vybeMode ? 'text-white' : 'text-zinc-950'
                }`}
              >
                {OUTING_META.venueName}
              </h2>
              <p
                className={`text-xs mt-1 flex items-center gap-1.5 ${
                  vybeMode ? 'text-purple-200/70' : 'text-zinc-500'
                }`}
              >
                <MapPin className="w-3.5 h-3.5 shrink-0 text-[#ff1f8f]" />
                <span>{OUTING_META.distanceDisplay}</span>
              </p>
            </div>

            {/* Step-by-Step Travel Checkpoints */}
            <div className="space-y-3 pt-2">
              {ROUTE_CHECKPOINTS.map((cp, i) => (
                <div key={cp.step} className="flex items-start gap-3.5">
                  <div className="flex flex-col items-center">
                    <span
                      className={`w-6 h-6 rounded-full text-[11px] font-mono font-bold flex items-center justify-center ${
                        i === ROUTE_CHECKPOINTS.length - 1
                          ? 'bg-[#ffd600] text-[#120424]'
                          : vybeMode
                          ? 'bg-[#2a0c4e] text-purple-200 border border-[#b166ff]/30'
                          : 'bg-zinc-100 text-zinc-700'
                      }`}
                    >
                      {cp.step}
                    </span>
                    {i < ROUTE_CHECKPOINTS.length - 1 && (
                      <span
                        className={`w-px h-6 my-1 ${
                          vybeMode ? 'bg-[#b166ff]/25' : 'bg-zinc-200'
                        }`}
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1 pb-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`text-xs font-bold truncate ${
                          vybeMode ? 'text-white' : 'text-zinc-900'
                        }`}
                      >
                        {cp.place}
                      </span>
                      <span
                        className={`text-[11px] font-mono shrink-0 ${
                          vybeMode ? 'text-purple-300/75' : 'text-zinc-500'
                        }`}
                      >
                        {cp.time}
                      </span>
                    </div>
                    <p
                      className={`text-[11.5px] mt-0.5 leading-snug ${
                        vybeMode ? 'text-purple-200/65' : 'text-zinc-500'
                      }`}
                    >
                      {cp.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-purple-500/15 flex flex-wrap items-center justify-between gap-3">
            <a
              href={OUTING_META.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                vybeMode
                  ? 'bg-[#ffd600] text-[#120424] hover:bg-[#ffe033]'
                  : 'bg-zinc-950 text-white hover:bg-[#5B21B6]'
              }`}
            >
              <Navigation className="w-3.5 h-3.5" />
              Open Google Maps
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setActiveModule('destination')}
              className={`text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                vybeMode
                  ? 'text-purple-200 hover:text-white'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <Bus className="w-3.5 h-3.5" />
              Resort spaces →
            </button>
          </div>
        </div>

        {/* Right 7 Columns: Live Schedule Showcase on Home */}
        <div className="lg:col-span-7 studio-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <span
                  className={`text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 mb-1 ${
                    vybeMode ? 'text-[#ff1f8f]' : 'text-[#6D28D9]'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Event Schedule
                </span>
                <h2
                  className={`text-xl font-display font-bold ${
                    vybeMode ? 'text-white' : 'text-zinc-950'
                  }`}
                >
                  Three-Day Outing Lineup
                </h2>
              </div>

              {/* Day Switcher Tabs */}
              <div
                className={`inline-flex items-center gap-1 p-1 rounded-xl self-start sm:self-auto ${
                  vybeMode
                    ? 'bg-[#240844] border border-[#b166ff]/20'
                    : 'bg-zinc-100'
                }`}
              >
                {(['Day 1', 'Day 2', 'Day 3'] as RetreatDay[]).map((day) => {
                  const active = previewDay === day;
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setPreviewDay(day)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? vybeMode
                            ? 'bg-gradient-to-r from-[#701a45] to-[#ff1f8f] text-white'
                            : 'bg-white text-zinc-950 shadow-2xs'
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

            {/* Schedule Rows (Neutral non-cyan timestamps) */}
            <div
              className={`divide-y ${
                vybeMode ? 'divide-[#b166ff]/15' : 'divide-zinc-100'
              }`}
            >
              {dayPreviewActivities.slice(0, 4).map((act) => (
                <div
                  key={act.id}
                  className="py-3.5 flex items-baseline justify-between gap-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 min-w-0">
                    <span
                      className={`text-xs font-mono font-medium sm:w-24 shrink-0 ${
                        vybeMode ? 'text-purple-200/75' : 'text-zinc-500'
                      }`}
                    >
                      {act.startTime}
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`text-sm font-bold truncate ${
                          vybeMode ? 'text-white' : 'text-zinc-950'
                        }`}
                      >
                        {act.title}
                      </div>
                      <div
                        className={`text-xs truncate mt-0.5 ${
                          vybeMode ? 'text-purple-300/60' : 'text-zinc-500'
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
                      +{act.pointsAvailable} pts
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-purple-500/15 flex items-center justify-between">
            <span
              className={`text-xs ${
                vybeMode ? 'text-purple-300/65' : 'text-zinc-400'
              }`}
            >
              Showing {dayPreviewActivities.length} sessions on {previewDay}
            </span>
            <button
              type="button"
              onClick={() => setActiveModule('schedule')}
              className={`text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                vybeMode
                  ? 'text-[#ffd600] hover:text-white'
                  : 'text-zinc-900 hover:text-[#6D28D9]'
              }`}
            >
              Open full schedule
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Minimal 3-Column Snapshot Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {nextActivity && (
          <motion.button
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => setActiveModule('schedule')}
            className="group text-left studio-card studio-card-hover rounded-2xl p-6 flex flex-col justify-between cursor-pointer"
          >
            <div>
              <div
                className={`flex items-center justify-between text-xs mb-3 ${
                  vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
                }`}
              >
                <span>Up next</span>
                <span
                  className={`font-mono ${
                    vybeMode ? 'text-purple-200/80' : 'text-zinc-600'
                  }`}
                >
                  {nextActivity.startTime}
                </span>
              </div>
              <h2
                className={`text-[15px] font-bold transition-colors leading-snug ${
                  vybeMode
                    ? 'text-white group-hover:text-[#ffd600]'
                    : 'text-zinc-950 group-hover:text-[#6D28D9]'
                }`}
              >
                {nextActivity.title}
              </h2>
              <p
                className={`text-xs mt-1.5 ${
                  vybeMode ? 'text-purple-200/65' : 'text-zinc-500'
                }`}
              >
                {nextActivity.day} · {nextActivity.location}
              </p>
            </div>
            <div
              className={`mt-5 flex items-center justify-between text-xs font-medium transition-colors ${
                vybeMode
                  ? 'text-purple-300/70 group-hover:text-white'
                  : 'text-zinc-500 group-hover:text-zinc-950'
              }`}
            >
              <span>Full itinerary</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </motion.button>
        )}

        {leadingTeam && (
          <motion.button
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => setActiveModule('leaderboard')}
            className="group text-left studio-card studio-card-hover rounded-2xl p-6 flex flex-col justify-between cursor-pointer"
          >
            <div>
              <div
                className={`flex items-center justify-between text-xs mb-3 ${
                  vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
                }`}
              >
                <span>Points race leader</span>
                <span
                  className={`font-mono font-bold tabular-nums ${
                    vybeMode ? 'text-[#ffd600]' : 'text-[#6D28D9]'
                  }`}
                >
                  {leadingTeam.totalPoints} pts
                </span>
              </div>
              <h2
                className={`text-[15px] font-bold transition-colors leading-snug ${
                  vybeMode
                    ? 'text-white group-hover:text-[#ffd600]'
                    : 'text-zinc-950 group-hover:text-[#6D28D9]'
                }`}
              >
                {leadingTeam.emoji} {leadingTeam.name}
              </h2>
              <p
                className={`text-xs mt-1.5 ${
                  vybeMode ? 'text-purple-200/65' : 'text-zinc-500'
                }`}
              >
                {leadingTeam.tagline}
              </p>
            </div>
            <div
              className={`mt-5 flex items-center justify-between text-xs font-medium transition-colors ${
                vybeMode
                  ? 'text-purple-300/70 group-hover:text-white'
                  : 'text-zinc-500 group-hover:text-zinc-950'
              }`}
            >
              <span>View podium & matrix</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </motion.button>
        )}

        {latestAlert && (
          <motion.button
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => setActiveModule('announcements')}
            className="group text-left studio-card studio-card-hover rounded-2xl p-6 flex flex-col justify-between cursor-pointer"
          >
            <div>
              <div
                className={`flex items-center justify-between text-xs mb-3 ${
                  vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
                }`}
              >
                <span className="text-[#ff1f8f] font-semibold">Latest update</span>
                <span>{latestAlert.timestamp}</span>
              </div>
              <h2
                className={`text-[15px] font-bold transition-colors leading-snug line-clamp-2 ${
                  vybeMode
                    ? 'text-white group-hover:text-[#ffd600]'
                    : 'text-zinc-950 group-hover:text-[#6D28D9]'
                }`}
              >
                {latestAlert.title}
              </h2>
              <p
                className={`text-xs mt-1.5 truncate ${
                  vybeMode ? 'text-purple-200/65' : 'text-zinc-500'
                }`}
              >
                {latestAlert.author}
              </p>
            </div>
            <div
              className={`mt-5 flex items-center justify-between text-xs font-medium transition-colors ${
                vybeMode
                  ? 'text-purple-300/70 group-hover:text-white'
                  : 'text-zinc-500 group-hover:text-zinc-950'
              }`}
            >
              <span>All announcements</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </motion.button>
        )}
      </div>

      {/* Editorial Visual Trio */}
      <div className="space-y-4">
        <div className="flex items-end justify-between">
          <h2
            className={`text-lg font-display font-bold ${
              vybeMode ? 'text-white' : 'text-zinc-950'
            }`}
          >
            What awaits at Alpenfels
          </h2>
          <button
            onClick={() => setActiveModule('gallery')}
            className={`text-xs font-medium transition-colors cursor-pointer ${
              vybeMode
                ? 'text-purple-300/75 hover:text-[#ffd600]'
                : 'text-zinc-500 hover:text-zinc-950'
            }`}
          >
            Open gallery →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              title: 'Sunset Ridge Pavilion',
              subtitle: 'Private lakefront buyout',
              img: OUTING_PHOTOS.resortPavilion,
              target: 'destination' as const,
            },
            {
              title: 'Alpine Kayak Regatta',
              subtitle: 'Day 2 team water trial',
              img: OUTING_PHOTOS.kayakRegatta,
              target: 'schedule' as const,
            },
            {
              title: 'Bonfire & Night Gala',
              subtitle: 'Acoustic music & awards',
              img: OUTING_PHOTOS.bonfireGala,
              target: 'theme' as const,
            },
          ].map((item) => (
            <motion.button
              key={item.title}
              whileHover={{ y: -4 }}
              onClick={() => setActiveModule(item.target)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900 text-left cursor-pointer shadow-xs"
            >
              <img
                src={item.img}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="text-sm font-bold leading-snug">
                  {item.title}
                </div>
                <div className="text-xs text-white/75 mt-0.5">
                  {item.subtitle}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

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
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`rounded-3xl max-w-4xl w-full p-4 sm:p-5 shadow-2xl border ${
                vybeMode
                  ? 'bg-[#1b0633] border-[#b166ff]/25 text-white'
                  : 'bg-white border-zinc-200 text-zinc-950'
              }`}
            >
              <div className="flex items-center justify-between mb-3 px-1">
                <div>
                  <h3 className="text-sm font-bold">
                    VYBE 2026 — Official Annual Outing Poster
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
