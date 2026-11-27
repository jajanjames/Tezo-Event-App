import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bookmark, BookmarkCheck, ChevronDown } from 'lucide-react';
import { useOuting } from '../../context/OutingContext';
import { RetreatDay } from '../../types/outing';

export const ScheduleModule: React.FC = () => {
  const { schedule, bookmarkedIds, toggleBookmarkActivity, vybeMode } =
    useOuting();

  const [activeDay, setActiveDay] = useState<RetreatDay>('Day 1');
  const [onlySaved, setOnlySaved] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>('act-103');

  const days: { id: RetreatDay; label: string; date: string }[] = [
    { id: 'Day 1', label: 'Day 1', date: 'Fri, Dec 4' },
    { id: 'Day 2', label: 'Day 2', date: 'Sat, Dec 5' },
    { id: 'Day 3', label: 'Day 3', date: 'Sun, Dec 6' },
  ];

  const visibleActivities = schedule.filter((act) => {
    if (onlySaved) return bookmarkedIds.includes(act.id);
    return act.day === activeDay;
  });

  return (
    <div className="space-y-8">
      {/* Open Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div
            className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
              vybeMode ? 'text-[#ff1f8f]' : 'text-[#6D28D9]'
            }`}
          >
            Schedule
          </div>
          <h1
            className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${
              vybeMode ? 'text-white' : 'text-zinc-950'
            }`}
          >
            Three-Day Itinerary
          </h1>
        </div>

        <button
          onClick={() => setOnlySaved(!onlySaved)}
          className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto cursor-pointer whitespace-nowrap ${
            onlySaved
              ? vybeMode
                ? 'bg-[#ff1f8f] text-white border-[#ff1f8f]'
                : 'bg-zinc-950 text-white border-zinc-950'
              : vybeMode
              ? 'bg-[#1d0636] text-purple-100 border-[#b166ff]/30 hover:border-[#ffd600]'
              : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-950'
          }`}
        >
          <BookmarkCheck className="w-3.5 h-3.5" />
          Saved ({bookmarkedIds.length})
        </button>
      </div>

      {/* Minimal Day Tabs with Sliding Pill */}
      {!onlySaved && (
        <div
          className={`inline-flex items-center gap-1 p-1 rounded-2xl ${
            vybeMode ? 'bg-[#1d0636] border border-[#b166ff]/20' : 'bg-zinc-200/60'
          }`}
        >
          {days.map((d) => {
            const isSelected = activeDay === d.id;
            return (
              <button
                key={d.id}
                onClick={() => setActiveDay(d.id)}
                className={`relative px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? vybeMode
                      ? 'text-white'
                      : 'text-zinc-950'
                    : vybeMode
                    ? 'text-purple-300/70 hover:text-white'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="scheduleDayPill"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 34,
                    }}
                    className={`absolute inset-0 rounded-xl shadow-xs ${
                      vybeMode
                        ? 'bg-gradient-to-r from-[#701a45] to-[#ff1f8f]'
                        : 'bg-white'
                    }`}
                  />
                )}
                <span className="relative z-10">
                  {d.label}{' '}
                  <span
                    className={`hidden sm:inline font-normal ml-1 ${
                      isSelected
                        ? vybeMode
                          ? 'text-white/80'
                          : 'text-zinc-400'
                        : vybeMode
                        ? 'text-purple-400/50'
                        : 'text-zinc-400'
                    }`}
                  >
                    {d.date}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Single Unified Editorial Agenda List (Cyan removed from timestamps) */}
      {visibleActivities.length === 0 ? (
        <div className="studio-card rounded-3xl p-12 text-center">
          <p
            className={`text-sm mb-4 ${
              vybeMode ? 'text-purple-200/70' : 'text-zinc-500'
            }`}
          >
            No saved sessions yet. Bookmark any session to keep it handy.
          </p>
          <button
            onClick={() => setOnlySaved(false)}
            className={`px-4 py-2 text-xs font-semibold rounded-xl cursor-pointer ${
              vybeMode
                ? 'bg-[#ff1f8f] text-white'
                : 'bg-zinc-950 text-white'
            }`}
          >
            View full schedule
          </button>
        </div>
      ) : (
        <div
          className={`studio-card rounded-3xl divide-y overflow-hidden ${
            vybeMode ? 'divide-[#b166ff]/15' : 'divide-zinc-100'
          }`}
        >
          {visibleActivities.map((act) => {
            const isExpanded = expandedId === act.id;
            const isSaved = bookmarkedIds.includes(act.id);

            return (
              <div
                key={act.id}
                className={`transition-colors ${
                  vybeMode ? 'hover:bg-white/[0.03]' : 'hover:bg-zinc-50/70'
                }`}
              >
                <div className="px-5 sm:px-7 py-5 flex items-center justify-between gap-4">
                  <button
                    onClick={() =>
                      setExpandedId(isExpanded ? null : act.id)
                    }
                    className="flex-1 text-left flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-8 min-w-0 cursor-pointer"
                  >
                    <div
                      className={`text-xs font-mono font-medium sm:w-28 shrink-0 ${
                        vybeMode ? 'text-purple-200/75' : 'text-zinc-500'
                      }`}
                    >
                      {act.startTime}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-[15px] font-bold leading-snug ${
                          vybeMode ? 'text-white' : 'text-zinc-950'
                        }`}
                      >
                        {act.title}
                      </div>
                      <div
                        className={`text-xs mt-1 ${
                          vybeMode ? 'text-purple-200/70' : 'text-zinc-500'
                        }`}
                      >
                        <span>{act.location}</span>
                        <span
                          className={`mx-1.5 ${
                            vybeMode ? 'text-purple-400/40' : 'text-zinc-300'
                          }`}
                          aria-hidden="true"
                        >
                          ·
                        </span>
                        <span>{act.category}</span>
                        {act.pointsAvailable && (
                          <>
                            <span
                              className={`mx-1.5 ${
                                vybeMode
                                  ? 'text-purple-400/40'
                                  : 'text-zinc-300'
                              }`}
                              aria-hidden="true"
                            >
                              ·
                            </span>
                            <span
                              className={`font-mono font-bold ${
                                vybeMode ? 'text-[#ffd600]' : 'text-[#6D28D9]'
                              }`}
                            >
                              +{act.pointsAvailable} pts
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <motion.button
                      whileTap={{ scale: 0.88 }}
                      onClick={() => toggleBookmarkActivity(act.id)}
                      className={`p-2 rounded-full transition-colors cursor-pointer ${
                        isSaved
                          ? vybeMode
                            ? 'text-[#ffd600] bg-white/10'
                            : 'text-[#6D28D9] bg-purple-50'
                          : vybeMode
                          ? 'text-purple-300/50 hover:text-white hover:bg-white/10'
                          : 'text-zinc-300 hover:text-zinc-700 hover:bg-zinc-100'
                      }`}
                      title={isSaved ? 'Saved' : 'Save session'}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-4 h-4" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </motion.button>
                    <button
                      onClick={() =>
                        setExpandedId(isExpanded ? null : act.id)
                      }
                      className={`p-2 rounded-full transition-colors cursor-pointer ${
                        vybeMode
                          ? 'text-purple-300/70 hover:text-white hover:bg-white/10'
                          : 'text-zinc-400 hover:text-zinc-950 hover:bg-zinc-100'
                      }`}
                      aria-label="Toggle session details"
                    >
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </button>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div
                        className={`px-5 sm:px-7 pb-6 pt-1 sm:pl-[168px] text-sm space-y-2.5 ${
                          vybeMode ? 'text-purple-200/80' : 'text-zinc-500'
                        }`}
                      >
                        <p className="leading-relaxed max-w-2xl">
                          {act.description}
                        </p>
                        <div
                          className={`text-xs font-mono ${
                            vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
                          }`}
                        >
                          {act.startTime} – {act.endTime}
                          {act.dressCode ? ` · Attire: ${act.dressCode}` : ''}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
