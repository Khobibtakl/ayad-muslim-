import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { LanguageCode, ModuleId } from '../types';
import { Icon3D } from './Icons3D';

/**
 * Single source of truth for how every section of the app is arranged.
 * Every module except the Home tab itself ('dashboard') and this directory
 * ('more') appears in exactly one category below, so nothing is hidden or
 * removed — users always know which group a section belongs to.
 */
export interface ModuleCategory {
  id: 'worship' | 'knowledge' | 'daily' | 'tools' | 'settings';
  label: Record<LanguageCode, string>;
  hint: Record<LanguageCode, string>;
  items: ModuleId[];
}

export const MODULE_CATEGORIES: ModuleCategory[] = [
  {
    id: 'worship',
    label: { ps: 'عبادت', ar: 'العبادة', fa: 'عبادت', en: 'Worship' },
    hint: {
      ps: 'لمونځ، ذکر او دعا',
      ar: 'الصلاة والذكر والدعاء',
      fa: 'نماز، ذکر و دعا',
      en: 'Prayer, dhikr and dua',
    },
    items: ['prayer', 'adhkar', 'tasbeeh', 'duas', 'asma', 'qibla', 'mosques'],
  },
  {
    id: 'knowledge',
    label: { ps: 'علم او قرآن', ar: 'العلم والقرآن', fa: 'علم و قرآن', en: 'Knowledge & Quran' },
    hint: {
      ps: 'قرآن، حدیث او اسلامي زده کړه',
      ar: 'القرآن والحديث والعلم الشرعي',
      fa: 'قرآن، حدیث و آموزش اسلامی',
      en: 'Quran, hadith and Islamic learning',
    },
    items: ['quran', 'dictionary', 'hadith', 'library', 'quotes', 'guide'],
  },
  {
    id: 'daily',
    label: { ps: 'ورځنی ژوند', ar: 'الحياة اليومية', fa: 'زندگی روزانه', en: 'Daily Life' },
    hint: {
      ps: 'تقویم، دندې او ورځنی پلان',
      ar: 'التقويم والمهام والتخطيط اليومي',
      fa: 'تقویم، کارها و برنامه روزانه',
      en: 'Calendar, tasks and daily planning',
    },
    items: ['calendar', 'tasks', 'routines', 'statistics', 'zakat'],
  },
  {
    id: 'tools',
    label: { ps: 'وسایل او مرسته', ar: 'الأدوات والمساعدة', fa: 'ابزارها و کمک', en: 'Tools & Help' },
    hint: {
      ps: 'مرستیال، لټون او خبرتیاوې',
      ar: 'المساعد والبحث والإشعارات',
      fa: 'دستیار، جستجو و اعلان‌ها',
      en: 'Assistant, search and notifications',
    },
    items: ['assistant', 'search', 'notifications'],
  },
  {
    id: 'settings',
    label: { ps: 'تنظیمات', ar: 'الإعدادات', fa: 'تنظیمات', en: 'Settings' },
    hint: {
      ps: 'ژبه، بڼه او د اپ په اړه',
      ar: 'اللغة والمظهر وعن التطبيق',
      fa: 'زبان، ظاهر و درباره برنامه',
      en: 'Language, appearance and about',
    },
    items: ['settings', 'about', 'admin'],
  },
];

