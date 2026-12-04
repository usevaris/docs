import Image from 'next/image';
import mark from '@/public/brand/varis-mark-black.svg';

// The docs' title: the brand's mark (the clasp, from public/brand, copied
// from public/brand in the varis repository), with "Docs" beside it in
// Fumadocs' phone header. The strip shows the mark alone, small. The mark is
// black, inverted to white in dark mode. Imported, so Next adds the docs'
// basePath to its URL.
export function Logo({ markOnly = false }: { markOnly?: boolean }) {
  if (markOnly) return <Image src={mark} alt="Varis" width={18} height={18} className="dark:invert" />;
  return (
    <span className="inline-flex items-center gap-2 my-2">
      <Image src={mark} alt="Varis" width={20} height={20} className="dark:invert" />
      <span className="text-[1.25rem] font-semibold text-fd-foreground">Docs</span>
    </span>
  );
}
