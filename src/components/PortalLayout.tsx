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
  PanelLeft,
  Shield,
  Sparkles,
  Sun,
  Trophy,
  UserCircle2,
  Users,
  X,
} from 'lucide-react';
import { useOuting } from '../context/OutingContext';
import { ModuleId } from '../types/outing';

interface NavModuleItem {
  id: ModuleId;
  label: string;
  icon: React.FC<{ className?: string }>;
}

interface NavGroup {
  title?: string;
  items: NavModuleItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    items: [{ id: 'overview', label: 'Home', icon: LayoutGrid }],
  },
  {
    title: 'Event',
    items: [
      { id: 'theme', label: 'Theme', icon: Sparkles },
      { id: 'destination', label: 'Venue', icon: Compass },
      { id: 'schedule', label: 'Schedule', icon: Calendar },
    ],
  },
  {
    title: 'Competition',
    items: [
      { id: 'teams', label: 'Teams', icon: Shield },
      { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    ],
  },
  {
    title: 'Community',
    items: [
      { id: 'gallery', label: 'Gallery', icon: ImageIcon },
      { id: 'announcements', label: 'Updates', icon: Megaphone },
    ],
  },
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

  const [sidebarOpen, setSidebarOpen] = useState(true);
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

  const renderNavGroups = (isMobile = false) => (
    <div className="space-y-5">
      {NAV_GROUPS.map((group, groupIdx) => (
        <div key={group.title || groupIdx} className="space-y-1">
          {group.title && (
            <div
              className={`px-3 pb-1 text-[11px] font-medium tracking-wide ${
                vybeMode ? 'text-purple-300/45' : 'text-zinc-400'
              }`}
            >
              {group.title}
            </div>
          )}
          {group.items.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectModule(item.id)}
                className={`relative w-full text-left px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-colors flex items-center justify-between gap-2.5 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? vybeMode
                      ? 'text-white font-semibold'
                      : 'text-zinc-950 font-semibold'
                    : vybeMode
                    ? 'text-purple-200/70 hover:text-white hover:bg-white/[0.05]'
                    : 'text-zinc-600 hover:text-zinc-950 hover:bg-black/[0.04]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId={
                      isMobile ? 'mobileActiveNav' : 'desktopActiveNav'
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 34,
                    }}
                    className={`absolute inset-0 rounded-xl shadow-2xs ${
                      vybeMode
                        ? 'bg-gradient-to-r from-[#701a45] to-[#ff1f8f]'
                        : 'bg-[#E6E3DC]'
                    }`}
                  />
                )}

                <span className="relative z-10 flex items-center gap-3 min-w-0">
                  <Icon
                    className={`w-[16px] h-[16px] shrink-0 transition-colors ${
                      isActive
                        ? vybeMode
                          ? 'text-[#ffd600]'
                          : 'text-zinc-950'
                        : vybeMode
                        ? 'text-purple-300/55'
                        : 'text-zinc-500'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>

                {item.id === 'announcements' && unreadAlerts > 0 && (
                  <span
                    className={`relative z-10 text-[11px] font-mono font-bold px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? vybeMode
                          ? 'bg-black/30 text-[#ffd600]'
                          : 'bg-zinc-950 text-white'
                        : vybeMode
                        ? 'bg-[#ff1f8f]/20 text-[#ff1f8f]'
                        : 'bg-purple-100 text-[#6D28D9]'
                    }`}
                  >
                    {unreadAlerts}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );

  return (
    <div
      className={`h-screen w-full overflow-hidden flex flex-col transition-colors duration-300 ${
        vybeMode ? 'bg-[#0b0217] text-white' : 'bg-[#F4F2EE] text-zinc-950'
      }`}
    >
      {/* Fixed Top Global Utility Header Bar */}
      <header className="h-12 px-3 sm:px-6 flex items-center justify-between shrink-0 select-none z-30">
        {/* Left: Sidebar Toggle Button */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              if (window.innerWidth < 1024) {
                setMobileDrawerOpen(true);
              } else {
                setSidebarOpen(!sidebarOpen);
              }
            }}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              vybeMode
                ? 'text-purple-200/80 hover:text-white hover:bg-white/10'
                : 'text-zinc-600 hover:text-zinc-950 hover:bg-black/5'
            }`}
            aria-label="Toggle sidebar"
          >
            <PanelLeft className="w-4.5 h-4.5 hidden lg:block" />
            <Menu className="w-5 h-5 lg:hidden" />
          </button>

          <span
            onClick={() => handleSelectModule('overview')}
            className={`inline-flex items-center cursor-pointer ${
              sidebarOpen ? 'lg:hidden' : ''
            }`}
          >
            <img
              src={
                vybeMode
                  ? '/assets/aistudio/image_f2cb292d.png'
                  : '/assets/aistudio/image_a511e9f1.png'
              }
              alt="Tezo"
              className="h-5 sm:h-6 w-auto object-contain"
            />
          </span>
        </div>

        {/* Fixed Top-Right Navigation & Action Strip */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Interactive VYBE Mode Pill Button */}
          <button
            type="button"
            onClick={toggleVybeMode}
            className={`px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 sm:gap-2 whitespace-nowrap ${
              vybeMode
                ? 'bg-gradient-to-r from-[#701a45] to-[#ff1f8f] text-white shadow-sm shadow-[#ff1f8f]/30'
                : 'bg-[#EDE3FF] text-[#6D28D9] hover:bg-[#e1d0ff]'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                vybeMode ? 'bg-[#ffd600] animate-pulse' : 'bg-[#6D28D9]'
              }`}
            />
            <span>{vybeMode ? 'VYBE Mode: ON' : 'Work Mode'}</span>
          </button>

          <button
            type="button"
            onClick={toggleVybeMode}
            title={
              vybeMode
                ? 'Switch to Work Mode (Light)'
                : 'Switch to VYBE Mode (Dark)'
            }
            className={`p-1.5 sm:p-2 rounded-full transition-colors cursor-pointer ${
              vybeMode
                ? 'text-purple-200/80 hover:text-[#ffd600] hover:bg-white/10'
                : 'text-zinc-600 hover:text-zinc-950 hover:bg-black/5'
            }`}
          >
            {vybeMode ? (
              <Moon className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSelectModule('announcements')}
            title="Announcements & Updates"
            className={`relative p-1.5 sm:p-2 rounded-full transition-colors cursor-pointer ${
              vybeMode
                ? 'text-purple-200/80 hover:text-white hover:bg-white/10'
                : 'text-zinc-600 hover:text-zinc-950 hover:bg-black/5'
            }`}
          >
            <Bell className="w-4 h-4" />
            {unreadAlerts > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#ff1f8f]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSelectModule('teams')}
            title="Teams"
            className={`p-1.5 sm:p-2 rounded-full transition-colors cursor-pointer ${
              vybeMode
                ? 'text-purple-200/80 hover:text-white hover:bg-white/10'
                : 'text-zinc-600 hover:text-zinc-950 hover:bg-black/5'
            }`}
          >
            <UserCircle2 className="w-4.5 h-4.5" />
          </button>
        </div>
      </header>

      {/* Main Split Frame: Fixed Borderless Left Navigation Rail + Framed Main Content Box */}
      <div className="flex-1 flex min-h-0 overflow-hidden px-3 sm:px-4 lg:pl-0 lg:pr-4 pb-3 sm:pb-4">
        {/* Fixed Left Navigation Rail — Open & Borderless (No Box or Stroke) */}
        {sidebarOpen && (
          <aside className="hidden lg:flex lg:flex-col w-[224px] shrink-0 px-3.5 pb-4 select-none justify-between overflow-y-auto">
            <div className="space-y-6">
              {/* Official Tezo Brand Logo (Switches between White & Black logos) */}
              <div className="px-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleSelectModule('overview')}
                  className="text-left group cursor-pointer block"
                >
                  <img
                    src={
                      vybeMode
                        ? '/assets/aistudio/image_f2cb292d.png'
                        : '/assets/aistudio/image_a511e9f1.png'
                    }
                    alt="Tezo"
                    className="h-7 w-auto object-contain"
                  />
                  <div
                    className={`text-[11px] mt-1.5 leading-none font-medium ${
                      vybeMode ? 'text-purple-300/55' : 'text-zinc-400'
                    }`}
                  >
                    VYBE 2026 · Annual Outing
                  </div>
                </button>
              </div>

              {/* Grouped Left Navigation */}
              <nav>{renderNavGroups(false)}</nav>
            </div>

            {/* Quiet Event Date Footer (No Box or Stroke) */}
            <div
              className={`mt-6 px-3 pt-3 text-[11.5px] ${
                vybeMode ? 'text-purple-300/60' : 'text-zinc-500'
              }`}
            >
              <div
                className={`font-semibold ${
                  vybeMode ? 'text-white' : 'text-zinc-900'
                }`}
              >
                Dec 4 – 6, 2026
              </div>
              <div className="truncate mt-0.5">Alpenfels Lake Resort</div>
            </div>
          </aside>
        )}

        {/* Right Boxed Main Content Sheet — Balanced Symmetrical Padding & Independent Scroll */}
        <div
          id="vybe-main-scroll-box"
          className={`flex-1 min-w-0 h-full overflow-y-auto rounded-2xl sm:rounded-3xl border transition-colors duration-300 ${
            vybeMode
              ? 'bg-[#120324] border-[#b166ff]/20'
              : 'bg-white border-zinc-200/85 shadow-2xs'
          }`}
        >
          <main className="w-full max-w-[1160px] mx-auto px-4 sm:px-8 lg:px-10 py-5 sm:py-8">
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

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-2xs"
              onClick={() => setMobileDrawerOpen(false)}
            />
            <motion.aside
              initial={{ x: -272 }}
              animate={{ x: 0 }}
              exit={{ x: -272 }}
              transition={{ type: 'spring', stiffness: 400, damping: 36 }}
              className={`relative w-68 max-w-[82vw] h-full flex flex-col justify-between z-10 p-4 shadow-2xl ${
                vybeMode
                  ? 'bg-[#110221] text-white'
                  : 'bg-[#F4F2EE] text-zinc-950'
              }`}
            >
              <div className="space-y-5">
                <div className="px-2 pt-1 flex items-center justify-between">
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
                    onClick={() => setMobileDrawerOpen(false)}
                    className="p-2 rounded-lg opacity-70 hover:opacity-100"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav>{renderNavGroups(true)}</nav>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
