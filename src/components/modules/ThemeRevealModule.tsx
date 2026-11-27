import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Pause, Play, X } from 'lucide-react';
import { useOuting } from '../../context/OutingContext';
import {
  OUTING_META,
  OUTING_PHOTOS,
  THEME_DATA,
} from '../../data/initialOutingData';
import { WireframeMediaBox } from '../WireframeMediaBox';

export const ThemeRevealModule: React.FC = () => {
  const { vybeMode } = useOuting();
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePoster, setActivePoster] = useState<
    (typeof THEME_DATA.posters)[0] | null
  >(null);

  return (
    <div className="space-y-10">
      {/* Open Editorial Header */}
      <div className="max-w-2xl">
        <div
          className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
            vybeMode ? 'text-[#ff1f8f]' : 'text-[#6D28D9]'
          }`}
        >
          Theme Reveal
        </div>
        <h1
          className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${
            vybeMode ? 'text-white' : 'text-zinc-950'
          }`}
        >
          VYBE 2026 — Feel the Vibe.
        </h1>
        <p
          className={`text-sm sm:text-base mt-3 leading-relaxed ${
            vybeMode ? 'text-purple-200/75' : 'text-zinc-500'
          }`}
        >
          {THEME_DATA.narrative}
        </p>
      </div>

      {/* Full-Bleed Official Poster Showcase */}
      <div className="rounded-3xl overflow-hidden studio-card">
        <img
          src={OUTING_META.officialPosterUrl}
          alt="VYBE 2026 Official Poster"
          className="w-full aspect-video object-cover"
        />
      </div>

      {/* Minimal 4-Column Typographic Pillars */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2 border-t ${
          vybeMode ? 'border-[#b166ff]/20' : 'border-zinc-200/75'
        }`}
      >
        {THEME_DATA.pillars.map((pillar) => (
          <div key={pillar.code} className="pt-4">
            <div
              className={`text-xs font-mono mb-2 ${
                vybeMode ? 'text-[#ffd600]' : 'text-zinc-400'
              }`}
            >
              {pillar.code}
            </div>
            <h2
              className={`text-sm font-bold mb-1.5 ${
                vybeMode ? 'text-white' : 'text-zinc-950'
              }`}
            >
              {pillar.title}
            </h2>
            <p
              className={`text-xs leading-relaxed ${
                vybeMode ? 'text-purple-200/70' : 'text-zinc-500'
              }`}
            >
              {pillar.description}
            </p>
          </div>
        ))}
      </div>

      {/* Official Reveal Film Teaser */}
      <div className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2
              className={`text-lg font-display font-bold ${
                vybeMode ? 'text-white' : 'text-zinc-950'
              }`}
            >
              Official Reveal Film
            </h2>
            <p
              className={`text-xs mt-0.5 ${
                vybeMode ? 'text-purple-300/70' : 'text-zinc-500'
              }`}
            >
              {THEME_DATA.videoTeaser.title}
            </p>
          </div>
          <span
            className={`text-xs font-mono ${
              vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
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
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-5 py-3 rounded-full bg-white/95 backdrop-blur-md text-zinc-950 text-xs font-bold shadow-lg inline-flex items-center gap-2.5 cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 text-[#ff1f8f]" />
                <span>Playing Teaser Preview</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current text-[#6D28D9]" />
                <span>Play Reveal Film</span>
              </>
            )}
          </motion.button>
        </WireframeMediaBox>
      </div>

      {/* Poster & Key Art Strip */}
      <div className="space-y-4">
        <h2
          className={`text-lg font-display font-bold ${
            vybeMode ? 'text-white' : 'text-zinc-950'
          }`}
        >
          Key Art & Event Posters
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {THEME_DATA.posters.map((poster) => (
            <motion.button
              key={poster.id}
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
                      ? 'text-white group-hover:text-[#ffd600]'
                      : 'text-zinc-950 group-hover:text-[#6D28D9]'
                  }`}
                >
                  {poster.title}
                </div>
                <div
                  className={`text-xs mt-0.5 line-clamp-1 ${
                    vybeMode ? 'text-purple-300/70' : 'text-zinc-500'
                  }`}
                >
                  {poster.caption}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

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
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`rounded-3xl max-w-2xl w-full p-5 shadow-2xl border ${
                vybeMode
                  ? 'bg-[#1b0633] border-[#b166ff]/25 text-white'
                  : 'bg-white border-zinc-200 text-zinc-950'
              }`}
            >
              <div className="flex items-center justify-between mb-3 px-1">
                <h3 className="text-sm font-bold">{activePoster.title}</h3>
                <button
                  onClick={() => setActivePoster(null)}
                  className={`p-2 rounded-full cursor-pointer ${
                    vybeMode
                      ? 'text-purple-200 hover:bg-white/10'
                      : 'text-zinc-500 hover:bg-zinc-100'
                  }`}
                >
                  <X className="w-4 h-4" />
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
                  vybeMode ? 'text-purple-200/80' : 'text-zinc-600'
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