export const MODULE_DESCRIPTIONS: Partial<Record<ModuleId, Record<LanguageCode, string>>> = {
  prayer: { ps: 'د نن ورځې د لمانځه وختونه او شمېرنه', ar: 'مواقيت صلاة اليوم والعد التنازلي', fa: 'اوقات نماز امروز و شمارش معکوس', en: "Today's prayer times and countdown" },
  adhkar: { ps: 'سهار، ماښام او ورځني اذکار له حوالو سره', ar: 'أذكار الصباح والمساء واليوم مع المراجع', fa: 'اذکار صبح، شام و روزانه با منابع', en: 'Morning, evening and daily adhkar with references' },
  tasbeeh: { ps: 'برېښنایي تسبیح د ذکر شمېرلو لپاره', ar: 'مسبحة إلكترونية لعدّ الذكر', fa: 'تسبیح دیجیتال برای شمارش ذکر', en: 'Digital counter for your dhikr' },
  duas: { ps: 'ستاسو خپلې دعاګانې خوندي او ولولئ', ar: 'احفظ أدعيتك الخاصة واقرأها', fa: 'دعاهای شخصی خود را ذخیره و بخوانید', en: 'Save and read your own duas' },
  asma: { ps: 'د الله تعالی ۹۹ نومونه له معناوو سره', ar: 'أسماء الله الحسنى مع معانيها', fa: '۹۹ نام خداوند با معناها', en: 'The 99 Names of Allah with meanings' },
  qibla: { ps: 'د کعبې شریفې سمت وښیئ', ar: 'اعرف اتجاه الكعبة المشرفة', fa: 'جهت کعبه را پیدا کنید', en: 'Find the direction of the Kaaba' },
  mosques: { ps: 'ستاسو شاوخوا نږدې جوماتونه', ar: 'المساجد القريبة منك', fa: 'مساجد نزدیک شما', en: 'Mosques near you' },
  quran: { ps: 'بشپړ قرآن کریم، ژباړه او تفسیر — آفلاین هم', ar: 'القرآن كاملاً مع الترجمة والتفسير — دون اتصال أيضاً', fa: 'قرآن کامل با ترجمه و تفسیر — حتی آفلاین', en: 'Full Quran, translation and tafsir — works offline' },
  dictionary: { ps: 'د قرآني کلمو معناوې', ar: 'معاني كلمات القرآن', fa: 'معنای واژه‌های قرآنی', en: 'Meanings of Quranic words' },
  hadith: { ps: 'صحیح حدیثونه له حوالو سره', ar: 'أحاديث صحيحة مع المراجع', fa: 'احادیث صحیح با منابع', en: 'Authentic hadith with references' },
  library: { ps: 'اسلامي کتابونه ولولئ', ar: 'اقرأ الكتب الإسلامية', fa: 'کتاب‌های اسلامی بخوانید', en: 'Read Islamic books' },
  quotes: { ps: 'د علماوو ګټورې ویناوې', ar: 'من أقوال العلماء النافعة', fa: 'سخنان سودمند علما', en: 'Beneficial words of the scholars' },
  guide: { ps: 'اودس، لمونځ، روژه، حج او نور لارښود', ar: 'دليل الوضوء والصلاة والصوم والحج وغيرها', fa: 'راهنمای وضو، نماز، روزه، حج و بیشتر', en: 'Guide to wudu, prayer, fasting, Hajj and more' },
  calendar: { ps: 'هجري تقویم او اسلامي ورځې', ar: 'التقويم الهجري والمناسبات الإسلامية', fa: 'تقویم هجری و مناسبت‌های اسلامی', en: 'Hijri calendar and Islamic occasions' },
  tasks: { ps: 'خپلې ورځنۍ دندې تنظیم کړئ', ar: 'نظّم مهامك اليومية', fa: 'کارهای روزانه خود را مدیریت کنید', en: 'Organize your daily tasks' },
  routines: { ps: 'ورځنی عبادتي روټین جوړ کړئ', ar: 'ابنِ روتينك التعبدي اليومي', fa: 'برنامه عبادی روزانه بسازید', en: 'Build a daily worship routine' },
  statistics: { ps: 'خپل ورځنی پرمختګ وګورئ', ar: 'تابع تقدّمك اليومي', fa: 'پیشرفت روزانه خود را ببینید', en: 'See your daily progress' },
  zakat: { ps: 'د زکات اندازه په اسانه محاسبه کړئ', ar: 'احسب زكاتك بسهولة', fa: 'زکات خود را به آسانی محاسبه کنید', en: 'Calculate your zakat easily' },
  assistant: { ps: 'له اسلامي مرستیال څخه پوښتنه وکړئ', ar: 'اسأل المساعد الإسلامي', fa: 'از دستیار اسلامی بپرسید', en: 'Ask the Islamic assistant' },
  search: { ps: 'په ټول اپ کې هر څه ولټوئ', ar: 'ابحث عن أي شيء في التطبيق', fa: 'در سراسر برنامه جستجو کنید', en: 'Search everything in the app' },
  notifications: { ps: 'خبرتیاوې او یادونې', ar: 'الإشعارات والتذكيرات', fa: 'اعلان‌ها و یادآوری‌ها', en: 'Notifications and reminders' },
  settings: { ps: 'ژبه، رنګ، خط او نور تنظیمات', ar: 'اللغة والألوان والخط وإعدادات أخرى', fa: 'زبان، رنگ، قلم و تنظیمات دیگر', en: 'Language, colors, font and more' },
  about: { ps: 'د اپ او جوړوونکي په اړه', ar: 'عن التطبيق والمطوّر', fa: 'درباره برنامه و سازنده', en: 'About the app and its maker' },
  admin: { ps: 'د محتوا اداره او بیاکتنه', ar: 'إدارة المحتوى ومراجعته', fa: 'مدیریت و بازبینی محتوا', en: 'Content management and review' },
};

