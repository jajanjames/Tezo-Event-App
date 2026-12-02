import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  Compass,
  Image as ImageIcon,
  LayoutGrid,
  Shield,
  Trophy,
} from 'lucide-react';
import { useOuting } from '../context/OutingContext';
import { ModuleId } from '../types/outing';

interface NavModuleItem {
  id: ModuleId;
  label: string;
  mobileLabel?: string;
  icon: React.FC<{ className?: string }>;
}

export const TOP_NAV_ITEMS: NavModuleItem[] = [
  { id: 'overview', label: 'Dashboard', mobileLabel: 'Home', icon: LayoutGrid },
  { id: 'teams', label: 'Teams', icon: Shield },
  { id: 'leaderboard', label: 'Leaderboard', mobileLabel: 'Ranks', icon: Trophy },
  { id: 'schedule', label: 'Schedule', mobileLabel: 'Plan', icon: Calendar },
  { id: 'gallery', label: 'Gallery', mobileLabel: 'Photos', icon: ImageIcon },
  { id: 'info', label: 'Event Info', mobileLabel: 'Info', icon: Compass },
];

export const PortalLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const {
    activeModule,
    setActiveModule,
    announcements,
    vybeMode,
  } = useOuting();

  const unreadAlerts = announcements.filter((a) => !a.isRead).length;

  const handleSelectModule = (id: ModuleId) => {
    setActiveModule(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`relative min-h-[100dvh] w-full transition-colors duration-300 ${
        vybeMode
          ? 'vybe-poster-backdrop text-[#FFF8EC]'
          : 'bg-[#F7F5F2] text-[#18181B]'
      }`}
    >
      {/* Main Centered Container */}
      <div
        className="relative z-10 max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 pb-32 sm:pb-36"
        style={{
          paddingTop: 'env(safe-area-inset-top, 0px)',
        }}
      >
        {/* Clean Centered Brand Header */}
        <header className="pt-5 sm:pt-6 pb-2 flex items-center justify-center">
          <button
            type="button"
            onClick={() => handleSelectModule('overview')}
            className="inline-flex items-center justify-center min-h-[44px] px-2 cursor-pointer rounded-lg shrink-0"
          >
            <img
              src={
                vybeMode
                  ? '/assets/aistudio/image_f2cb292d.png'
                  : '/assets/aistudio/image_a511e9f1.png'
              }
              alt="Tezo — Go to Dashboard"
              className="h-6 sm:h-7 w-auto object-contain"
            />
          </button>
        </header>

        {/* Main Page Content Area */}
        <main className="mt-5 sm:mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floating Bottom-Center Navigation Dock (Desktop & Tablet: lg+) */}
      <div
        className="hidden lg:flex fixed bottom-6 inset-x-0 z-40 justify-center pointer-events-none px-4"
        style={{
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
        <nav
          aria-label="Primary"
          className={`pointer-events-auto inline-flex items-center gap-1 p-1.5 rounded-full border backdrop-blur-xl transition-colors ${
            vybeMode
              ? 'bg-[#1D003B]/78 border-white/15 shadow-[0_14px_34px_-8px_rgba(10,0,24,0.72)]'
              : 'bg-white/90 border-[#E5E0D8] shadow-[0_14px_32px_-10px_rgba(15,12,20,0.16)]'
          }`}
        >
          {TOP_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              activeModule === item.id ||
              (item.id === 'info' &&
                (activeModule === 'theme' ||
                  activeModule === 'destination' ||
                  activeModule === 'announcements'));

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectModule(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-4.5 py-2.5 rounded-full text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2 ${
                  isActive
                    ? 'text-white font-semibold'
                    : vybeMode
                    ? 'text-[#EAD9F5]/80 hover:text-[#FFF8EC]'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="bottomCenterActivePill"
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
                <Icon className="relative z-10 w-4 h-4" aria-hidden="true" />
                <span className="relative z-10">{item.label}</span>
                {item.id === 'info' && unreadAlerts > 0 && (
                  <span
                    className={`relative z-10 w-2 h-2 rounded-full ${
                      isActive
                        ? 'bg-[#FFD400]'
                        : vybeMode
                        ? 'bg-[#FFD400]'
                        : 'bg-[#E11D48]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Floating Bottom-Center Compact Dock (Mobile & Small Tablets: < lg) */}
      <div
        className="lg:hidden fixed inset-x-0 z-40 flex justify-center pointer-events-none px-2.5"
        style={{
          bottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))',
        }}
      >
        <nav
          aria-label="Mobile navigation"
          className={`pointer-events-auto w-full max-w-lg grid grid-cols-6 items-center p-1.5 rounded-full border backdrop-blur-xl transition-colors ${
            vybeMode
              ? 'bg-[#1D003B]/85 border-white/15 shadow-[0_12px_34px_-8px_rgba(10,0,24,0.75)]'
              : 'bg-white/92 border-[#E5E0D8] shadow-[0_12px_30px_-10px_rgba(15,12,20,0.18)]'
          }`}
        >
          {TOP_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              activeModule === item.id ||
              (item.id === 'info' &&
                (activeModule === 'theme' ||
                  activeModule === 'destination' ||
                  activeModule === 'announcements'));

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectModule(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative min-h-[52px] py-2 px-1 rounded-full flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : vybeMode
                    ? 'text-[#C4A3DB] hover:text-[#FFF8EC]'
                    : 'text-[#71717A] hover:text-[#18181B]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="mobileBottomCenterPill"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 34,
                    }}
                    className={`absolute inset-0.5 rounded-full ${
                      vybeMode
                        ? 'bg-gradient-to-r from-[#E61E7A] via-[#FF5E4D] to-[#FFA800]'
                        : 'bg-[#18181B]'
                    }`}
                  />
                )}
                <Icon
                  className="relative z-10 w-[18px] h-[18px]"
                  aria-hidden="true"
                />
                <span className="relative z-10 text-[10.5px] font-semibold leading-none">
                  {item.mobileLabel || item.label}
                </span>
                {item.id === 'info' && unreadAlerts > 0 && (
                  <span
                    className={`absolute top-2 right-3 w-1.5 h-1.5 rounded-full z-10 ${
                      vybeMode ? 'bg-[#FFD400]' : 'bg-[#E11D48]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
