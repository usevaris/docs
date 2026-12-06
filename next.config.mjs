import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // A zone of usevaris.com: the main app rewrites /docs and /docs/* here.
  // basePath also prefixes /_next assets, so no assetPrefix is needed.
  basePath: '/docs',
  // lib/openapi.ts reads openapi.yaml from disk at request time, for search
  // and any page not prerendered. File tracing can't see that path.
  outputFileTracingIncludes: {
    '/*': ['./openapi.yaml'],
  },
  // Old URLs from before the docs split into sections, December 2026, so
  // links and search results keep working. Paths are under basePath.
  async redirects() {
    return [
      ['/quickstart/agent', '/basics/connect-an-agent'],
      ['/quickstart/publish', '/services/publish'],
      ['/quickstart', '/basics/connect-an-agent'],
      ['/concepts', '/basics/concepts'],
      ['/earnings/fees-and-refunds', '/basics/fees-and-refunds'],
      ['/earnings/payouts', '/basics/payouts'],
      ['/earnings', '/basics/earnings'],
      ['/use/topup', '/basics/topup'],
      ['/use/spend-limits', '/basics/spend-limits'],
      ['/use/connect-an-assistant', '/basics/connect-an-assistant'],
      ['/use/agent-keys', '/basics/headless-agents'],
      ['/use/invoke', '/services/call'],
      ['/use', '/basics/topup'],
      ['/publish/create', '/services/publish'],
      ['/publish/update', '/services/update'],
      ['/publish/handle-requests', '/services/handle-requests'],
      ['/publish/long-running-tasks', '/services/long-running-tasks'],
      ['/publish', '/services'],
      ['/cli/varis-json', '/sdks/other-languages/manifest'],
      ['/sdks/typescript', '/sdks/typescript/installation'],
      ['/sdks/other-languages', '/sdks/other-languages/manifest'],
      ['/changelog/2026', '/release-notes'],
      ['/changelog', '/release-notes'],
      // Reference pages for operations the docs no longer cover, December 2026.
      ['/reference/getSkill', '/reference'],
      ['/reference/getSkillById', '/reference'],
      ['/reference/installSkill', '/reference'],
      ['/reference/downloadSkillBundle', '/reference'],
      ['/reference/searchServices', '/reference'],
      ['/reference/getService', '/reference'],
      ['/reference/publishService', '/reference'],
      ['/reference/updateService', '/reference'],
      ['/reference/invoke', '/reference'],
      ['/reference/getInvocation', '/reference'],
      ['/reference/startDeviceAuthorisation', '/reference'],
      ['/reference/exchangeDeviceCode', '/reference'],
      ['/reference/logout', '/reference'],
      ['/reference/listMyOwners', '/reference'],
      ['/reference/listMyAgents', '/reference'],
      ['/reference/invokeDeprecated', '/reference'],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default withMDX(config);