export const DIRECTORY_STRINGS: Record<
  LanguageCode,
  { title: string; subtitle: string; searchPlaceholder: string; noResults: string; allSections: string }
> = {
  ps: {
    title: 'ټولې برخې',
    subtitle: 'هره برخه په خپله کټګورۍ کې ده — په اسانه یې پیدا کړئ',
    searchPlaceholder: 'برخه ولټوئ… لکه: قبله، زکات، حدیث',
    noResults: 'هېڅ برخه ونه موندل شوه. بل نوم وازمایئ.',
    allSections: 'ټولې برخې په کټګوریو کې',
  },
  ar: {
    title: 'كل الأقسام',
    subtitle: 'كل قسم في مجموعته — اعثر عليه بسهولة',
    searchPlaceholder: 'ابحث عن قسم… مثل: القبلة، الزكاة، الحديث',
    noResults: 'لم يتم العثور على قسم. جرّب اسماً آخر.',
    allSections: 'كل الأقسام مرتبة في مجموعات',
  },
  fa: {
    title: 'همه بخش‌ها',
    subtitle: 'هر بخش در گروه خودش است — به آسانی پیدایش کنید',
    searchPlaceholder: 'بخشی را جستجو کنید… مثل: قبله، زکات، حدیث',
    noResults: 'بخشی پیدا نشد. نام دیگری را امتحان کنید.',
    allSections: 'همه بخش‌ها در گروه‌ها',
  },
  en: {
    title: 'All Sections',
    subtitle: 'Every section sits in its own group — find it easily',
    searchPlaceholder: 'Search a section… e.g. Qibla, Zakat, Hadith',
    noResults: 'No section found. Try another name.',
    allSections: 'All sections, grouped',
  },
};

/** Short labels for the five bottom tabs. */
export const TAB_LABELS: Record<string, Record<LanguageCode, string>> = {
  dashboard: { ps: 'کور', ar: 'الرئيسية', fa: 'خانه', en: 'Home' },
  quran: { ps: 'قرآن', ar: 'القرآن', fa: 'قرآن', en: 'Quran' },
  prayer: { ps: 'لمونځ', ar: 'الصلاة', fa: 'نماز', en: 'Prayer' },
  adhkar: { ps: 'اذکار', ar: 'الأذكار', fa: 'اذکار', en: 'Adhkar' },
  more: { ps: 'نور', ar: 'المزيد', fa: 'بیشتر', en: 'More' },
};

export function categoryOf(moduleId: ModuleId): ModuleCategory | undefined {
  return MODULE_CATEGORIES.find((c) => c.items.includes(moduleId));
}

interface ModuleDirectoryProps {
  onNavigate: (mod: ModuleId) => void;
  showSearch?: boolean;
}

