'use client';
import { createOpenAPIPage } from 'fumadocs-openapi/ui';
import { ApiOperation } from './api-operation';
import { varisDark, varisLight } from '@/lib/code-themes';

// The playground is off: it would call api.usevaris.com from the reader's
// browser with a real agent key, spending real credits.
//
// Each operation is laid out in two columns, after Mintlify's API pages:
// the readable column on the left, drawn by ApiOperation from the spec, and
// Fumadocs' request and response examples on the right, sticky as the page
// scrolls. Below 56rem of width the examples follow the text. From xl up,
// global.css widens the examples to fill the frame's right column exactly.
export const OpenAPIPage = createOpenAPIPage({
  playground: { enabled: false },
  // The examples' code in Varis's colours (lib/code-themes.ts), in place of
  // GitHub's, whose keys and strings are both blue.
  shikiOptions: { themes: { light: varisLight, dark: varisDark } },
  content: {
    renderOperationLayout: (slots, { path, method, operation }) => (
      <div className="api-layout flex flex-col gap-12 @4xl:flex-row @4xl:items-start @4xl:justify-between">
        <div className="api-body not-prose w-full max-w-[560px] min-w-0">
          <ApiOperation operation={operation} method={method} path={path} />
        </div>
        <div className="api-examples w-full min-w-0 text-sm @4xl:sticky @4xl:top-[calc(var(--fd-docs-row-1,2rem)+2rem)] @4xl:max-w-[24rem]">
          {slots.apiExample}
        </div>
      </div>
    ),
  },
});
