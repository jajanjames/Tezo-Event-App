import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  MapPin,
  Navigation,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { useOuting } from '../../context/OutingContext';
import {
  FACILITY_ZONES,
  OUTING_META,
  OUTING_PHOTOS,
  PACKING_CHECKLIST,
  ROUTE_CHECKPOINTS,
  THEME_DATA,
} from '../../data/initialOutingData';
import { WireframeMediaBox } from '../WireframeMediaBox';

export type InfoSubTab = 'all' | 'updates' | 'venue' | 'theme';

export const EventInfoModule: React.FC = () => {
  const {
    announcements,
    markAnnouncementRead,
    markAllAnnouncementsRead,
    checkedPackingIds,
    togglePackingItem,
    infoSubTab,
    setInfoSubTab,
    setActiveModule,
    vybeMode,
  } = useOuting();

  const [expandedAnnId, setExpandedAnnId] = useState<string | null>(
    announcements[0]?.id || null
  );
  const [selectedZoneId, setSelectedZoneId] = useState<string>(
    FACILITY_ZONES[0].id
  );
  const [showChecklist, setShowChecklist] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [activePoster, setActivePoster] = useState<
    (typeof THEME_DATA.posters)[0] | null
  >(null);
  const subTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (infoSubTab === 'updates' && announcements[0]) {
      setExpandedAnnId(announcements[0].id);
    }
  }, [infoSubTab, announcements]);

  useEffect(() => {
    if (!activePoster) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePoster(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePoster]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveChapterIdx(
        (prev) => (prev + 1) % THEME_DATA.videoTeaser.chapters.length
      );
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const unreadCount = announcements.filter((a) => !a.isRead).length;
  const activeZone =
    FACILITY_ZONES.find((z) => z.id === selectedZoneId) || FACILITY_ZONES[0];

  const handleToggleAnn = (id: string) => {
    setExpandedAnnId(expandedAnnId === id ? null : id);
    markAnnouncementRead(id);
  };

  const showUpdates = infoSubTab === 'all' || infoSubTab === 'updates';
  const showVenue = infoSubTab === 'all' || infoSubTab === 'venue';
  const showTheme = infoSubTab === 'all' || infoSubTab === 'theme';

  const tabs: { id: InfoSubTab; label: string; badge?: number }[] = [
    { id: 'all', label: 'All Info' },
    { id: 'updates', label: 'Updates', badge: unreadCount || undefined },
    { id: 'venue', label: 'Venue & Travel' },
    { id: 'theme', label: 'Theme & Art' },
  ];

  return (
    <div className="space-y-9">
      {/* Header + Unified Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div
            className={`text-xs font-semibold uppercase tracking-wider mb-1.5 ${
              vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
            }`}
          >
            Event Info
          </div>
          <h1
            className={`font-display font-extrabold tracking-tight ${
              vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
            }`}
            style={{ fontSize: 'clamp(1.85rem, 1.35rem + 2vw, 2.75rem)' }}
          >
            Updates, Venue & Theme
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Filter event information"
          className={`grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 rounded-2xl border w-full md:w-auto ${
            vybeMode
              ? 'bg-[#210045]/80 border-white/12'
              : 'bg-white border-[#E5E0D8]'
          }`}
        >
          {tabs.map((tab, idx) => {
            const isSelected = infoSubTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  subTabRefs.current[idx] = el;
                }}
                role="tab"
                type="button"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onKeyDown={(e) => {
                  let nextIdx: number | null = null;
                  if (e.key === 'ArrowRight')
                    nextIdx = (idx + 1) % tabs.length;
                  else if (e.key === 'ArrowLeft')
                    nextIdx = (idx - 1 + tabs.length) % tabs.length;
                  else if (e.key === 'Home') nextIdx = 0;
                  else if (e.key === 'End') nextIdx = tabs.length - 1;
                  if (nextIdx !== null) {
                    e.preventDefault();
                    setInfoSubTab(tabs[nextIdx].id);
                    subTabRefs.current[nextIdx]?.focus();
                  }
                }}
                onClick={() => setInfoSubTab(tab.id)}
                className={`relative min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5 ${
                  isSelected
                    ? 'text-white font-bold'
                    : vybeMode
                    ? 'text-[#EAD9F5]/80 hover:text-[#FFF8EC]'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="eventInfoSubTabPill"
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
                <span className="relative z-10">{tab.label}</span>
                {tab.badge && tab.badge > 0 && (
                  <span
                    className={`relative z-10 px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold leading-none ${
                      isSelected
                        ? 'bg-[#FFD400] text-[#1D003B]'
                        : vybeMode
                        ? 'bg-[#FFD400] text-[#1D003B]'
                        : 'bg-[#E11D48] text-white'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 1: UPDATES & ANNOUNCEMENTS */}
      {showUpdates && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              className={`text-xl font-display font-bold ${
                vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
              }`}
            >
              Announcements
            </h2>

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllAnnouncementsRead}
                className={`min-h-[38px] text-xs font-semibold transition-colors cursor-pointer ${
                  vybeMode
                    ? 'text-[#FFD400] hover:text-[#FFF8EC]'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                Mark all as read ({unreadCount})
              </button>
            )}
          </div>

          <div
            className={`studio-card rounded-3xl divide-y overflow-hidden ${
              vybeMode ? 'divide-white/10' : 'divide-[#E5E0D8]'
            }`}
          >
            {announcements.map((ann) => {
              const isExpanded = expandedAnnId === ann.id;
              return (
                <div
                  key={ann.id}
                  className={`transition-colors ${
                    vybeMode ? 'hover:bg-white/[0.04]' : 'hover:bg-[#F7F5F2]/80'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleToggleAnn(ann.id)}
                    aria-expanded={isExpanded}
                    className="w-full px-5 sm:px-7 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div
                        className={`text-xs mb-1 ${
                          vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                        }`}
                      >
                        <span
                          className={`font-semibold ${
                            vybeMode ? 'text-[#FFD400]' : 'text-[#18181B]'
                          }`}
                        >
                          {ann.category}
                        </span>
                        <span className="mx-1.5 opacity-40" aria-hidden="true">
                          ·
                        </span>
                        <span>{ann.timestamp}</span>
                        {!ann.isRead && (
                          <>
                            <span
                              className="mx-1.5 opacity-40"
                              aria-hidden="true"
                            >
                              ·
                            </span>
                            <span
                              className={`font-semibold ${
                                vybeMode ? 'text-[#FF2A85]' : 'text-[#E11D48]'
                              }`}
                            >
                              New
                            </span>
                          </>
                        )}
                      </div>
                      <h3
                        className={`text-[15px] sm:text-base font-bold ${
                          vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
                        }`}
                      >
                        {ann.title}
                      </h3>
                    </div>

                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`p-2 rounded-full shrink-0 ${
                        vybeMode ? 'text-[#EAD9F5]' : 'text-[#71717A]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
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
                          className={`px-5 sm:px-7 pb-5 pt-1 text-sm ${
                            vybeMode ? 'text-[#EAD9F5]/85' : 'text-[#52525B]'
                          }`}
                        >
                          <p className="leading-relaxed max-w-2xl">
                            {ann.message}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`text-xs ${
                                vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                              }`}
                            >
                              {ann.author} · {ann.authorRole}
                            </span>

                            {ann.relatedModule && (
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveModule(ann.relatedModule!);
                                  window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className={`text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                                  vybeMode
                                    ? 'text-[#FFD400] hover:text-[#FFF8EC]'
                                    : 'text-[#5B21B6] hover:text-[#18181B]'
                                }`}
                              >
                                <span>
                                  Open{' '}
                                  {ann.relatedModule === 'destination'
                                    ? 'Venue & Travel'
                                    : ann.relatedModule === 'teams'
                                    ? 'Teams'
                                    : ann.relatedModule === 'schedule'
                                    ? 'Schedule'
                                    : 'Leaderboard'}
                                </span>
                                <ArrowUpRight
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION 2: VENUE, TRAVEL & FACILITIES */}
      {showVenue && (
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2
                className={`text-xl sm:text-2xl font-display font-extrabold tracking-tight ${
                  vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
                }`}
              >
                {OUTING_META.venueName}
              </h2>
              <p
                className={`text-sm mt-1 flex flex-wrap items-center gap-1.5 ${
                  vybeMode ? 'text-[#EAD9F5]/80' : 'text-[#52525B]'
                }`}
              >
                <MapPin
                  className={`w-3.5 h-3.5 shrink-0 ${
                    vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
                  }`}
                  aria-hidden="true"
                />
                <span>{OUTING_META.venueLocation}</span>
                <span className="mx-1 opacity-40" aria-hidden="true">
                  ·
                </span>
                <span>{OUTING_META.travelDuration}</span>
              </p>
            </div>

            <a
              href={OUTING_META.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`min-h-[42px] self-start md:self-auto px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                vybeMode
                  ? 'bg-gradient-to-r from-[#FFD400] to-[#FF9E00] text-[#1D003B] hover:brightness-105'
                  : 'bg-[#18181B] text-white hover:bg-[#5B21B6]'
              }`}
            >
              <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
              Get Directions
            </a>
          </div>

          {/* Resort Hero Photo + Travel Checkpoints */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-5 rounded-3xl overflow-hidden studio-card">
              <img
                src={OUTING_PHOTOS.resortPavilion}
                alt={OUTING_META.venueName}
                className="w-full h-full min-h-[220px] object-cover"
              />
            </div>

            <div className="lg:col-span-7 studio-card rounded-3xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3
                    className={`text-base font-display font-bold ${
                      vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
                    }`}
                  >
                    Charter Coach Route
                  </h3>
                  <p
                    className={`text-xs mt-0.5 ${
                      vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                    }`}
                  >
                    {OUTING_META.departureHub} · {OUTING_META.distanceDisplay}
                  </p>
                </div>
                <span
                  className={`text-xs font-mono ${
                    vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
                  }`}
                >
                  {OUTING_META.assemblyTime}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ROUTE_CHECKPOINTS.map((cp) => (
                  <div
                    key={cp.step}
                    className={`p-3.5 rounded-2xl border ${
                      vybeMode
                        ? 'bg-white/[0.05] border-white/10'
                        : 'bg-[#F7F5F2] border-[#E5E0D8]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md ${
                          vybeMode
                            ? 'bg-[#FFD400]/20 text-[#FFD400]'
                            : 'bg-[#EFECE6] text-[#18181B]'
                        }`}
                      >
                        STEP {cp.step}
                      </span>
                      <span
                        className={`text-xs font-mono font-semibold ${
                          vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
                        }`}
                      >
                        {cp.time}
                      </span>
                    </div>
                    <div
                      className={`text-sm font-bold ${
                        vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
                      }`}
                    >
                      {cp.place}
                    </div>
                    <p
                      className={`text-xs mt-1 leading-relaxed ${
                        vybeMode ? 'text-[#C4A3DB]' : 'text-[#52525B]'
                      }`}
                    >
                      {cp.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Spaces & Facilities */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3
                className={`text-lg font-display font-bold ${
                  vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
                }`}
              >
                Spaces & Facilities
              </h3>

              <div className="flex flex-wrap items-center gap-1.5">
                {FACILITY_ZONES.map((zone) => {
                  const isSelected = zone.id === activeZone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelectedZoneId(zone.id)}
                      className={`relative min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'text-white font-bold border-transparent'
                          : vybeMode
                          ? 'text-[#EAD9F5]/80 hover:text-[#FFF8EC] bg-white/[0.06] border-white/12'
                          : 'text-[#52525B] hover:text-[#18181B] bg-white border-[#E5E0D8]'
                      }`}
                    >
                      {isSelected && (
                        <motion.div
                          layoutId="eventInfoZonePill"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 34,
                          }}
                          className={`absolute inset-0 rounded-full ${
                            vybeMode
                              ? 'bg-gradient-to-r from-[#E61E7A] via-[#FF5E4D] to-[#FFA800]'
                              : 'bg-[#18181B]'
                          }`}
                        />
                      )}
                      <span className="relative z-10">
                        {zone.wireframeLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeZone.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="studio-card rounded-3xl p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
              >
                <div className="md:col-span-5">
                  <div className="aspect-video rounded-2xl overflow-hidden bg-black/20">
                    <img
                      src={activeZone.imageSrc || OUTING_PHOTOS.resortPavilion}
                      alt={activeZone.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="md:col-span-7 px-1 sm:px-2 space-y-3">
                  <div>
                    <div
                      className={`text-xs font-medium mb-1 ${
                        vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
                      }`}
                    >
                      {activeZone.category} · {activeZone.capacity}
                    </div>
                    <h4
                      className={`text-lg sm:text-xl font-display font-bold ${
                        vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
                      }`}
                    >
                      {activeZone.name}
                    </h4>
                    <p
                      className={`text-sm mt-1.5 leading-relaxed ${
                        vybeMode ? 'text-[#EAD9F5]/85' : 'text-[#52525B]'
                      }`}
                    >
                      {activeZone.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeZone.highlights.map((hl) => (
                      <span
                        key={hl}
                        className={`text-xs font-medium px-3 py-1 rounded-full border ${
                          vybeMode
                            ? 'bg-white/[0.06] border-white/12 text-[#FFF8EC]'
                            : 'bg-[#F7F5F2] border-[#E5E0D8] text-[#18181B]'
                        }`}
                      >
                        {hl}
                      </span>
                    ))}
                  </div>

                  <div
                    className={`text-xs font-mono ${
                      vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                    }`}
                  >
                    Hours: {activeZone.operatingHours}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Collapsible Packing Checklist */}
          <div className="studio-card rounded-3xl p-5 sm:p-6">
            <button
              type="button"
              onClick={() => setShowChecklist(!showChecklist)}
              aria-expanded={showChecklist}
              className="w-full flex items-center justify-between text-left cursor-pointer group"
            >
              <div>
                <h3
                  className={`text-base font-display font-bold transition-colors ${
                    vybeMode
                      ? 'text-[#FFF8EC] group-hover:text-[#FFD400]'
                      : 'text-[#18181B] group-hover:text-[#5B21B6]'
                  }`}
                >
                  Packing Checklist
                </h3>
                <p
                  className={`text-xs mt-0.5 ${
                    vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                  }`}
                >
                  {checkedPackingIds.length} of {PACKING_CHECKLIST.length}{' '}
                  essentials ready
                </p>
              </div>
              <motion.div
                animate={{ rotate: showChecklist ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className={`p-2 rounded-full ${
                  vybeMode ? 'text-[#EAD9F5]' : 'text-[#52525B]'
                }`}
              >
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {showChecklist && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <div
                    className={`mt-4 border-t divide-y ${
                      vybeMode
                        ? 'border-white/10 divide-white/10'
                        : 'border-[#E5E0D8] divide-[#E5E0D8]'
                    }`}
                  >
                    {PACKING_CHECKLIST.map((pack) => {
                      const isChecked = checkedPackingIds.includes(pack.id);
                      return (
                        <button
                          key={pack.id}
                          type="button"
                          onClick={() => togglePackingItem(pack.id)}
                          className="w-full py-3.5 text-left flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
                                isChecked
                                  ? vybeMode
                                    ? 'bg-[#FFD400] border-[#FFD400] text-[#1D003B]'
                                    : 'bg-[#18181B] border-[#18181B] text-white'
                                  : vybeMode
                                  ? 'border-white/25 bg-white/5'
                                  : 'border-[#CFC8BC] bg-white'
                              }`}
                            >
                              {isChecked && (
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                            </span>
                            <span
                              className={`text-sm ${
                                isChecked
                                  ? 'line-through opacity-50'
                                  : ''
                              }`}
                            >
                              {pack.item}
                            </span>
                          </div>
                          <span
                            className={`text-[11px] shrink-0 ${
                              vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                            }`}
                          >
                            {pack.category}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      )}

      {/* SECTION 3: THEME REVEAL, PILLARS & POSTERS */}
      {showTheme && (
        <section className="space-y-6">
          <div className="max-w-3xl">
            <h2
              className={`text-xl sm:text-2xl font-display font-extrabold tracking-tight ${
                vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
              }`}
            >
              VYBE 2026 Theme & Key Art
            </h2>
            <p
              className={`text-sm mt-2 leading-relaxed ${
                vybeMode ? 'text-[#EAD9F5]/85' : 'text-[#52525B]'
              }`}
            >
              {THEME_DATA.narrative}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {THEME_DATA.pillars.map((pillar) => (
              <div key={pillar.code} className="studio-card rounded-2xl p-5">
                <div
                  className={`text-xs font-mono font-bold mb-2 ${
                    vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
                  }`}
                >
                  {pillar.code}
                </div>
                <h3
                  className={`text-sm font-bold mb-1.5 ${
                    vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
                  }`}
                >
                  {pillar.title}
                </h3>
                <p
                  className={`text-xs leading-relaxed ${
                    vybeMode ? 'text-[#C4A3DB]' : 'text-[#52525B]'
                  }`}
                >
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Official Reveal Film Teaser */}
          <div className="space-y-3">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h3
                  className={`text-base font-display font-bold ${
                    vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
                  }`}
                >
                  Official Reveal Film
                </h3>
                <p
                  className={`text-xs mt-0.5 ${
                    vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                  }`}
                >
                  {THEME_DATA.videoTeaser.title}
                </p>
              </div>
              <span
                className={`text-xs font-mono ${
                  vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                }`}
              >
                {THEME_DATA.videoTeaser.duration}
              </span>
            </div>

            <WireframeMediaBox
              label={THEME_DATA.videoTeaser.title}
              aspectRatio="21:9"
              mediaType="video"
              duration={THEME_DATA.videoTeaser.duration}
              imageSrc={OUTING_PHOTOS.resortPavilion}
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-5 py-3 rounded-full bg-white/95 backdrop-blur-md text-zinc-950 text-xs font-bold shadow-lg inline-flex items-center gap-2.5 cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 text-[#E61E7A]" aria-hidden="true" />
                    <span>
                      Playing · {THEME_DATA.videoTeaser.chapters[activeChapterIdx]?.label}
                    </span>
                  </>
                ) : (
                  <>
                    <Play
                      className="w-4 h-4 fill-current text-[#5B21B6]"
                      aria-hidden="true"
                    />
                    <span>Play Reveal Film</span>
                  </>
                )}
              </motion.button>
            </WireframeMediaBox>

            {/* Teaser Chapters Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {THEME_DATA.videoTeaser.chapters.map((ch, idx) => {
                const active = isPlaying && activeChapterIdx === idx;
                return (
                  <button
                    key={ch.time}
                    type="button"
                    onClick={() => {
                      setActiveChapterIdx(idx);
                      setIsPlaying(true);
                    }}
                    className={`p-3 rounded-2xl border text-left transition-colors cursor-pointer ${
                      active
                        ? vybeMode
                          ? 'bg-[#E61E7A]/25 border-[#FFD400]/55 text-[#FFF8EC]'
                          : 'bg-[#18181B] border-[#18181B] text-white'
                        : vybeMode
                        ? 'bg-white/[0.04] border-white/10 text-[#EAD9F5]/80 hover:border-white/25'
                        : 'bg-white border-[#E5E0D8] text-[#52525B] hover:border-[#CFC8BC]'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-mono font-bold ${
                        active
                          ? vybeMode
                            ? 'text-[#FFD400]'
                            : 'text-[#FFD400]'
                          : vybeMode
                          ? 'text-[#FFD400]/80'
                          : 'text-[#5B21B6]'
                      }`}
                    >
                      {ch.time}
                    </div>
                    <div className="text-xs font-semibold mt-0.5 truncate">
                      {ch.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Key Art & Event Posters */}
          <div className="space-y-3">
            <h3
              className={`text-base font-display font-bold ${
                vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
              }`}
            >
              Key Art & Event Posters
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {THEME_DATA.posters.map((poster) => (
                <motion.button
                  key={poster.id}
                  type="button"
                  whileHover={{ y: -3 }}
                  onClick={() => setActivePoster(poster)}
                  className="group text-left cursor-pointer"
                >
                  <WireframeMediaBox
                    label={poster.title}
                    aspectRatio="16:9"
                    mediaType="poster"
                    imageSrc={poster.imageSrc}
                  />
                  <div className="mt-2.5 px-0.5">
                    <div
                      className={`text-sm font-semibold transition-colors ${
                        vybeMode
                          ? 'text-[#FFF8EC] group-hover:text-[#FFD400]'
                          : 'text-[#18181B] group-hover:text-[#5B21B6]'
                      }`}
                    >
                      {poster.title}
                    </div>
                    <div
                      className={`text-xs mt-0.5 line-clamp-1 ${
                        vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
                      }`}
                    >
                      {poster.caption}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Poster Preview Lightbox */}
      <AnimatePresence>
        {activePoster && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePoster(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activePoster.title}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`rounded-3xl max-w-2xl w-full p-5 shadow-2xl border ${
                vybeMode
                  ? 'bg-[#26004D] border-white/15 text-[#FFF8EC]'
                  : 'bg-white border-[#E5E0D8] text-[#18181B]'
              }`}
            >
              <div className="flex items-center justify-between mb-3 px-1">
                <h3 className="text-sm font-bold">{activePoster.title}</h3>
                <button
                  type="button"
                  onClick={() => setActivePoster(null)}
                  aria-label="Close poster dialog"
                  className={`min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center cursor-pointer ${
                    vybeMode
                      ? 'text-[#EAD9F5] hover:bg-white/10'
                      : 'text-[#52525B] hover:bg-[#EFECE6]'
                  }`}
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <WireframeMediaBox
                label={activePoster.title}
                aspectRatio="16:9"
                mediaType="poster"
                imageSrc={activePoster.imageSrc}
              />
              <p
                className={`text-sm mt-3.5 px-1 leading-relaxed ${
                  vybeMode ? 'text-[#EAD9F5]/85' : 'text-[#52525B]'
                }`}
              >
                {activePoster.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
