import React, { useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ASMA_UL_HUSNA, type AsmaName } from '../data/asmaData';
import { matchesNormalized } from '../utils/searchNormalize';
import { Icon3D } from './Icons3D';

const LABELS = {
  ps: { search: 'نوم ولټوئ…', source: 'سرچینه: جامع الترمذي ۳۵۰۷ — نومونه او انګلیسي معناوې له Aladhan څخه، پښتو معناوې د دې اپ لپاره ژباړل شوې دي.', tap: 'د ذکر لپاره پر نوم ټېپ وکړئ', count: 'شمېر', reset: 'بیا پیل' },
  ar: { search: 'ابحث عن اسم…', source: 'المصدر: جامع الترمذي 3507 — الأسماء من Aladhan.', tap: 'اضغط على الاسم للذكر', count: 'العدد', reset: 'إعادة' },
  fa: { search: 'جستجوی نام…', source: 'منبع: جامع ترمذی ۳۵۰۷ — نام‌ها از Aladhan.', tap: 'برای ذکر روی نام بزنید', count: 'شمارش', reset: 'از نو' },
  en: { search: 'Search a name…', source: 'Source: Jami\' at-Tirmidhi 3507 — names and English meanings via Aladhan; Pashto meanings translated for this app.', tap: 'Tap a name to count dhikr', count: 'Count', reset: 'Reset' },
} as const;

export const AsmaView: React.FC = () => {
  const { settings, t } = useApp();
  const lang = settings.language;
  const labels = LABELS[lang];
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<AsmaName | null>(null);
  const [count, setCount] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim();
    if (!q) return ASMA_UL_HUSNA;
    return ASMA_UL_HUSNA.filter(
      (n) =>
        matchesNormalized(n.arabic, q) ||
        matchesNormalized(n.transliteration, q) ||
        matchesNormalized(n.en, q) ||
        matchesNormalized(n.ps, q) ||
        String(n.number) === q
    );
  }, [query]);

  const meaning = (n: AsmaName) => (lang === 'en' || lang === 'ar' ? n.en : n.ps);

  return (
    <div className="space-y-5">
      <section className="modern-hero surface-elevated overflow-hidden p-6 sm:p-8 text-center space-y-3">
        <div className="flex justify-center"><Icon3D kind="asma" size={52} /></div>
        <h2 className="modern-gradient-text text-2xl sm:text-3xl font-bold">{t.nav.asma}</h2>
        <p className="font-arabic text-lg leading-loose" dir="rtl">
          إِنَّ لِلَّهِ تِسْعَةً وَتِسْعِينَ اسْمًا، مِائَةً إِلَّا وَاحِدًا، مَنْ أَحْصَاهَا دَخَلَ الْجَنَّةَ
        </p>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{labels.source}</p>
        <div className="relative max-w-md mx-auto">
          <Search className="w-4 h-4 absolute start-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.search}
            className="modern-input w-full ps-9 pe-3 py-2.5 text-sm"
          />
        </div>
      </section>

      {selected && (
        <section className="surface-elevated rounded-3xl p-6 text-center space-y-3">
          <div className="text-xs font-mono-tabular" style={{ color: 'var(--text-muted)' }}>{selected.number} / 99</div>
          <button
            type="button"
            onClick={() => setCount((c) => c + 1)}
            className="block w-full py-4 rounded-3xl surface-alt active:scale-[0.99] transition-transform"
            aria-label={labels.tap}
          >
            <div className="font-arabic text-5xl leading-relaxed" dir="rtl" style={{ color: 'var(--accent-primary)' }}>{selected.arabic}</div>
            <div className="text-sm font-semibold mt-1">{selected.transliteration}</div>
            <div className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{meaning(selected)}</div>
            <div className="font-mono-tabular text-3xl font-bold mt-3">{count}</div>
            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{labels.tap}</div>
          </button>
          <button type="button" onClick={() => setCount(0)} className="btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5">
            <RotateCcw className="w-3.5 h-3.5" /> {labels.reset}
          </button>
        </section>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {filtered.map((n) => (
          <button
            key={n.number}
            type="button"
            onClick={() => { setSelected(n); setCount(0); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="interactive-tile p-4 text-center space-y-1"
            style={selected?.number === n.number ? { borderColor: 'var(--accent-primary)' } : undefined}
          >
            <div className="text-[10px] font-mono-tabular" style={{ color: 'var(--text-muted)' }}>{n.number}</div>
            <div className="font-arabic text-2xl leading-relaxed" dir="rtl" style={{ color: 'var(--accent-primary)' }}>{n.arabic}</div>
            <div className="text-xs font-semibold truncate">{n.transliteration}</div>
            <div className="text-[11px] leading-snug" style={{ color: 'var(--text-secondary)' }}>{meaning(n)}</div>
          </button>
        ))}
      </div>
    </div>
  );
};
