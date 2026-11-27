import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Download, Maximize2, X } from 'lucide-react';
import { useOuting } from '../../context/OutingContext';
import { GalleryItem } from '../../types/outing';

export const GalleryModule: React.FC = () => {
  const { gallery, vybeMode } = useOuting();

  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  // Only show pure photography items
  const photosOnly = gallery.filter((item) => Boolean(item.imageSrc));

  const handleDownloadPhoto = async (
    item: GalleryItem,
    e?: React.MouseEvent
  ) => {
    if (e) e.stopPropagation();

    try {
      const response = await fetch(item.imageSrc);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const ext = item.imageSrc.endsWith('.png') ? 'png' : 'jpg';
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `vybe-2026-photo-${item.id}.${ext}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch {
      const link = document.createElement('a');
      link.href = item.imageSrc;
      link.download = `vybe-2026-photo-${item.id}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    setDownloadedId(item.id);
    window.setTimeout(() => {
      setDownloadedId((current) => (current === item.id ? null : current));
    }, 1800);
  };

  return (
    <div className="space-y-8">
      {/* Minimal Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <div
            className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
              vybeMode ? 'text-[#ff1f8f]' : 'text-[#6D28D9]'
            }`}
          >
            Gallery
          </div>
          <h1
            className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${
              vybeMode ? 'text-white' : 'text-zinc-950'
            }`}
          >
            Photos
          </h1>
        </div>

        <span
          className={`text-xs font-mono ${
            vybeMode ? 'text-purple-300/60' : 'text-zinc-400'
          }`}
        >
          {photosOnly.length} photos · Click to view or download
        </span>
      </div>

      {/* Pure Edge-to-Edge Photo Grid — Zero Captions or Descriptions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {photosOnly.map((item) => {
          const isDownloaded = downloadedId === item.id;

          return (
            <motion.div
              key={item.id}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              onClick={() => setLightboxItem(item)}
              className={`group relative aspect-[4/3] rounded-3xl overflow-hidden cursor-pointer border ${
                vybeMode
                  ? 'bg-[#1b0633] border-[#b166ff]/20'
                  : 'bg-zinc-100 border-zinc-200/80'
              }`}
            >
              <img
                src={item.imageSrc}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />

              {/* Subtle Top-Right & Bottom-Right Floating Glass Action Buttons on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={(e) => handleDownloadPhoto(item, e)}
                  aria-label="Download photo"
                  className={`px-3.5 py-2 rounded-full backdrop-blur-md text-xs font-semibold inline-flex items-center gap-1.5 shadow-lg transition-colors cursor-pointer ${
                    isDownloaded
                      ? 'bg-[#ffd600] text-[#120424]'
                      : 'bg-black/75 hover:bg-[#ff1f8f] text-white'
                  }`}
                >
                  {isDownloaded ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </>
                  )}
                </motion.button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxItem(item);
                  }}
                  aria-label="Expand photo"
                  className="p-2 rounded-full bg-black/65 hover:bg-black/85 backdrop-blur-md text-white transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Pure Photo Lightbox Modal — Only Photo + Download + Close */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden shadow-2xl bg-black"
            >
              <img
                src={lightboxItem.imageSrc}
                alt=""
                className="w-full max-h-[82vh] object-contain"
              />

              {/* Floating Controls */}
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={(e) => handleDownloadPhoto(lightboxItem, e)}
                  className="px-4 py-2 rounded-full bg-[#ffd600] text-[#120424] text-xs font-bold inline-flex items-center gap-1.5 shadow-lg cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </motion.button>

                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close photo"
                  className="p-2 rounded-full bg-black/70 hover:bg-black text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
