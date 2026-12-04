import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { sectionFolder, sectionLandingUrl, source } from '@/lib/source';

// Each section's folder in content/docs, with one line on what it holds.
// Titles come from the section's meta.json.
const sections = [
  { folder: 'basics', blurb: 'What Varis is, connecting an agent, and how money moves.' },
  { folder: 'services', blurb: 'Publish an HTTPS service and get paid for each call.' },
  { folder: 'skills', blurb: 'Publish a skill, set its price, and install skills in your agent.' },
  { folder: 'cli', blurb: 'Install the varis CLI and publish from your terminal.' },
  { folder: 'sdks', blurb: 'Build a provider with the TypeScript SDK, or in any language.' },
  { folder: 'reference', blurb: 'Every endpoint of the Varis API.' },
  { folder: 'release-notes', blurb: 'What changed in each release.' },
];

// The pages most readers start from. Titles and descriptions come from each
// page's front matter.
const keyPages = [
  ['basics', 'what-is-varis'],
  ['basics', 'connect-an-agent'],
  ['services', 'publish'],
  ['services', 'handle-requests'],
  ['cli', 'install'],
  ['basics', 'topup'],
];

/**
 * The docs home page at /docs: every section, then the pages most readers
 * start from.
 */
export function DocsHome() {
  const sectionLinks = sections.flatMap(({ folder, blurb }) => {
    const url = sectionLandingUrl(folder);
    const title = sectionFolder(folder)?.name;
    return url && title ? [{ url, title, blurb }] : [];
  });

  const pages = keyPages.flatMap((slug) => {
    const page = source.getPage(slug);
    return page ? [page] : [];
  });

  return (
    <div className="docs-home">
      <h1>Varis docs</h1>
      <p className="docs-home-lede">
        Publish services and skills that AI agents pay to use, or connect your agent to pay for them.
      </p>

      <h2>Sections</h2>
      <ul className="docs-home-grid">
        {sectionLinks.map(({ url, title, blurb }) => (
          <li key={url}>
            <Link href={url}>
              <span className="docs-home-title">
                {title}
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </span>
              <span className="docs-home-blurb">{blurb}</span>
            </Link>
          </li>
        ))}
      </ul>

      <h2>Start here</h2>
      <ul className="docs-home-list">
        {pages.map((page) => (
          <li key={page.url}>
            <Link href={page.url}>
              <span className="docs-home-title">{page.data.title}</span>
              <span className="docs-home-blurb">{page.data.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
