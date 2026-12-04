import { source } from "@/lib/source";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { getLayoutTabs } from "fumadocs-ui/layouts/shared";
import type * as PageTree from "fumadocs-core/page-tree";
import { MethodBadge } from "@/components/method-badge";
import { OpenAppLink } from "@/components/open-app-link";
import { DocsHeader } from "@/components/docs-header";
import { DocsFooter } from "@/components/docs-footer";
import { Logo } from "@/components/logo";
import { SectionSwitcher } from "@/components/section-switcher";
import { SidebarSectionFolder } from "@/components/sidebar-folder";
import { githubUrl } from "@/lib/shared";

export default function Layout({ children }: LayoutProps<"/">) {
  const tree = source.getPageTree();
  // Each root folder in content/docs is a section: Basics, Services,
  // Skills, CLI & CI, SDKs, API Reference, and Release notes. From md up
  // they're tabs in the strip; below md, the section switcher at the top of
  // the drawer. The transform keeps each icon bare:
  // Fumadocs' default wraps it in a box sized for its own dropdown.
  const sections = getLayoutTabs(tree, { transform: (tab) => tab }).map(
    ({ title, icon, url }) => ({ title, icon, url }),
  );

  return (
    // The ruled frame (global.css): hairlines down the page at its edges and
    // either side of the article, with the strip across it near the top and
    // the footer across its foot.
    <div id="docs-frame">
      <DocsHeader sections={sections} />
      <DocsLayout
        tree={sidebarTree(tree)}
        nav={{
          // Fumadocs' phone header. From md up the strip has the mark.
          title: <Logo key="title" />,
          url: "/",
        }}
        githubUrl={githubUrl}
        // The section switcher replaces Fumadocs' dropdown. The sidebar still
        // shows only the current section's pages.
        tabs={false}
        sidebar={{
          banner: <SectionSwitcher key="sections" sections={sections} />,
          // Open app, at the foot of the phone drawer. From md up it's in
          // the strip (StripActions).
          footer: <OpenAppLink key="open-app" className="mt-3" />,
          collapsible: false,
          // On the docs home page, each section is one link, with no
          // dropdown of its pages.
          components: { Folder: SidebarSectionFolder },
        }}
        // From md up the strip has search, GitHub, and the theme switch
        // (StripActions), and global.css hides the sidebar's copies. Light or
        // dark, no system.
        themeSwitch={{ enabled: true, mode: "light-dark" }}
      >
        {children}
      </DocsLayout>
      <DocsFooter />
    </div>
  );
}

// The sidebar's view of the tree, which the page's breadcrumb shares:
//
// - Each section's index page (Services and Skills Overview, the API
//   Reference Overview) sits outside the section's children, so the sidebar
//   would skip it. It goes first in the list instead, above any heading.
// - Names truncate on one line. Sidebar items lay a name out as bare text in
//   a flex row, which wraps but never ends in "...", so it goes in a span.
// - Reference pages lead with their method in a bordered badge.
//
// Every element made here carries a key: Fumadocs puts names in child
// arrays, and React asks for keys on elements passed in from the server.
function sidebarTree(tree: PageTree.Root): PageTree.Root {
  return { ...tree, children: tree.children.map(sidebarNode) };
}

function sidebarNode(node: PageTree.Node): PageTree.Node {
  if (node.type === "separator") return node;
  if (node.type === "page") return { ...node, name: itemName(node) };

  const children = node.children.map(sidebarNode);
  if (node.root && node.index) {
    children.unshift(sidebarNode(node.index));
  }
  return {
    ...node,
    name: (
      <span key="name" className="min-w-0 truncate">
        {node.name}
      </span>
    ),
    children,
  };
}

function itemName(item: PageTree.Item) {
  const page = source.getNodePage(item);
  const method = page?.type === "openapi" ? page.data._openapi.method : undefined;
  if (!method) {
    return (
      <span key="name" className="min-w-0 truncate">
        {item.name}
      </span>
    );
  }
  return (
    <span key="name" className="flex min-w-0 items-center gap-2">
      <MethodBadge method={method} compact className="tree-method min-w-9" />
      <span className="truncate">{item.name}</span>
    </span>
  );
}
