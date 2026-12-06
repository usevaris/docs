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

// The operations in openapi.yaml that get a reference page: the ones a
// provider without the SDK calls to run a service. Agents use the MCP
// server, and the SDK and CLI cover the rest, so the other operations stay
// in the contract without a page. Named by operationId, which is each
// page's file name.
const documentedOperations = ['sendInvocationNotification', 'listSigningKeys'];

function onlyOperations<T extends { files: { path: string }[] }>(source: T, operationIds: string[]): T {
  return {
    ...source,
    // Each page's path is reference/<operationId>.mdx.
    files: source.files.filter((file) => {
      const name = file.path.split('/').pop()?.replace(/\.[^.]+$/, '');
      return name !== undefined && operationIds.includes(name);
    }),
  };
}

export const source = loader(
  {
    docs: docs.toFumadocsSource(),
    // One virtual page per documented operation, under /docs/reference.
    openapi: onlyOperations(await openapi.staticSource({ baseDir: 'reference' }), documentedOperations),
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
