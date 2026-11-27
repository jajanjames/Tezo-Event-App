import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, MapPin, Navigation } from 'lucide-react';
import { useOuting } from '../../context/OutingContext';
import {
  FACILITY_ZONES,
  OUTING_META,
  OUTING_PHOTOS,
  PACKING_CHECKLIST,
  ROUTE_CHECKPOINTS,
} from '../../data/initialOutingData';

export const DestinationModule: React.FC = () => {
  const { checkedPackingIds, togglePackingItem, vybeMode } = useOuting();
  const [selectedZoneId, setSelectedZoneId] = useState<string>(
    FACILITY_ZONES[0].id
  );
  const [showChecklist, setShowChecklist] = useState(false);

  const activeZone =
    FACILITY_ZONES.find((z) => z.id === selectedZoneId) || FACILITY_ZONES[0];

  return (
    <div className="space-y-10">
      {/* Open Editorial Venue Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div
            className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
              vybeMode ? 'text-[#ff1f8f]' : 'text-[#6D28D9]'
            }`}
          >
            Destination & Directions
          </div>
          <h1
            className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${
              vybeMode ? 'text-white' : 'text-zinc-950'
            }`}
          >
            {OUTING_META.venueName}
          </h1>
          <p
            className={`text-sm mt-2 flex items-center gap-1.5 ${
              vybeMode ? 'text-purple-200/75' : 'text-zinc-500'
            }`}
          >
            <MapPin
              className={`w-3.5 h-3.5 shrink-0 ${
                vybeMode ? 'text-[#ffd600]' : 'text-zinc-400'
              }`}
            />
            <span>{OUTING_META.venueLocation}</span>
            <span
              className={`mx-1.5 ${
                vybeMode ? 'text-purple-400/40' : 'text-zinc-300'
              }`}
              aria-hidden="true"
            >
              /
            </span>
            <span>{OUTING_META.travelDuration}</span>
          </p>
        </div>

        <a
          href={OUTING_META.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`self-start md:self-auto px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
            vybeMode
              ? 'bg-[#ffd600] text-[#120424] hover:bg-[#ffe033]'
              : 'bg-zinc-950 text-white hover:bg-[#5B21B6]'
          }`}
        >
          <Navigation className="w-3.5 h-3.5" />
          Get Directions
        </a>
      </div>

      {/* Full-Bleed Resort Photograph */}
      <div className="rounded-3xl overflow-hidden studio-card">
        <img
          src={OUTING_PHOTOS.resortPavilion}
          alt={OUTING_META.venueName}
          className="w-full aspect-[16/9] sm:aspect-[21/9] object-cover"
        />
      </div>

      {/* Route & Travel Timeline Banner */}
      <div className="studio-card rounded-3xl p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2
              className={`text-lg font-display font-bold ${
                vybeMode ? 'text-white' : 'text-zinc-950'
              }`}
            >
              Travel Route & Charter Coach Schedule
            </h2>
            <p
              className={`text-xs mt-0.5 ${
                vybeMode ? 'text-purple-200/70' : 'text-zinc-500'
              }`}
            >
              {OUTING_META.departureHub} · {OUTING_META.distanceDisplay}
            </p>
          </div>
          <span
            className={`text-xs font-mono ${
              vybeMode ? 'text-[#ffd600]' : 'text-zinc-500'
            }`}
          >
            {OUTING_META.assemblyTime}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ROUTE_CHECKPOINTS.map((cp) => (
            <div
              key={cp.step}
              className={`p-4 rounded-2xl border ${
                vybeMode
                  ? 'bg-[#230842]/70 border-[#b166ff]/20'
                  : 'bg-zinc-50 border-zinc-200/70'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md ${
                    vybeMode
                      ? 'bg-[#ff1f8f]/20 text-[#ff1f8f]'
                      : 'bg-zinc-200 text-zinc-700'
                  }`}
                >
                  STEP {cp.step}
                </span>
                <span
                  className={`text-xs font-mono font-semibold ${
                    vybeMode ? 'text-[#ffd600]' : 'text-zinc-600'
                  }`}
                >
                  {cp.time}
                </span>
              </div>
              <div
                className={`text-sm font-bold ${
                  vybeMode ? 'text-white' : 'text-zinc-950'
                }`}
              >
                {cp.place}
              </div>
              <p
                className={`text-xs mt-1 leading-relaxed ${
                  vybeMode ? 'text-purple-200/70' : 'text-zinc-500'
                }`}
              >
                {cp.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Resort Spaces Stage */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2
            className={`text-lg font-display font-bold ${
              vybeMode ? 'text-white' : 'text-zinc-950'
            }`}
          >
            Spaces & Facilities
          </h2>

          {/* Minimal Pill Selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            {FACILITY_ZONES.map((zone) => {
              const isSelected = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  onClick={() => setSelectedZoneId(zone.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'text-white'
                      : vybeMode
                      ? 'text-purple-200/75 hover:text-white bg-[#230842]'
                      : 'text-zinc-600 hover:text-zinc-950 bg-zinc-100/80 hover:bg-zinc-200/70'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="destinationZonePill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className={`absolute inset-0 rounded-full ${
                        vybeMode
                          ? 'bg-gradient-to-r from-[#701a45] to-[#ff1f8f]'
                          : 'bg-zinc-950'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{zone.wireframeLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Single Clean Spotlight Stage for Active Facility */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeZone.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="studio-card rounded-3xl p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          >
            <div className="md:col-span-6">
              <div className="aspect-video rounded-2xl overflow-hidden bg-zinc-900">
                <img
                  src={activeZone.imageSrc || OUTING_PHOTOS.resortPavilion}
                  alt={activeZone.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="md:col-span-6 px-1 sm:px-2 space-y-4">
              <div>
                <div
                  className={`text-xs font-medium mb-1 ${
                    vybeMode ? 'text-[#ffd600]' : 'text-zinc-400'
                  }`}
                >
                  {activeZone.category} · {activeZone.capacity}
                </div>
                <h3
                  className={`text-xl font-display font-bold ${
                    vybeMode ? 'text-white' : 'text-zinc-950'
                  }`}
                >
                  {activeZone.name}
                </h3>
                <p
                  className={`text-sm mt-2 leading-relaxed ${
                    vybeMode ? 'text-purple-200/75' : 'text-zinc-500'
                  }`}
                >
                  {activeZone.summary}
                </p>
              </div>

              <div
                className={`pt-4 border-t space-y-2 ${
                  vybeMode ? 'border-[#b166ff]/15' : 'border-zinc-100'
                }`}
              >
                {activeZone.highlights.map((hl) => (
                  <div
                    key={hl}
                    className={`text-xs font-medium flex items-center gap-2 ${
                      vybeMode ? 'text-purple-100' : 'text-zinc-700'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff1f8f] shrink-0" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              <div
                className={`text-xs font-mono pt-1 ${
                  vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
                }`}
              >
                Hours: {activeZone.operatingHours}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Minimal Collapsible Packing Checklist */}
      <div
        className={`border-t pt-6 ${
          vybeMode ? 'border-[#b166ff]/20' : 'border-zinc-200/80'
        }`}
      >
        <button
          onClick={() => setShowChecklist(!showChecklist)}
          className="w-full flex items-center justify-between text-left cursor-pointer group"
        >
          <div>
            <h2
              className={`text-base font-display font-bold transition-colors ${
                vybeMode
                  ? 'text-white group-hover:text-[#ffd600]'
                  : 'text-zinc-950 group-hover:text-[#6D28D9]'
              }`}
            >
              Packing Checklist
            </h2>
            <p
              className={`text-xs mt-0.5 ${
                vybeMode ? 'text-purple-300/65' : 'text-zinc-500'
              }`}
            >
              {checkedPackingIds.length} of {PACKING_CHECKLIST.length} essentials
              ready
            </p>
          </div>
          <motion.div
            animate={{ rotate: showChecklist ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className={`p-2 rounded-full transition-colors ${
              vybeMode
                ? 'text-purple-300 group-hover:text-white group-hover:bg-white/10'
                : 'text-zinc-400 group-hover:text-zinc-950 group-hover:bg-zinc-100'
            }`}
          >
            <ChevronDown className="w-4 h-4" />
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
                className={`mt-4 studio-card rounded-2xl divide-y overflow-hidden ${
                  vybeMode ? 'divide-[#b166ff]/15' : 'divide-zinc-100'
                }`}
              >
                {PACKING_CHECKLIST.map((pack) => {
                  const isChecked = checkedPackingIds.includes(pack.id);
                  return (
                    <button
                      key={pack.id}
                      onClick={() => togglePackingItem(pack.id)}
                      className={`w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        vybeMode
                          ? 'hover:bg-white/[0.03]'
                          : 'hover:bg-zinc-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-4.5 h-4.5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
                            isChecked
                              ? vybeMode
                                ? 'bg-[#ffd600] border-[#ffd600] text-[#120424]'
                                : 'bg-zinc-950 border-zinc-950 text-white'
                              : vybeMode
                              ? 'border-[#b166ff]/40 bg-[#250946]'
                              : 'border-zinc-300 bg-white'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3" />}
                        </span>
                        <span
                          className={`text-sm transition-colors ${
                            isChecked
                              ? vybeMode
                                ? 'line-through text-purple-300/40'
                                : 'line-through text-zinc-400'
                              : vybeMode
                              ? 'text-purple-100'
                              : 'text-zinc-800'
                          }`}
                        >
                          {pack.item}
                        </span>
                      </div>
                      <span
                        className={`text-[11px] shrink-0 ${
                          vybeMode ? 'text-purple-300/50' : 'text-zinc-400'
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
    </div>
  );
};
