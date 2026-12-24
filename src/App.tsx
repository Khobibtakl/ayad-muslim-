import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, BellRing, Globe, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import emblemImg from './assets/images/eyad_app_emblem_1794571275194.jpg';
import { AboutView } from './components/AboutView';
import { AdhkarView } from './components/AdhkarView';
import { AdminView } from './components/AdminView';
import { AsmaView } from './components/AsmaView';
import { AssistantView } from './components/AssistantView';
import { CalendarView } from './components/CalendarView';
import { DashboardView } from './components/DashboardView';
import { DictionaryView } from './components/DictionaryView';
import { GlobalSearchView } from './components/GlobalSearchView';
import { GuideView } from './components/GuideView';
import { HadithView } from './components/HadithView';
import { Icon3D } from './components/Icons3D';
import { LibraryView } from './components/LibraryView';
import { categoryOf, MODULE_CATEGORIES, MoreView, TAB_LABELS } from './components/ModuleDirectory';
import { MosquesView } from './components/MosquesView';
import { NotificationsView } from './components/NotificationsView';
import { OnboardingView } from './components/OnboardingView';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { PersonalDuasView } from './components/PersonalDuasView';
import { PrayerTimesView } from './components/PrayerTimesView';
import { QiblaView } from './components/QiblaView';
import { QuotesView } from './components/QuotesView';
import { QuranView } from './components/QuranView';
import { RoutinesView } from './components/RoutinesView';
import { SettingsView } from './components/SettingsView';
import { SplashScreen } from './components/SplashScreen';
import { StatisticsView } from './components/StatisticsView';
import { TasbeehView } from './components/TasbeehView';
import { TasksView } from './components/TasksView';
import { ZakatView } from './components/ZakatView';
import { AppProvider, useApp } from './context/AppContext';
import { getWallpaperById } from './data/wallpapers';
import type { LanguageCode, ModuleId } from './types';

/** The five clear bottom tabs. Everything else lives in the categorized
 *  "More" directory (see ModuleDirectory) — nothing is removed. */
const TAB_MODULES: ModuleId[] = ['dashboard', 'quran', 'prayer', 'adhkar', 'more'];

const LANGUAGE_CODES: LanguageCode[] = ['ps', 'ar', 'fa', 'en'];

