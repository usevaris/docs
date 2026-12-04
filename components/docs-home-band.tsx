"use client";

import { useTheme } from "next-themes";
import { GlyphCanvas } from "./glyph-canvas";

// How strong the marks are in each theme. Orange stands out more on the
// dark page than on the light one, so the marks are fainter there, to
// stay as quiet as they are in light mode.
const INK = { light: 1, dark: 0.55 };

// The planet's size, in CSS pixels: smaller than the website hero's, to
// suit the band.
const MASS = 180;

/**
 * The band at the top of the docs home page: the website's glyph field,
 * bending around the pointer. It runs from the top of the window, between
 * the article's two lines, and fades out behind the title. It sits outside
 * the page's flow, so the title stays where it is. global.css places it.
 */
export function DocsHomeBand() {
  const { resolvedTheme } = useTheme();
  const ink = resolvedTheme === "dark" ? INK.dark : INK.light;

  return (
    <div className="docs-home-band" aria-hidden="true">
      <GlyphCanvas mass={MASS} ink={ink} />
    </div>
  );
}
