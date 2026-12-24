import type { CachedSurah } from '../types';

// Full Quran bundled with the app for complete offline reading.
// Source: AlQuran Cloud (api.alquran.cloud) editions —
// quran-uthmani (Tanzil Uthmani text), ps.abdulwali (Pashto translation
// by Abdul Wali), fa.ansarian, en.sahih (Saheeh International) and
// ar.muyassar (Tafsir al-Muyassar). See public/quran-full.json "source".
type BundledAyah = [string, string, string, string, string, number, number, number];

let cache: BundledAyah[][] | null = null;
let loading: Promise<BundledAyah[][] | null> | null = null;

async function loadBundled(): Promise<BundledAyah[][] | null> {
  if (cache) return cache;
  if (!loading) {
    loading = (async () => {
      try {
        const res = await fetch('quran-full.json');
        if (res.ok) {
          const data = (await res.json()) as { surahs: BundledAyah[][] };
          cache = data.surahs;
          return cache;
        }
      } catch {
        // fall through to the split parts below
      }
      try {
        // The same bundled Quran, split into parts (used when the single
        // quran-full.json file is not present, e.g. in the GitHub repo).
        const parts = await Promise.all(
          [1, 2, 3, 4].map(async (i) => {
            const res = await fetch(`quran-part${i}.json`);
            if (!res.ok) throw new Error(`quran-part${i}`);
            return ((await res.json()) as { surahs: BundledAyah[][] }).surahs;
          }),
        );
        cache = parts.flat();
        return cache;
      } catch {
        return null;
      }
    })();
  }
  return loading;
}

export async function loadBundledSurah(surahNum: number): Promise<CachedSurah | null> {
  const surahs = await loadBundled();
  const ayahs = surahs?.[surahNum - 1];
  if (!ayahs?.length) return null;
  return {
    number: surahNum,
    downloadedAt: 1700000000000,
    offlineReady: true,
    ayahs: ayahs.map((a, idx) => ({
      numberInSurah: idx + 1,
      arabic: a[0],
      ps: a[1],
      fa: a[2],
      en: a[3],
      tafsirAr: a[4],
      tafsirSource: 'التفسير الميسر (مجمع الملك فهد) — AlQuran Cloud',
      juz: a[5],
      page: a[6],
      globalNumber: a[7],
    })),
  };
}
