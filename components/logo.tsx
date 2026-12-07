import Image from "next/image";
import mark from "@/public/brand/varis-mark-black.svg";

// The docs' title: the brand's mark (the clasp, from public/brand, copied
// from public/brand in the varis repository), with "Docs" beside it in
// Fumadocs' phone header. The strip shows the mark small, and sets its own
// "Docs" beside it (components/docs-header.tsx). The mark is
// black, inverted to white in dark mode. Imported, so Next adds the docs'
// basePath to its URL.
export function Logo({ markOnly = false }: { markOnly?: boolean }) {
  if (markOnly) {
    return (
      <Image
        src={mark}
        alt="Varis"
        width={18}
        height={18}
        className="dark:invert"
      />
    );
  }
  return (
    <span className="inline-flex items-center gap-2">
      <Image
        src={mark}
        alt="Varis"
        width={20}
        height={20}
        className="dark:invert"
      />
      <span className="docs-header-title text-fd-foreground">
        Documentation
      </span>
    </span>
  );
}
