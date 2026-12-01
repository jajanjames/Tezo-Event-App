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
              vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
            }`}
          >
            Schedule
          </div>
          <h1
            className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${
              vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
            }`}
          >
            Three-Day Itinerary
          </h1>
        </div>

        <button
          onClick={() => setOnlySaved(!onlySaved)}
          className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold border transition-colors inline-flex items-center justify-center gap-1.5 self-start sm:self-auto cursor-pointer whitespace-nowrap ${
            onlySaved
              ? vybeMode
                ? 'bg-gradient-to-r from-[#FFD400] to-[#FF9E00] text-[#1D003B] border-[#FFD400]'
                : 'bg-[#18181B] text-white border-[#18181B]'
              : vybeMode
              ? 'bg-white/[0.08] text-[#FFF8EC] border-white/15 hover:border-[#FFD400]'
              : 'bg-white text-[#18181B] border-[#E5E0D8] hover:border-[#CFC8BC]'
            }`}
        >
          <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
          Saved ({bookmarkedIds.length})
        </button>
      </div>

      {/* Minimal Day Tabs */}
      {!onlySaved && (
        <div
          className={`grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 rounded-2xl border w-full sm:w-auto ${
            vybeMode ? 'bg-[#210045]/80 border-white/12' : 'bg-white border-[#E5E0D8]'
          }`}
        >
          {days.map((d) => {
            const isSelected = activeDay === d.id;
            return (
              <button
                key={d.id}
                onClick={() => setActiveDay(d.id)}
                className={`relative min-h-[42px] px-3 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'text-white font-bold'
                    : vybeMode
                    ? 'text-[#EAD9F5]/80 hover:text-[#FFF8EC]'
                    : 'text-[#52525B] hover:text-[#18181B]'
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
                    className={`absolute inset-0 rounded-xl ${
                      vybeMode
                        ? 'bg-gradient-to-r from-[#E61E7A] via-[#FF5E4D] to-[#FFA800]'
                        : 'bg-[#18181B]'
                    }`}
                  />
                )}
                <span className="relative z-10">
                  {d.label}{' '}
                  <span
                    className={`hidden sm:inline font-normal ml-1 ${
                      isSelected
                        ? 'text-white/80'
                        : vybeMode
                        ? 'text-[#C4A3DB]'
                        : 'text-[#71717A]'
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
            className={`text-sm mb-4 ${vybeMode ? 'text-purple-200/70' : 'text-zinc-500'
              }`}
          >
            No saved sessions yet. Bookmark any session to keep it handy.
          </p>
          <button
            onClick={() => setOnlySaved(false)}
            className={`px-4 py-2 text-xs font-semibold rounded-xl cursor-pointer ${vybeMode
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
            vybeMode ? 'divide-white/10' : 'divide-[#E5E0D8]'
          }`}
        >
          {visibleActivities.map((act) => {
            const isExpanded = expandedId === act.id;
            const isSaved = bookmarkedIds.includes(act.id);

            return (
              <div
                key={act.id}
                className={`transition-colors ${
                  vybeMode ? 'hover:bg-white/[0.04]' : 'hover:bg-[#F7F5F2]/80'
                }`}
              >
                <div className="px-4 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-3 sm:gap-4">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedId(isExpanded ? null : act.id)
                    }
                    className="flex-1 text-left flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-8 min-w-0 cursor-pointer"
                  >
                    <div
                      className={`text-xs font-mono font-medium sm:w-28 shrink-0 ${
                        vybeMode ? 'text-[#EAD9F5]/80' : 'text-[#52525B]'
                      }`}
                    >
                      {act.startTime}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-[15px] font-bold leading-snug ${
                          vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
                        }`}
                      >
                        {act.title}
                      </div>
                      <div
                        className={`text-xs mt-1 ${
                          vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                        }`}
                      >
                        <span>{act.location}</span>
                        <span
                          className={`mx-1.5 ${
                            vybeMode ? 'text-white/25' : 'text-[#CFC8BC]'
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
                                  ? 'text-white/25'
                                  : 'text-[#CFC8BC]'
                              }`}
                              aria-hidden="true"
                            >
                              ·
                            </span>
                            <span
                              className={`font-mono font-bold ${
                                vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
                              }`}
                            >
                              +{act.pointsAvailable} pts
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-1 shrink-0">
                    <motion.button
                      whileTap={{ scale: 0.88 }}
                      onClick={() => toggleBookmarkActivity(act.id)}
                      aria-label={isSaved ? 'Remove saved session' : 'Save session'}
                      className={`min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                        isSaved
                          ? vybeMode
                            ? 'text-[#FFD400] bg-white/10'
                            : 'text-[#5B21B6] bg-[#EFECE6]'
                          : vybeMode
                          ? 'text-[#C4A3DB] hover:text-[#FFF8EC] hover:bg-white/10'
                          : 'text-[#71717A] hover:text-[#18181B] hover:bg-[#EFECE6]'
                        }`}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Bookmark className="w-4 h-4" aria-hidden="true" />
                      )}
                    </motion.button>
                    <button
                      onClick={() =>
                        setExpandedId(isExpanded ? null : act.id)
                      }
                      aria-expanded={isExpanded}
                      className={`min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                        vybeMode
                          ? 'text-[#EAD9F5] hover:text-[#FFF8EC] hover:bg-white/10'
                          : 'text-[#52525B] hover:text-[#18181B] hover:bg-[#EFECE6]'
                      }`}
                      aria-label="Toggle session details"
                    >
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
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
                        className={`px-5 sm:px-7 pb-6 pt-1 sm:pl-[168px] text-sm space-y-2.5 ${vybeMode ? 'text-purple-200/80' : 'text-zinc-500'
                          }`}
                      >
                        <p className="leading-relaxed max-w-2xl">
                          {act.description}
                        </p>
                        <div
                          className={`text-xs font-mono ${vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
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
