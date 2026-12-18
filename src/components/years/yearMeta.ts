import { t, type Lang } from '~/i18n';
import { yearSummaries } from '~/utils/record';

/** Title and description of one year page. */
export function yearMeta(year: number, lang: Lang): { title: string; description: string } {
  const s = yearSummaries().find((y) => y.year === year);
  return {
    title: t(lang, 'yearPageTitle').replace('{year}', String(year)),
    description: t(lang, 'yearPageDesc')
      .replace('{year}', String(year))
      .replace('{said}', String(s?.counts.said ?? 0))
      .replace('{done}', String(s?.counts.done ?? 0)),
  };
}
