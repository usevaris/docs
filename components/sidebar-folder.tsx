'use client';

import type { ReactNode } from 'react';
import type * as PageTree from 'fumadocs-core/page-tree';
import { SidebarItem } from 'fumadocs-ui/components/sidebar/base';

// Fumadocs' item classes (layouts/docs/slots/sidebar.js), so a section reads
// as any other row. global.css adds the frame's marks and padding.
const itemClass =
  'relative flex flex-row items-center gap-2 p-2 text-start text-fd-muted-foreground wrap-anywhere';

/**
 * The sidebar's folders. Inside a section the sidebar lists that section's
 * pages, so a section's own folder shows only on the docs home page, where
 * the sidebar lists the whole tree. There each section is one link to its
 * first page, as in the strip, with no dropdown of its pages.
 *
 * The sections hold no folders of their own, so any other folder just lists
 * its pages.
 */
export function SidebarSectionFolder({ item, children }: { item: PageTree.Folder; children: ReactNode }) {
  if (!item.root) return <>{children}</>;

  const url = item.index?.url ?? item.children.find((node) => node.type === 'page')?.url;
  if (!url) return null;

  return (
    <SidebarItem href={url} className={itemClass}>
      {item.name}
    </SidebarItem>
  );
}
