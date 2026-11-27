import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useOuting } from '../../context/OutingContext';

export const AnnouncementsModule: React.FC = () => {
  const {
    announcements,
    markAnnouncementRead,
    markAllAnnouncementsRead,
    vybeMode,
  } = useOuting();

  const [expandedId, setExpandedId] = useState<string | null>(
    announcements[0]?.id || null
  );

  const unreadCount = announcements.filter((a) => !a.isRead).length;

  const handleToggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
    markAnnouncementRead(id);
  };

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
            Updates
          </div>
          <h1
            className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${
              vybeMode ? 'text-white' : 'text-zinc-950'
            }`}
          >
            Announcements
          </h1>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllAnnouncementsRead}
            className={`text-xs font-semibold transition-colors self-start sm:self-auto cursor-pointer ${
              vybeMode
                ? 'text-[#ffd600] hover:text-white'
                : 'text-zinc-500 hover:text-zinc-950'
            }`}
          >
            Mark all as read ({unreadCount})
          </button>
        )}
      </div>

      {/* Unified Editorial Hairline Feed */}
      <div
        className={`studio-card rounded-3xl divide-y overflow-hidden ${
          vybeMode ? 'divide-[#b166ff]/15' : 'divide-zinc-100'
        }`}
      >
        {announcements.map((ann) => {
          const isExpanded = expandedId === ann.id;
          return (
            <div
              key={ann.id}
              className={`transition-colors ${
                vybeMode ? 'hover:bg-white/[0.03]' : 'hover:bg-zinc-50/70'
              }`}
            >
              <button
                onClick={() => handleToggle(ann.id)}
                className="w-full px-6 sm:px-8 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="min-w-0">
                  <div
                    className={`text-xs mb-1 ${
                      vybeMode ? 'text-purple-300/65' : 'text-zinc-400'
                    }`}
                  >
                    <span
                      className={`font-semibold ${
                        vybeMode ? 'text-[#ffd600]' : 'text-zinc-700'
                      }`}
                    >
                      {ann.category}
                    </span>
                    <span
                      className={`mx-1.5 ${
                        vybeMode ? 'text-purple-400/40' : 'text-zinc-300'
                      }`}
                      aria-hidden="true"
                    >
                      ·
                    </span>
                    <span>{ann.timestamp}</span>
                    {!ann.isRead && (
                      <>
                        <span
                          className={`mx-1.5 ${
                            vybeMode ? 'text-purple-400/40' : 'text-zinc-300'
                          }`}
                          aria-hidden="true"
                        >
                          ·
                        </span>
                        <span className="font-semibold text-[#ff1f8f]">
                          New
                        </span>
                      </>
                    )}
                  </div>
                  <h2
                    className={`text-[15px] sm:text-base font-bold ${
                      vybeMode ? 'text-white' : 'text-zinc-950'
                    }`}
                  >
                    {ann.title}
                  </h2>
                </div>

                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className={`p-2 rounded-full shrink-0 ${
                    vybeMode ? 'text-purple-300/70' : 'text-zinc-400'
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
              </button>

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
                      className={`px-6 sm:px-8 pb-6 pt-1 text-sm ${
                        vybeMode ? 'text-purple-200/80' : 'text-zinc-500'
                      }`}
                    >
                      <p className="leading-relaxed max-w-2xl">{ann.message}</p>
                      <div
                        className={`text-xs mt-3 ${
                          vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
                        }`}
                      >
                        {ann.author} · {ann.authorRole}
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
