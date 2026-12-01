import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Download, Maximize2, X } from 'lucide-react';
import { useOuting } from '../../context/OutingContext';
import { GalleryItem } from '../../types/outing';

export const GalleryModule: React.FC = () => {
  const { gallery, vybeMode } = useOuting();

  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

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
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div
            className={`text-xs font-semibold uppercase tracking-wider mb-1.5 ${vybeMode ? 'text-[#FFD400]' : 'text-[#5B21B6]'
              }`}
          >
            Gallery
          </div>
          <h1
            className={`font-display font-extrabold tracking-tight ${vybeMode ? 'text-[#FFF8EC]' : 'text-[#18181B]'
              }`}
            style={{ fontSize: 'clamp(1.85rem, 1.35rem + 2vw, 2.75rem)' }}
          >
            Photos
          </h1>
        </div>

        <span
          className={`text-xs font-mono ${vybeMode ? 'text-[#C4A3DB]' : 'text-[#71717A]'
            }`}
        >
          {photosOnly.length} photos · Click to view or download
        </span>
      </div>

      {/* Edge-to-Edge Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {photosOnly.map((item) => {
          const isDownloaded = downloadedId === item.id;
          const labelText = item.title.replace(/-/g, ' ');

          return (
            <motion.div
              key={item.id}
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              className={`group relative aspect-[4/3] rounded-3xl overflow-hidden border ${vybeMode
                ? 'bg-[#26004D] border-white/12'
                : 'bg-[#EFECE6] border-[#E5E0D8]'
                }`}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                aria-label={`View ${labelText}`}
                className="block w-full h-full cursor-pointer focus:outline-none"
              >
                <img
                  src={item.imageSrc}
                  alt={labelText}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300" />
              </button>

              <div className="absolute bottom-3.5 right-3.5 z-10 flex items-center gap-2 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity duration-200">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={(e) => handleDownloadPhoto(item, e)}
                  aria-label={`Download ${labelText}`}
                  className={`min-h-[38px] px-3.5 py-2 rounded-full backdrop-blur-md text-xs font-semibold inline-flex items-center gap-1.5 shadow-lg transition-colors cursor-pointer ${isDownloaded
                    ? 'bg-[#FFD400] text-[#1D003B]'
                    : 'bg-black/75 hover:bg-[#E61E7A] text-white'
                    }`}
                >
                  {isDownloaded ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </>
                  )}
                </motion.button>

                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Expand ${labelText}`}
                  className="min-w-[38px] min-h-[38px] rounded-full bg-black/70 hover:bg-black/90 backdrop-blur-md text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Photo Lightbox Modal */}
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
              role="dialog"
              aria-modal="true"
              aria-label={lightboxItem.title.replace(/-/g, ' ')}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden shadow-2xl bg-black"
            >
              <img
                src={lightboxItem.imageSrc}
                alt={lightboxItem.title.replace(/-/g, ' ')}
                className="w-full max-h-[82dvh] object-contain"
              />

              {/* Floating Controls */}
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={(e) => handleDownloadPhoto(lightboxItem, e)}
                  className="min-h-[44px] px-4 py-2 rounded-full bg-[#FFD400] text-[#1D003B] text-xs font-bold inline-flex items-center gap-1.5 shadow-lg cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download</span>
                </motion.button>

                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close photo dialog"
                  className="min-w-[44px] min-h-[44px] rounded-full bg-black/75 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
