import { SITE_UPDATED } from '~/version';
import { debates } from '~/data/debates';
import { videos } from '~/data/videos';
import { allPeople } from '~/data/people';
import { categories } from '~/data/policies';
import { allCommunityOpenSourceProjects } from '~/data/community-opensource';
import { sortedUpdates } from '~/data/updates';
import {
  benchmarkCasePages,
  benchmarkDrilldownPages,
  legalItemPages,
  regionPages,
  leverPages,
  startupEntityPages,
} from '~/utils/entity-pages';
import { licenseLine } from '~/utils/license';

export const prerender = true;

const base = 'https://sgai.md';
const policyCount = categories.reduce((sum, category) => sum + category.policies.length, 0);
const projectCount = leverPages.filter((page) => page.kind === 'item').length;
const startupEntityCount = startupEntityPages.length;
const enrichedDrilldownCount = benchmarkDrilldownPages.filter((page) => !page.analysisPending).length;
const communityOpenSourceCount = allCommunityOpenSourceProjects.length;

const body = `# 新加坡 AI 观察

> Independent Chinese and English analysis of Singapore's AI strategy, policy, parliamentary debates, legal framework, public-sector levers, and ecosystem signals.

Last updated: ${SITE_UPDATED}
Primary languages: zh-CN (default), en
Canonical domain: ${base}
Sitemap: ${base}/sitemap-index.xml
Full LLM index: ${base}/llms-full.txt
${licenseLine('en')}

## High-value Pages

- ${base}/ — English homepage and editorial thesis.
- ${base}/zh/ — Chinese homepage.
- ${base}/updates/ — ${sortedUpdates().length} recent updates across policies, debates, videos, startups, and longform (RSS at ${base}/updates.rss.xml; ZH mirror at ${base}/zh/updates/).
- ${base}/policies/ — ${policyCount} Singapore AI policy documents with source links and bilingual summaries.
- ${base}/debates/ — ${debates.length} AI-related Singapore Parliament debate records.
- ${base}/voices/ — ${allPeople.length} people profiles connected to debates, policies, and videos.
- ${base}/videos/ — ${videos.length} curated AI videos with readable transcript support.
- ${base}/levers/ — ${projectCount} national AI lever projects grouped by AI-injection path.
- ${base}/legal-ai/ — ${legalItemPages.length} Singapore AI legal-framework cards.
- ${base}/benchmarking/ — ${regionPages.length} region profiles, ${benchmarkCasePages.length} concrete benchmark cases, and ${enrichedDrilldownCount} enriched region drilldowns. Stub drilldowns are excluded from indexing until deep analysis is added.
- ${base}/startups/ — ${startupEntityCount} Singapore AI startup ecosystem entity profiles.
- ${base}/community-opensource/ — ${communityOpenSourceCount} community open-source project profiles from universities, corporate labs, and startups.
- ${base}/references/ — Official sources, reports, datasets, and research references.

## Agent interfaces

- ${base}/agent/ — how to use sgai from an agent (skill / RSS / JSON / Markdown twins); zh mirror at ${base}/zh/agent/.
- ${base}/skill/SKILL.md — Claude-style skill; url map at ${base}/skill/url-map.json.
- ${base}/data/index.json — dataset catalogue (start here); ${base}/openapi.json — the OpenAPI contract for all of them.
- ${base}/data/records.json, ${base}/data/debates.json, ${base}/data/policies.json, ${base}/data/tracker.json, ${base}/data/jobs-index.json, ${base}/data/targets.json, ${base}/data/government-ai.json, ${base}/data/videos.json, ${base}/data/debates.csv — machine-readable datasets. Each JSON wraps its rows in an envelope (schemaVersion / license / count / items); every row carries links.sgai with its page URL in all five languages.
- ${base}/updates.rss.xml — one RSS item per new record (zh/zh-tw mirrors under /<lang>/).
- Markdown twin of every debate / policy / video page: same path without the trailing slash, plus .md (e.g. ${base}/debates/<id>.md).

## Content Notes

- Pages are statically rendered by Astro; core text, headings, metadata, and JSON-LD are present in raw HTML.
- English pages live at root paths (route default). Chinese mirrors live under /zh/.
- Detail pages are preferred over list pages when citing a specific debate, person, video, project, legal item, policy, company, investor, exit, benchmark case, or country profile.
- Non-original facts link to official or public sources where available.
`;

export function GET() {
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
