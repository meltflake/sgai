import { getAsset } from './utils/permalinks';
import { SITE_VERSION, SITE_UPDATED } from './version';
import { localizedHref, t, type Lang } from './i18n';

// Navigation (2026-12 redesign). The header carries the six entries of the
// record. Reference sections, site pages and archived sections live in the
// footer only.

const lh = (path: string, lang: Lang): string => localizedHref(path, lang);

export function getHeaderData(lang: Lang) {
  return {
    links: [
      { text: t(lang, 'navYears'), href: lh('/years/', lang) },
      { text: t(lang, 'navTopicsShort'), href: lh('/topics/', lang) },
      { text: t(lang, 'navParliamentShort'), href: lh('/debates/', lang) },
      { text: t(lang, 'navPoliciesShort'), href: lh('/policies/', lang) },
      { text: t(lang, 'navDataShort'), href: lh('/data/', lang) },
      { text: t(lang, 'navEssays'), href: lh('/blog/', lang) },
    ],
  };
}

export function getFooterData(lang: Lang) {
  const handle = 'wulujia';
  const maintainedLine = t(lang, 'footerMaintainedBy').replace('{handle}', handle);
  return {
    links: [
      {
        title: t(lang, 'footRecord'),
        links: [
          { text: t(lang, 'navYears'), href: lh('/years/', lang) },
          { text: t(lang, 'navTopicsShort'), href: lh('/topics/', lang) },
          { text: t(lang, 'navParliamentShort'), href: lh('/debates/', lang) },
          { text: t(lang, 'navPoliciesShort'), href: lh('/policies/', lang) },
          { text: t(lang, 'navDataShort'), href: lh('/data/', lang) },
          { text: t(lang, 'navEssays'), href: lh('/blog/', lang) },
        ],
      },
      {
        title: t(lang, 'footReference'),
        links: [
          { text: t(lang, 'guidesTitle'), href: lh('/guides/', lang) },
          { text: t(lang, 'govAiTitle'), href: lh('/government-ai/', lang) },
          { text: t(lang, 'targetsTitle'), href: lh('/targets/', lang) },
          { text: t(lang, 'navPeople'), href: lh('/voices/', lang) },
          { text: t(lang, 'navLaw'), href: lh('/legal-ai/', lang) },
          { text: t(lang, 'navProgrammes'), href: lh('/levers/', lang) },
          { text: t(lang, 'navOrgs'), href: lh('/ecosystem/', lang) },
          { text: t(lang, 'navCompanies'), href: lh('/startups/', lang) },
          { text: t(lang, 'navTalent'), href: lh('/talent/', lang) },
        ],
      },
      {
        title: t(lang, 'footSite'),
        links: [
          { text: t(lang, 'navAboutSite'), href: lh('/about/', lang) },
          { text: t(lang, 'updatesNav'), href: lh('/updates/', lang) },
          { text: t(lang, 'navSearch'), href: lh('/search/', lang) },
          { text: t(lang, 'navAsk'), href: lh('/ask/', lang) },
          { text: t(lang, 'navAgent'), href: lh('/agent/', lang) },
        ],
      },
      {
        title: t(lang, 'footArchive'),
        links: [
          { text: t(lang, 'navArchiveVideos'), href: lh('/videos/', lang) },
          { text: t(lang, 'navArchiveSignals'), href: lh('/signals/', lang) },
          { text: t(lang, 'navComparisons'), href: lh('/benchmarking/', lang) },
          { text: t(lang, 'navOpensource'), href: lh('/opensource/', lang) },
          { text: t(lang, 'navCommunityOpensource'), href: lh('/community-opensource/', lang) },
          { text: t(lang, 'navFieldnotes'), href: lh('/fieldnotes/', lang) },
        ],
      },
    ],
    socialLinks: [
      { ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/meltflake/sgai' },
      { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset(localizedHref('/rss.xml', lang)) },
    ],
    footNote: `${t(lang, 'siteName')} v${SITE_VERSION} · ${t(lang, 'freshnessUpdated')} ${SITE_UPDATED} · ${maintainedLine}`,
  };
}
