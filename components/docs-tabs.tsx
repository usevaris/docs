'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { currentSection, type Section } from './section-switcher';

/**
 * The docs' sections (Basics, Services, Skills, and the rest) as a row of
 * names in the strip, from md up. Each is a root folder in content/docs,
 * with its own sidebar. global.css marks the current one in orange.
 */
export function DocsTabs({ sections }: { sections: Section[] }) {
  const pathname = usePathname();
  const current = currentSection(sections, pathname);

  return (
    <nav id="docs-tabs" aria-label="Sections">
      {sections.map((section) => {
        const active = section === current;
        return (
          <Link
            key={section.url}
            href={section.url}
            aria-current={active ? 'page' : undefined}
            data-active={active}
            className="docs-tab"
          >
            {section.title}
          </Link>
        );
      })}
    </nav>
  );
}
