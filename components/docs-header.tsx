"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DocsHomeBand } from "./docs-home-band";
import { DocsTabs } from "./docs-tabs";
import { Logo } from "./logo";
import { StripActions } from "./strip-actions";
import type { Section } from "./section-switcher";

/**
 * The strip across the page near the top, from md up: the logo mark, the
 * section names, and, at the right end, Open app, search, GitHub, and the
 * theme switch. Its contents stay inside the frame's outer
 * lines, but not on its inner ones, and it hides the lines behind it.
 * global.css lays it out.
 *
 * It sits a little below the top of the window and stays there as the page
 * scrolls. Scrolling down fades its surface and the section names into the
 * background; the mark and the actions stay. Scrolling up, from
 * anywhere on the page, or reaching the footer, fades them back.
 * It never moves: only its opacity changes, so it never slides into the top
 * of the window. Below md it's hidden, and Fumadocs' own header takes its
 * place.
 */
export function DocsHeader({ sections }: { sections: Section[] }) {
  const hidden = useHiddenOnScrollDown();
  // On the docs home page the sidebar lists the sections, so the strip
  // stays as it is while scrolling down: the mark and the actions, with no
  // surface, rules, or section names. The path has no basePath.
  const home = usePathname() === "/";

  return (
    <>
      {
        /* The breathing room above the strip. It stays at the top of the
          window, so the page scrolls under it rather than up to the edge. */
      }
      <div id="docs-top" aria-hidden="true" />
      {home && <DocsHomeBand />}
      <header id="docs-header" data-hidden={home || hidden}>
        <div id="docs-header-strip">
          {
            /* The mark, with "Documentation" beside it, and the actions at
              the right end stay put when the strip fades; the section names
              fade with it. On the home page, whose title says
              "Documentation", the mark stands alone. */
          }
          <Link
            href="/"
            aria-label="Varis Docs home"
            className="docs-header-logo"
          >
            <Logo markOnly={home} />
            {/* <span className="docs-header-title">Docs</span> */}
          </Link>
          <div className="docs-header-fade">
            {!home && <DocsTabs sections={sections} />}
          </div>
          <StripActions />
        </div>
      </header>
    </>
  );
}

// How far, in pixels, the page must scroll in one direction before the
// strip fades out or back. Stops a trackpad's jitter from flickering it.
const SCROLL_STEP = 8;

/**
 * True while the reader is scrolling down, false once they scroll up, reach
 * the top, or reach the footer. At the footer the sidebars end, and their
 * last items would show through the faded strip behind the mark and the
 * actions, so the strip comes back to cover them.
 */
function useHiddenOnScrollDown() {
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  const atFooter = useRef(false);

  useEffect(() => {
    const footer = document.getElementById("docs-footer");
    const observer = new IntersectionObserver(([entry]) => {
      atFooter.current = entry.isIntersecting;
      if (entry.isIntersecting) setHidden(false);
    });
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    last.current = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      if (y <= 0 || atFooter.current) {
        setHidden(false);
      } else if (y - last.current > SCROLL_STEP) {
        setHidden(true);
      } else if (last.current - y > SCROLL_STEP) {
        setHidden(false);
      } else {
        return;
      }
      last.current = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return hidden;
}