export const ModuleDirectory: React.FC<ModuleDirectoryProps> = ({ onNavigate, showSearch = true }) => {
  const { settings, t, isRTL, activeModule, notifications } = useApp();
  const lang = settings.language;
  const strings = DIRECTORY_STRINGS[lang];
  const [query, setQuery] = useState('');
  const unreadCount = notifications.filter((n) => !n.read).length;

  const visibleCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MODULE_CATEGORIES;
    return MODULE_CATEGORIES.map((cat) => ({
      ...cat,
      items: cat.items.filter((id) => {
        const label = (t.nav[id] || id).toLowerCase();
        const desc = (MODULE_DESCRIPTIONS[id]?.[lang] || '').toLowerCase();
        return label.includes(q) || desc.includes(q) || id.includes(q);
      }),
    })).filter((cat) => cat.items.length > 0);
  }, [query, t, lang]);

  return (
    <div className="space-y-6">
      {showSearch && (
        <label className="directory-search surface-card">
          <Search className="w-5 h-5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={strings.searchPlaceholder}
            aria-label={strings.searchPlaceholder}
            className="flex-1 min-w-0 bg-transparent outline-none text-sm font-medium"
          />
        </label>
      )}

      {visibleCategories.length === 0 && (
        <p className="text-sm text-center py-8" style={{ color: 'var(--text-muted)' }}>
          {strings.noResults}
        </p>
      )}

      {visibleCategories.map((cat) => (
        <section key={cat.id} aria-label={cat.label[lang]} className="space-y-2.5">
          <div className="flex items-baseline justify-between gap-3 px-1">
            <h3 className="directory-category-title">{cat.label[lang]}</h3>
            <span className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
              {cat.hint[lang]}
            </span>
          </div>
          <div className="surface-card rounded-3xl overflow-hidden divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
            {cat.items.map((id) => {
              const active = activeModule === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onNavigate(id)}
                  aria-current={active ? 'page' : undefined}
                  className="directory-row"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : undefined,
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <span className="directory-row-icon">
                    <Icon3D kind={id} size={30} />
                  </span>
                  <span className="flex-1 min-w-0 text-start">
                    <span
                      className="block text-[15px] font-bold truncate"
                      style={{ color: active ? 'var(--accent-primary)' : 'var(--text-primary)' }}
                    >
                      {t.nav[id] || id}
                    </span>
                    <span className="block text-xs truncate mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {MODULE_DESCRIPTIONS[id]?.[lang] || ''}
                    </span>
                  </span>
                  {id === 'notifications' && unreadCount > 0 && (
                    <span
                      className="text-[11px] font-bold px-2 py-0.5 rounded-full text-white font-mono-tabular shrink-0"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    >
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                  {isRTL ? (
                    <ChevronLeft className="w-5 h-5 shrink-0" style={{ color: 'var(--text-muted)' }} />
                  ) : (
                    <ChevronRight className="w-5 h-5 shrink-0" style={{ color: 'var(--text-muted)' }} />
                  )}
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

/** The "More / نور" tab: a calm, categorized directory of every section. */
export const MoreView: React.FC = () => {
  const { settings, t, setActiveModule, updateSettings } = useApp();
  const lang = settings.language;
  const strings = DIRECTORY_STRINGS[lang];
  const languageCodes: LanguageCode[] = ['ps', 'ar', 'fa', 'en'];

  return (
    <div className="space-y-6 max-w-3xl mx-auto w-full">
      <div className="text-center space-y-1.5 pt-1">
        <h2 className="modern-gradient-text text-2xl sm:text-3xl font-bold tracking-tight">{strings.title}</h2>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {strings.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-4 gap-1.5" role="group" aria-label={t.settingsModule.language}>
        {languageCodes.map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => updateSettings({ language: code })}
            className={`min-h-[44px] py-2 rounded-xl text-xs font-semibold truncate px-1 transition-all ${
              settings.language === code ? 'btn-primary' : 'surface-alt'
            }`}
          >
            {t.languageNames[code]}
          </button>
        ))}
      </div>

      <ModuleDirectory
        onNavigate={(mod) => {
          setActiveModule(mod);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
};
