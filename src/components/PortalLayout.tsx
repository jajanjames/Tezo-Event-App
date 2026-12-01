import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bell,
  Calendar,
  Compass,
  Image as ImageIcon,
  LayoutGrid,
  Shield,
  Sparkles,
  Sun,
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
    toggleVybeMode,
  } = useOuting();

  const unreadAlerts = announcements.filter((a) => !a.isRead).length;

  const handleSelectModule = (id: ModuleId) => {
    setActiveModule(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleModeToggleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (e.clientX === 0 && e.clientY === 0) {
      const rect = e.currentTarget.getBoundingClientRect();
      toggleVybeMode({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
      return;
    }
    toggleVybeMode({ x: e.clientX, y: e.clientY });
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
        {/* Clean Box-Free Top Utility Bar */}
        <header className="pt-5 sm:pt-6 pb-2 flex items-center justify-between gap-3">
          {/* Left: Tezo Brand */}
          <button
            type="button"
            onClick={() => handleSelectModule('overview')}
            className="inline-flex items-center min-h-[44px] px-1 cursor-pointer rounded-lg shrink-0"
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

          {/* Right: VYBE Mode Toggle & Updates Bell */}
          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleModeToggleClick}
              aria-pressed={vybeMode}
              aria-label={
                vybeMode ? 'Switch to Work Mode' : 'Switch to VYBE Mode'
              }
              className={`min-h-[44px] px-3.5 sm:px-4 rounded-full border text-xs font-bold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap shrink-0 ${
                vybeMode
                  ? 'bg-gradient-to-r from-[#FFD400] to-[#FF9E00] border-[#FFE366] text-[#1D003B] shadow-[0_6px_20px_rgba(255,168,0,0.38)]'
                  : 'bg-white border-[#E5E0D8] hover:border-[#E61E7A] text-[#18181B] shadow-xs'
              }`}
            >
              {vybeMode ? (
                <Sparkles className="w-4 h-4 text-[#1D003B]" aria-hidden="true" />
              ) : (
                <Sun className="w-4 h-4 text-[#E61E7A]" aria-hidden="true" />
              )}
              <span>VYBE Mode</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full uppercase ${
                  vybeMode
                    ? 'bg-[#1D003B] text-[#FFD400]'
                    : 'bg-[#EFECE6] text-[#52525B]'
                }`}
              >
                {vybeMode ? 'ON' : 'OFF'}
              </span>
            </motion.button>

            <button
              type="button"
              onClick={() => handleSelectModule('announcements')}
              aria-label={`Updates${unreadAlerts > 0 ? `, ${unreadAlerts} unread` : ''}`}
              className={`relative min-w-[44px] min-h-[44px] rounded-full border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                vybeMode
                  ? 'bg-white/[0.08] border-white/12 hover:bg-white/[0.15] text-[#FFF8EC]'
                  : 'bg-white border-[#E5E0D8] hover:border-[#CFC8BC] text-[#18181B]'
              }`}
            >
              <Bell className="w-4 h-4" aria-hidden="true" />
              {unreadAlerts > 0 && (
                <span
                  className={`absolute top-2.5 right-2.5 w-2 h-2 rounded-full ${
                    vybeMode ? 'bg-[#FFD400]' : 'bg-[#E11D48]'
                  }`}
                />
              )}
            </button>
          </div>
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
