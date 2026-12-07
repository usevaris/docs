import { sectionLandingUrl, source } from '@/lib/source';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { notFound, redirect } from 'next/navigation';
import { getMDXComponents, Link } from '@/components/mdx';
import { OpenAPIPage } from '@/components/api-page';
import { PageFooter } from '@/components/page-footer';
import { DocsHome } from '@/components/docs-home';
import { findNeighbour } from 'fumadocs-core/page-tree';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { getPageMarkdownUrl, githubUrl } from '@/lib/shared';

export default async function Page(props: PageProps<'/[[...slug]]'>) {
  const params = await props.params;

  // The docs home page, /docs: every section and the pages to start from.
  if (!params.slug || params.slug.length === 0) {
    return (
      <DocsPage tableOfContent={{ enabled: false }} tableOfContentPopover={{ enabled: false }}>
        <DocsHome />
      </DocsPage>
    );
  }

  const page = getPageOrRedirect(params.slug);

  const footer = { component: <PageFooter {...findNeighbour(source.getPageTree(), page.url)} /> };

  // API reference pages come from openapi.yaml, not from MDX files. The
  // operation layout in components/api-page.tsx carries the title, and its
  // examples take the place of the table of contents.
  if (page.type === 'openapi') {
    return (
        <DocsPage
          footer={footer}
          tableOfContent={{ enabled: false }}
          tableOfContentPopover={{ enabled: false }}
          full
        >
          <DocsBody>
            <OpenAPIPage {...page.data.getOpenAPIPageProps()} />
          </DocsBody>
        </DocsPage>
    );
  }

  const MDX = page.data.body;
  const markdownUrl = getPageMarkdownUrl(page).url;

  return (
      <DocsPage
        toc={page.data.toc}
        footer={footer}
        full={page.data.full}
      >
        <DocsTitle>{page.data.title}</DocsTitle>
        <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
        <div className="flex flex-row gap-2 items-center pb-6">
          {/* A fill a step off the page, and no border. */}
          <MarkdownCopyButton markdownUrl={markdownUrl} className={pageAction} />
          <ViewOptionsPopover
            className={pageAction}
            markdownUrl={markdownUrl}
            githubUrl={`${githubUrl}/blob/main/content/docs/${page.path}`}
          />
        </div>
        <DocsBody className="guide-body">
          <MDX
            components={getMDXComponents({
              // Lets a page link to another by its relative file path.
              a: createRelativeLink(source, page, Link),
            })}
          />
        </DocsBody>
      </DocsPage>
  );
}

const pageAction = 'border-0 bg-(--shade) hover:bg-(--shade-strong) data-[popup-open]:bg-(--shade-strong)';

export async function generateStaticParams() {
  // The home page, /docs, has no MDX file, so it goes in by hand.
  return [{ slug: [] }, ...source.generateParams()];
}

export async function generateMetadata(props: PageProps<'/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  if (!params.slug || params.slug.length === 0) {
    return {
      title: 'Varis docs',
      description: 'Publish services and skills that AI agents pay to use, or connect your agent to pay for them.',
    };
  }
  const page = getPageOrRedirect(params.slug);

  return {
    title: page.data.title,
    description: page.data.description,
  };
}

// The page at `slug`. A section's folder, such as /basics, has no page of
// its own: it redirects to the section's first page.
function getPageOrRedirect(slug: string[]) {
  const page = source.getPage(slug);
  if (page) return page;
  if (slug.length === 1) {
    const url = sectionLandingUrl(slug[0]);
    if (url) redirect(url);
  }
  notFound();
}
