import { siteUrl } from '@/lib/shared';

// The website's pages, outside the docs zone, so plain links: a Next <Link>
// would add basePath.
const links = [
  { label: 'Privacy', href: `${siteUrl}/legal/privacy` },
  { label: 'Terms', href: `${siteUrl}/legal/terms` },
  { label: 'Changelog', href: `${siteUrl}/changelog` },
];

/**
 * A thin footer across the whole frame, under the sidebar, the article, and
 * the right column alike, as on the website: the copyright on the left and
 * the website's links on the right. global.css draws its rules.
 */
export function DocsFooter() {
  return (
    <footer id="docs-footer">
      <p>© {new Date().getFullYear()} Varis</p>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
