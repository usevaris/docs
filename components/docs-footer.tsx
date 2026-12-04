import { siteUrl } from '@/lib/shared';

// The website's pages, outside the docs zone, so plain links: a Next <Link>
// would add basePath.
const links = [
  { label: 'Privacy', href: `${siteUrl}/legal/privacy` },
  { label: 'Terms', href: `${siteUrl}/legal/terms` },
  { label: 'Changelog', href: `${siteUrl}/changelog` },
];

/**
 * A thin footer across the whole window, like the strip, with its contents
 * kept inside the frame: the copyright on the left and the website's links
 * on the right. global.css draws its rules.
 */
export function DocsFooter() {
  return (
    <footer id="docs-footer">
      <div className="docs-footer-inner">
        <p>© {new Date().getFullYear()} Varis</p>
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
