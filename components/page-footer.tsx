import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type * as PageTree from 'fumadocs-core/page-tree';

/**
 * Previous and next pages in the current section, by title only. Replaces
 * Fumadocs' footer, whose cards carry each page's description too.
 */
export function PageFooter({ previous, next }: { previous?: PageTree.Item; next?: PageTree.Item }) {
  if (!previous && !next) return null;

  return (
    <nav aria-label="More pages" className="page-footer not-prose mt-10 grid max-w-[560px] gap-4 sm:grid-cols-2">
      {previous ? (
        <Link href={previous.url} className={card}>
          <ArrowLeft className={arrow} />
          {previous.name}
        </Link>
      ) : (
        // Holds the left column on wide screens; stacked, it would be a gap.
        <div className="max-sm:hidden" />
      )}
      {next && (
        <Link href={next.url} className={`${card} justify-end text-end`}>
          {next.name}
          <ArrowRight className={arrow} />
        </Link>
      )}
    </nav>
  );
}

// Bare links, with no border or padding: the arrow and the title, turning
// orange on hover, as the article's links do.
const card =
  'group flex items-center gap-3 text-sm text-fd-foreground transition-colors hover:text-(--accent)';
const arrow = 'size-4 shrink-0 text-fd-muted-foreground transition-colors group-hover:text-(--accent)';
