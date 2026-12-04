import { ArrowUpRight } from 'lucide-react';
import { dashboardUrl } from '@/lib/shared';

/**
 * Opens the Varis app: an up-right arrow and "Open app", as quiet text with
 * no border, beside GitHub and the theme switch.
 */
export function OpenAppLink({ className = '' }: { className?: string }) {
  return (
    <a href={dashboardUrl} className={`docs-open-app ${className}`}>
      <ArrowUpRight aria-hidden="true" className="size-4" />
      Open app
    </a>
  );
}