const AppShell: React.FC = () => {
  const {
    ready,
    settings,
    t,
    activeModule,
    setActiveModule,
    updateSettings,
    notifications,
    isRTL,
    toastNotification,
    dismissToast,
    markNotificationRead,
  } = useApp();
  const [showSplash, setShowSplash] = useState(true);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const navLabel = (id: ModuleId): string => {
    return t.nav[id] || id;
  };

  const displayUserName =
    settings.userName && settings.userName !== 'مسلمان ورور / خور'
      ? settings.userName
      : t.onboarding.defaultUserName;

  const activeWallpaper = getWallpaperById(settings.wallpaper);

  const renderAtmosphericBackdrop = () => (
    <div aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      {activeWallpaper.image ? (
        <img
          src={activeWallpaper.image}
          alt=""
          className="w-full h-full object-cover scale-[1.03] transition-opacity duration-500"
        />
      ) : (
        <div
          className="w-full h-full"
          style={{ backgroundColor: settings.customBgTint || 'var(--bg-canvas)' }}
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          background: settings.customBgTint
            ? `linear-gradient(155deg, ${settings.customBgTint}bf 0%, ${settings.customBgTint}dc 100%)`
            : 'var(--backdrop-scrim)',
        }}
      />
      <div className="absolute inset-0 islamic-pattern-bg opacity-45" />
    </div>
  );

  if (!ready) {
    return (
      <div className="min-h-screen relative flex flex-col items-center justify-center p-6">
        {renderAtmosphericBackdrop()}
        <div className="surface-elevated rounded-3xl p-8 flex flex-col items-center gap-5 text-center max-w-xs w-full">
          <div className="p-1.5 rounded-2xl surface-alt">
            <img
              src={emblemImg}
              alt={t.appName}
              className="w-16 h-16 rounded-xl object-cover"
            />
          </div>
          <div>
            <h1 className="text-xl font-bold font-arabic">{t.appName}</h1>
            <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
              {t.common.loading}
            </p>
          </div>
          <div className="w-24 h-1 rounded-full shimmer-bar-track">
            <div className="shimmer-bar-fill" />
          </div>
        </div>
      </div>
    );
  }

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  if (!settings.onboardingCompleted) {
    return <OnboardingView />;
  }

  const navigateTo = (mod: ModuleId) => {
    setActiveModule(mod);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Predictable "where am I / how do I get back": tab screens go back Home,
  // every other section goes back to the categorized More directory.
  const backTarget: ModuleId | null =
    activeModule === 'dashboard'
      ? null
      : TAB_MODULES.includes(activeModule)
        ? 'dashboard'
        : 'more';
  const activeCategory = categoryOf(activeModule);

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <DashboardView />;
      case 'quran':
        return <QuranView />;
      case 'dictionary':
        return <DictionaryView />;
      case 'hadith':
        return <HadithView />;
      case 'adhkar':
        return <AdhkarView />;
      case 'tasbeeh':
        return <TasbeehView />;
      case 'duas':
        return <PersonalDuasView />;
      case 'prayer':
        return <PrayerTimesView />;
      case 'qibla':
        return <QiblaView />;
      case 'mosques':
        return <MosquesView />;
      case 'library':
        return <LibraryView />;
      case 'quotes':
        return <QuotesView />;
      case 'zakat':
        return <ZakatView />;
      case 'calendar':
        return <CalendarView />;
      case 'tasks':
        return <TasksView />;
      case 'routines':
        return <RoutinesView />;
      case 'statistics':
        return <StatisticsView />;
      case 'assistant':
        return <AssistantView />;
      case 'search':
        return <GlobalSearchView />;
      case 'notifications':
        return <NotificationsView />;
      case 'settings':
        return <SettingsView />;
      case 'about':
        return <AboutView onReplaySplash={() => setShowSplash(true)} />;
      case 'asma':
        return <AsmaView />;
      case 'guide':
        return <GuideView />;
      case 'more':
        return <MoreView />;
      case 'admin':
        return <AdminView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen relative flex">
      {renderAtmosphericBackdrop()}

      {/* Desktop Sidebar */}
      <aside
        className="hidden lg:flex lg:flex-col w-[268px] shrink-0 border-e sticky top-0 h-screen glass-bar"
        style={{ borderColor: 'var(--glass-border)' }}
      >
        {/* Brand Header */}
        <div
          className="px-4 py-4 border-b flex items-center gap-3"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="p-0.5 rounded-xl shrink-0 shadow-sm surface-alt">
            <img
              src={emblemImg}
              alt={t.appName}
              className="w-10 h-10 rounded-[10px] object-cover"
            />
          </div>
          <div className="min-w-0">
            <div className="font-bold text-base truncate font-arabic leading-tight">{t.appName}</div>
            <div className="text-[11px] truncate mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {t.appSubtitle}
            </div>
          </div>
        </div>

        {/* Same clear arrangement as mobile: Home, then 5 categories */}
        <nav className="flex-1 overflow-y-auto px-3 py-3.5 space-y-3.5" aria-label={t.nav.moreModules}>
          <button
            type="button"
            onClick={() => navigateTo('dashboard')}
            aria-current={activeModule === 'dashboard' ? 'page' : undefined}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-all"
            style={{
              backgroundColor: activeModule === 'dashboard' ? 'var(--accent-soft)' : 'transparent',
              color: activeModule === 'dashboard' ? 'var(--accent-primary)' : 'var(--text-primary)',
              fontWeight: activeModule === 'dashboard' ? 700 : 600,
            }}
          >
            <Icon3D kind="dashboard" size={22} />
            <span className="truncate">{TAB_LABELS.dashboard[settings.language]}</span>
          </button>
          {MODULE_CATEGORIES.map((cat) => (
            <div key={cat.id} className="pt-3 border-t space-y-1" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="px-3 pb-1 text-xs font-bold tracking-tight truncate" style={{ color: 'var(--accent-primary)' }}>
                {cat.label[settings.language]}
              </div>
              {cat.items.map((id) => {
                const active = activeModule === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => navigateTo(id)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full relative flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-[13px] transition-all ${
                      active ? 'font-bold' : 'font-medium hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                    }`}
                    style={{
                      backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                      color: active ? 'var(--accent-primary)' : 'var(--text-primary)',
                    }}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon3D kind={id} size={20} />
                      <span className="truncate">{navLabel(id)}</span>
                    </span>
                    {id === 'notifications' && unreadCount > 0 && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white font-mono-tabular" style={{ backgroundColor: 'var(--accent-primary)' }}>
                        {unreadCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div
          className="m-3 p-3 rounded-2xl surface-alt text-[11px] space-y-1.5"
          style={{ color: 'var(--text-muted)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-semibold" style={{ color: 'var(--text-primary)' }}>
              {displayUserName}
            </span>
            <span className="font-mono-tabular shrink-0 opacity-80">
              {t.versionPrefix} {settings.appVersion}
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('about')}
            className="text-[11px] font-medium hover:underline block truncate text-start w-full"
            style={{ color: 'var(--accent-primary)' }}
          >
            {t.aboutModule.developerName}
          </button>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar (3-zone glass header) */}
        <header className="modern-header sticky top-0 z-30 h-15 border-b glass-bar px-4 sm:px-6 flex items-center justify-between gap-3">
          {/* Zone 1: Back button (where am I / how to return) & title */}
          <div className="flex items-center gap-2.5 min-w-0">
            {backTarget ? (
              <button
                type="button"
                onClick={() => navigateTo(backTarget)}
                aria-label={`${t.common.back}: ${TAB_LABELS[backTarget][settings.language]}`}
                className="inline-flex items-center gap-1 h-11 ps-2 pe-3 rounded-xl surface-alt transition-transform active:scale-95 shrink-0"
                style={{ color: 'var(--accent-primary)' }}
              >
                {isRTL ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
                <span className="text-xs font-bold">{TAB_LABELS[backTarget][settings.language]}</span>
              </button>
            ) : (
              <img
                src={emblemImg}
                alt={t.appName}
                className="w-9 h-9 rounded-lg object-cover border shrink-0"
                style={{ borderColor: 'var(--border-subtle)' }}
              />
            )}
            <span className="hidden sm:inline-flex shrink-0">
              <Icon3D kind={activeModule} size={24} />
            </span>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-bold truncate tracking-tight leading-tight">
                {activeModule === 'dashboard' ? t.appName : navLabel(activeModule)}
              </h1>
              <div className="text-[11px] truncate leading-tight" style={{ color: 'var(--text-muted)' }}>
                {activeModule === 'dashboard'
                  ? t.appSubtitle
                  : activeCategory
                    ? activeCategory.label[settings.language]
                    : TAB_LABELS[activeModule]?.[settings.language] || t.nav.moreModules}
              </div>
            </div>
          </div>

          {/* Zone 2: Desktop Quick Shortcuts (Clean Single-Line Navigation) */}
          <div className="hidden xl:flex items-center gap-1 h-full">
            {(['dashboard', 'quran', 'prayer', 'assistant'] as ModuleId[]).map((mod) => {
              const active = activeModule === mod;
              return (
                <button
                  key={mod}
                  type="button"
                  onClick={() => navigateTo(mod)}
                  className="relative h-full px-3.5 text-xs font-medium transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                  style={{
                    color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    fontWeight: active ? 600 : 500,
                  }}
                >
                  <Icon3D kind={mod} size={17} />
                  <span>{navLabel(mod)}</span>
                  {active && (
                    <span
                      className="absolute bottom-0 inset-x-3 h-0.5 rounded-t-full"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Zone 3: Search, Notifications, Language, Install */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('search')}
              aria-label={t.nav.search}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl surface-alt transition-all hover:opacity-90 active:scale-95"
              style={{
                borderColor: activeModule === 'search' ? 'var(--accent-primary)' : undefined,
                backgroundColor: activeModule === 'search' ? 'var(--accent-soft)' : undefined,
              }}
            >
              <Icon3D kind="search" size={18} />
            </button>

            <button
              type="button"
              onClick={() => navigateTo('notifications')}
              aria-label={t.nav.notifications}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl surface-alt transition-all hover:opacity-90 active:scale-95"
              style={{
                borderColor: activeModule === 'notifications' ? 'var(--accent-primary)' : undefined,
                backgroundColor: activeModule === 'notifications' ? 'var(--accent-soft)' : undefined,
              }}
            >
              <Icon3D kind="notifications" size={18} />
              {unreadCount > 0 && (
                <span
                  className="absolute -top-1 -end-1 w-4 h-4 rounded-full text-[10px] font-bold text-white flex items-center justify-center font-mono-tabular shadow-sm"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                >
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            <div className="hidden sm:flex items-center gap-1.5 rounded-xl surface-alt px-2.5 py-2">
              <Globe className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
              <select
                aria-label={t.settingsModule.language}
                value={settings.language}
                onChange={(e) => updateSettings({ language: e.target.value as LanguageCode })}
                className="bg-transparent text-xs font-semibold outline-none cursor-pointer"
              >
                {LANGUAGE_CODES.map((code) => (
                  <option key={code} value={code} style={{ color: '#0f1f1a' }}>
                    {t.languageNames[code]}
                  </option>
                ))}
              </select>
            </div>

            <PWAInstallButton compact />
          </div>
        </header>

        {/* Active Module Viewport with smooth Motion transition */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderModule()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile Bottom Tab Bar: five clear tabs, always visible */}
      <nav
        aria-label={t.nav.moreModules}
        className="floating-dock lg:hidden fixed bottom-3 inset-x-3 z-30 h-[4.6rem] glass-bar grid grid-cols-5"
      >
        {TAB_MODULES.map((tabId) => {
          const active =
            tabId === 'more'
              ? activeModule === 'more' || !TAB_MODULES.includes(activeModule)
              : activeModule === tabId;
          return (
            <button
              key={tabId}
              type="button"
              onClick={() => navigateTo(tabId)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] min-h-[52px] transition-colors ${active ? 'dock-active' : ''}`}
              style={{
                color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                fontWeight: active ? 800 : 500,
              }}
            >
              {active && (
                <span className="absolute bottom-1 w-5 h-1 rounded-full" style={{ backgroundColor: 'var(--accent-primary)' }} />
              )}
              <Icon3D kind={tabId} size={23} />
              <span className="truncate max-w-[64px]">{TAB_LABELS[tabId][settings.language]}</span>
              {tabId === 'more' && unreadCount > 0 && (
                <span className="absolute top-1.5 end-3 w-4 h-4 rounded-full text-[10px] font-bold text-white flex items-center justify-center font-mono-tabular" style={{ backgroundColor: 'var(--accent-primary)' }}>
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Floating In-App Notification Toast */}
      <AnimatePresence>
        {toastNotification && (
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-20 end-4 sm:end-6 z-50 w-[min(92vw,360px)] surface-elevated rounded-2xl p-4 shadow-2xl space-y-2"
            role="status"
            aria-live="polite"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <BellRing className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                <span className="text-xs font-bold truncate">{toastNotification.title}</span>
              </div>
              <button
                type="button"
                onClick={dismissToast}
                aria-label={t.common.close}
                className="w-7 h-7 rounded-lg surface-alt flex items-center justify-center shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
              {toastNotification.body}
            </p>
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  if (toastNotification.id && !toastNotification.id.startsWith('toast-check-')) {
                    void markNotificationRead(toastNotification.id);
                  }
                  const target = toastNotification.targetModule || 'notifications';
                  dismissToast();
                  navigateTo(target);
                }}
                className="rounded-lg px-2.5 py-1 text-[11px] font-semibold flex items-center gap-1"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent-primary)',
                }}
              >
                <span>{t.notificationsModule.openModule}</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <OfflineIndicator />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
