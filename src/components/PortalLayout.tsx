import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bell,
  Calendar,
  Compass,
  Image as ImageIcon,
  LayoutGrid,
  Megaphone,
  Menu,
  Moon,
  Shield,
  Sparkles,
  Sun,
  Trophy,
  X,
} from 'lucide-react';
import { useOuting } from '../context/OutingContext';
import { ModuleId } from '../types/outing';

interface NavModuleItem {
  id: ModuleId;
  label: string;
  icon: React.FC<{ className?: string }>;
}

export const TOP_NAV_ITEMS: NavModuleItem[] = [
  { id: 'overview', label: 'Dashboard', icon: LayoutGrid },
  { id: 'teams', label: 'Teams', icon: Shield },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'schedule', label: 'Schedule', icon: Calendar },
  { id: 'destination', label: 'Venue', icon: Compass },
  { id: 'theme', label: 'Theme', icon: Sparkles },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'announcements', label: 'Updates', icon: Megaphone },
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

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const unreadAlerts = announcements.filter((a) => !a.isRead).length;

  const handleSelectModule = (id: ModuleId) => {
    setActiveModule(id);
    setMobileDrawerOpen(false);
    const scrollBox = document.getElementById('vybe-main-scroll-box');
    if (scrollBox) {
      scrollBox.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      id="vybe-main-scroll-box"
      className={`h-screen w-full overflow-y-auto overflow-x-hidden transition-colors duration-500 ${
        vybeMode ? 'bg-[#120024] text-[#fff8ec]' : 'bg-[#F6F4F0] text-zinc-950'
      }`}
    >
      <div className="relative min-h-screen w-full">
        {/* Exact Royal Purple & Sunset Horizon Atmospheric Gradient from final_1x_adb824ac.png */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[580px] transition-all duration-500"
          style={{
            background: vybeMode
              ? 'radial-gradient(85% 65% at 50% 0%, rgba(165, 0, 130, 0.32) 0%, rgba(59, 0, 120, 0.55) 48%, rgba(18, 0, 36, 0) 100%), linear-gradient(180deg, #2d005b 0%, #1d003d 55%, #120024 100%)'
              : 'radial-gradient(80% 55% at 50% 0%, rgba(109, 40, 217, 0.08) 0%, transparent 100%)',
          }}
        />

        {/* Soft Magenta & Solar Gold Ambient Orbs */}
        {vybeMode && (
          <>
            <div
              className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[260px] rounded-full blur-[110px] opacity-30"
              style={{ background: '#ff1493' }}
            />
            <div
              className="pointer-events-none absolute top-16 right-1/4 w-[420px] h-[220px] rounded-full blur-[110px] opacity-20"
              style={{ background: '#ffd600' }}
            />
          </>
        )}

        {/* Main Centered Container */}
        <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          {/* Minimal Floating Top Navigation Bar */}
          <header className="pt-5 sm:pt-6 pb-3 flex items-center justify-between gap-6 select-none">
            {/* Zone 1: Official Tezo Brand Logo */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                className={`lg:hidden p-2 rounded-full transition-colors cursor-pointer ${
                  vybeMode
                    ? 'bg-white/8 hover:bg-white/15 text-white'
                    : 'bg-zinc-200/70 hover:bg-zinc-200 text-zinc-900'
                }`}
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => handleSelectModule('overview')}
                className="inline-flex items-center cursor-pointer"
              >
                <img
                  src={
                    vybeMode
                      ? '/assets/aistudio/image_f2cb292d.png'
                      : '/assets/aistudio/image_a511e9f1.png'
                  }
                  alt="Tezo"
                  className="h-6 sm:h-7 w-auto object-contain"
                />
              </button>
            </div>

            {/* Zone 2: Minimal Centered Horizontal Pill Navigation */}
            <nav
              aria-label="Primary navigation"
              className={`hidden lg:flex items-center gap-1 p-1.5 rounded-full backdrop-blur-xl transition-colors ${
                vybeMode
                  ? 'bg-[#210242]/75 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]'
                  : 'bg-white/90 shadow-xs'
              }`}
            >
              {TOP_NAV_ITEMS.map((item) => {
                const isActive = activeModule === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectModule(item.id)}
                    className={`relative px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? vybeMode
                          ? 'text-white font-semibold'
                          : 'text-white font-semibold'
                        : vybeMode
                        ? 'text-purple-200/70 hover:text-white'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="topHorizontalActivePill"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 34,
                        }}
                        className={`absolute inset-0 rounded-full ${
                          vybeMode
                            ? 'bg-gradient-to-r from-[#ff1493] to-[#9d00ff] shadow-[0_4px_16px_rgba(255,20,147,0.35)]'
                            : 'bg-zinc-950'
                        }`}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{item.label}</span>
                      {item.id === 'announcements' && unreadAlerts > 0 && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ffd600]" />
                      )}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Minimal Right Utility Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleVybeMode}
                title={
                  vybeMode ? 'Switch to Work Mode' : 'Switch to VYBE Mode'
                }
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  vybeMode
                    ? 'bg-white/[0.07] hover:bg-white/[0.12] text-[#ffd600]'
                    : 'bg-white hover:bg-zinc-100 text-zinc-900 shadow-2xs'
                }`}
              >
                {vybeMode ? (
                  <Moon className="w-3.5 h-3.5 text-[#ffd600]" />
                ) : (
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                )}
                <span className="hidden sm:inline">
                  {vybeMode ? 'VYBE Mode' : 'Work Mode'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectModule('announcements')}
                title="Updates"
                className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  vybeMode
                    ? 'bg-white/[0.07] hover:bg-white/[0.12] text-white'
                    : 'bg-white hover:bg-zinc-100 text-zinc-800 shadow-2xs'
                }`}
              >
                <Bell className="w-4 h-4" />
                {unreadAlerts > 0 && (
                  <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#ffd600]" />
                )}
              </button>
            </div>
          </header>

          {/* Main Page Content Area */}
          <main className="mt-5 sm:mt-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* Mobile Slide-Over Navigation Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/65 backdrop-blur-xs"
              onClick={() => setMobileDrawerOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 400, damping: 36 }}
              className={`relative w-72 max-w-[82vw] h-full flex flex-col justify-between z-10 p-5 shadow-2xl ${
                vybeMode
                  ? 'bg-[#170030] text-white'
                  : 'bg-white text-zinc-950'
              }`}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <img
                    src={
                      vybeMode
                        ? '/assets/aistudio/image_f2cb292d.png'
                        : '/assets/aistudio/image_a511e9f1.png'
                    }
                    alt="Tezo"
                    className="h-6 w-auto object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    className="p-2 rounded-lg opacity-70 hover:opacity-100 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="space-y-1">
                  {TOP_NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeModule === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectModule(item.id)}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                          isActive
                            ? vybeMode
                              ? 'bg-gradient-to-r from-[#ff1493] to-[#9d00ff] text-white font-semibold'
                              : 'bg-zinc-950 text-white font-semibold'
                            : vybeMode
                            ? 'text-purple-200/75 hover:bg-white/5 hover:text-white'
                            : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="w-4 h-4" />
                          <span>{item.label}</span>
                        </span>
                        {item.id === 'announcements' && unreadAlerts > 0 && (
                          <span className="px-1.5 py-0.5 rounded-md text-[11px] font-mono font-bold bg-[#ffd600] text-[#140428]">
                            {unreadAlerts}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div
                className={`pt-4 text-xs ${
                  vybeMode ? 'text-purple-300/60' : 'text-zinc-500'
                }`}
              >
                <div className="font-semibold">VYBE 2026 · Annual Outing</div>
                <div className="mt-0.5">Dec 04 – Dec 06 · Alpenfels Resort</div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
