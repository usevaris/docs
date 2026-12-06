import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { sectionFolder, sectionLandingUrl, source } from "@/lib/source";

// The pages most readers start from. Titles and descriptions come from each
// page's front matter.
const keyPages = [
  ["basics", "what-is-varis"],
  ["basics", "connect-an-agent"],
  ["basics", "connect-repositories"],
  ["services", "publish"],
  ["skills", "publish"],
  ["cli", "install"],
];

// Each section's folder in content/docs, with one line on what it holds.
// Titles come from the section's meta.json. The API reference comes last.
const sections = [
  {
    folder: "basics",
    blurb: "Introduction to Varis, working with agents, and how money moves.",
  },
  {
    folder: "services",
    blurb:
      "Expose an API to your services, computes, and more, for agents to buy.",
  },
  {
    folder: "skills",
    blurb: "Ship specialised skills to agents and push secure OTA updates.",
  },
  {
    folder: "cli",
    blurb: "Develop, test, and iterate locally, then deploy from the terminal.",
  },
  {
    folder: "sdks",
    blurb:
      "Develop and deploy faster with the TypeScript SDK, or in any language.",
  },
  {
    folder: "release-notes",
    blurb: "Learn about everything that changed in each release.",
  },
  {
    folder: "reference",
    blurb: "No SDK? Verify Varis's requests and report on long calls.",
  },
];

/**
 * The docs home page at /docs: the pages most readers start from, then
 * every section. The band above the title is drawn by the strip
 * (docs-header.tsx), outside the page's flow.
 */
export function DocsHome() {
  const pages = keyPages.flatMap((slug) => {
    const page = source.getPage(slug);
    return page ? [page] : [];
  });

  const sectionLinks = sections.flatMap(({ folder, blurb }) => {
    const url = sectionLandingUrl(folder);
    const title = sectionFolder(folder)?.name;
    return url && title ? [{ url, title, blurb }] : [];
  });

  return (
    <div className="docs-home">
      <h1>Documentation</h1>
      <p className="docs-home-lede">
        Deploy services and publish skills for agents. Ship secure OTA updates.
        And, if you choose, get paid by agents using your work.
      </p>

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
    </div>
  );
}
