import React, { useState } from 'react';
import { BookOpenCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GUIDE_SECTIONS } from '../data/guideData';
import { getText } from '../i18n/translations';
import { Icon3D } from './Icons3D';

const NOTE = {
  ps: 'یادونه: دا لنډ لارښود د قرآن او صحیح سنت پر بنسټ دی. د مذهبونو ترمنځ په ځینو جزئیاتو کې توپیر شته؛ د تفصیلي احکامو لپاره له باوري عالم څخه پوښتنه وکړئ.',
  ar: 'تنبيه: هذا دليل مختصر مبني على القرآن والسنة الصحيحة. قد تختلف بعض التفاصيل بين المذاهب؛ اسأل عالماً موثوقاً عن الأحكام التفصيلية.',
  fa: 'توجه: این راهنمای مختصر بر اساس قرآن و سنت صحیح است. برخی جزئیات میان مذاهب متفاوت است؛ احکام تفصیلی را از عالم معتبر بپرسید.',
  en: 'Note: this brief guide is based on the Qur\'an and authentic Sunnah. Some details differ between madhhabs; ask a qualified scholar for detailed rulings.',
} as const;

export const GuideView: React.FC = () => {
  const { settings, t } = useApp();
  const lang = settings.language;
  const [activeId, setActiveId] = useState(GUIDE_SECTIONS[0].id);
  const section = GUIDE_SECTIONS.find((s) => s.id === activeId) || GUIDE_SECTIONS[0];
  const pick = (obj: { ps: string; en: string; fa: string }) =>
    lang === 'en' || lang === 'ar' ? obj.en : lang === 'fa' ? obj.fa : obj.ps;

  return (
    <div className="space-y-5">
      <section className="modern-hero surface-elevated overflow-hidden p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-3">
          <Icon3D kind="guide" size={44} />
          <h2 className="modern-gradient-text text-2xl sm:text-3xl font-bold">{t.nav.guide}</h2>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{NOTE[lang]}</p>
        <div className="flex flex-wrap gap-2">
          {GUIDE_SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveId(s.id)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all active:scale-95 ${s.id === activeId ? 'btn-primary' : 'surface-alt'}`}
            >
              {getText(lang, s.title)}
            </button>
          ))}
        </div>
      </section>

      <section className="surface-card rounded-3xl p-6 sm:p-8 space-y-5">
        <h3 className="text-xl font-bold">{getText(lang, section.title)}</h3>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{pick(section.intro)}</p>
        <ol className="space-y-3">
          {section.steps.map((step, idx) => (
            <li key={idx} className="flex gap-3 items-start surface-alt rounded-2xl p-4">
              <span
                className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white font-mono-tabular"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                {idx + 1}
              </span>
              <span className="text-sm leading-relaxed">{pick(step)}</span>
            </li>
          ))}
        </ol>
        {section.dua && (
          <div className="modern-prayer-strip surface-alt p-5 space-y-2 text-center">
            <p className="font-arabic text-xl leading-loose" dir="rtl">{section.dua.arabic}</p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {lang === 'en' || lang === 'ar' ? section.dua.en : section.dua.ps}
            </p>
            <p className="text-[11px] font-semibold" style={{ color: 'var(--accent-primary)' }}>{section.dua.reference}</p>
          </div>
        )}
        <p className="flex items-center gap-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
          <BookOpenCheck className="w-3.5 h-3.5 shrink-0" />
          <span>{section.reference}</span>
        </p>
      </section>
    </div>
  );
};
