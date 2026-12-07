import type { ThemeRegistration } from 'shiki';

/**
 * Varis's colours for code: one hue per kind of token, so keys, strings,
 * numbers, and keywords each read apart, on the graphite code background.
 * Light and dark share the scheme; the dark one is lighter and warmer.
 */
function theme(name: string, type: 'light' | 'dark', c: Palette): ThemeRegistration {
  return {
    name,
    type,
    colors: { 'editor.background': c.background, 'editor.foreground': c.text },
    fg: c.text,
    bg: c.background,
    tokenColors: [
      { settings: { foreground: c.text } },
      {
        scope: ['comment', 'punctuation.definition.comment'],
        settings: { foreground: c.comment, fontStyle: 'italic' },
      },
      {
        scope: [
          'punctuation',
          'meta.brace',
          'punctuation.separator',
          'punctuation.definition.string',
          'punctuation.support.type.property-name',
        ],
        settings: { foreground: c.punctuation },
      },
      {
        scope: ['support.type.property-name', 'meta.object-literal.key', 'entity.name.tag.yaml', 'variable.other.property'],
        settings: { foreground: c.key },
      },
      { scope: ['string', 'string.quoted', 'string.template'], settings: { foreground: c.string } },
      { scope: ['constant.numeric', 'constant.other.color'], settings: { foreground: c.number } },
      {
        scope: ['constant.language', 'support.constant', 'variable.language'],
        settings: { foreground: c.constant },
      },
      {
        scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.operator.new'],
        settings: { foreground: c.keyword },
      },
      {
        scope: [
          'entity.name.function',
          'support.function',
          'entity.name.command',
          'support.function.builtin',
          'meta.function-call entity.name.function',
        ],
        settings: { foreground: c.function },
      },
      {
        scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class'],
        settings: { foreground: c.type },
      },
      { scope: ['constant.other.option', 'variable.parameter'], settings: { foreground: c.option } },
      { scope: ['keyword.operator'], settings: { foreground: c.punctuation } },
    ],
  };
}

interface Palette {
  background: string;
  text: string;
  comment: string;
  punctuation: string;
  key: string;
  string: string;
  number: string;
  constant: string;
  keyword: string;
  function: string;
  type: string;
  option: string;
}

export const varisLight = theme('varis-light', 'light', {
  background: '#e8e8e5',
  text: '#15140f',
  comment: '#86837c',
  punctuation: '#86837c',
  key: '#b23807',
  string: '#16834a',
  number: '#6d3fc0',
  constant: '#946100',
  keyword: '#b0245e',
  function: '#1d5fb8',
  type: '#0f7480',
  option: '#4f4d48',
});

export const varisDark = theme('varis-dark', 'dark', {
  background: '#1a1915',
  text: '#f2f2f0',
  comment: '#6a6862',
  punctuation: '#86837c',
  key: '#ff8a52',
  string: '#6ccf96',
  number: '#b79cff',
  constant: '#e8b84d',
  keyword: '#f07aac',
  function: '#7eaaff',
  type: '#5fc8d1',
  option: '#a8a59e',
});
