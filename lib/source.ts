import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { withBasePath } from './shared';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { openapi } from './openapi';
import type * as PageTree from 'fumadocs-core/page-tree';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

// Operations in openapi.yaml that get no reference page: deprecated, and
// kept in the contract only while callers move off them. Named by
// operationId, which is each page's file name.
const deprecatedOperations = ['invokeDeprecated'];

function withoutOperations<T extends { files: { path: string }[] }>(source: T, operationIds: string[]): T {
  return {
    ...source,
    files: source.files.filter((file) => !operationIds.some((id) => file.path.endsWith(`/${id}.json`) || file.path.endsWith(`/${id}`))),
  };
}

export const source = loader(
  {
    docs: docs.toFumadocsSource(),
    // One virtual page per operation in openapi.yaml, under /docs/reference,
    // less the deprecated ones.
    openapi: withoutOperations(await openapi.staticSource({ baseDir: 'reference' }), deprecatedOperations),
  },
  {
    baseUrl: '/',
    // No openapi.loaderPlugin(): app/(docs)/layout.tsx draws method badges.
    plugins: [lucideIconsPlugin()],
  },
);

export const docsLlms = llms(source, {
  renderPage: async (page) => {
    const body =
      page.type === 'openapi'
        ? (page.data.description ?? '')
        : await page.data.getText('processed');

    return `# ${page.data.title} (${withBasePath(page.url)})

${body}`;
  },
});

/**
 * The first page of the section in content/docs/<folder>, such as
 * /basics/what-is-varis for basics. A section's folder URL, /basics, has no
 * page of its own and redirects here.
 */
export function sectionLandingUrl(folder: string): string | undefined {
  const section = sectionFolder(folder);
  return section ? firstPageUrl(section) : undefined;
}

/**
 * The section in content/docs/<folder>, as a node of the page tree. A
 * section with an index page, such as Services, starts at /services itself;
 * the others at a page under it, such as /basics/what-is-varis.
 */
export function sectionFolder(folder: string): PageTree.Folder | undefined {
  return source.getPageTree().children.find((node): node is PageTree.Folder => {
    if (node.type !== 'folder' || node.root !== true) return false;
    const url = firstPageUrl(node);
    return url === `/${folder}` || url?.startsWith(`/${folder}/`) === true;
  });
}

function firstPageUrl(node: PageTree.Node): string | undefined {
  if (node.type === 'page') return node.url;
  if (node.type !== 'folder') return undefined;
  if (node.index) return node.index.url;
  for (const child of node.children) {
    const url = firstPageUrl(child);
    if (url) return url;
  }
  return undefined;
}
