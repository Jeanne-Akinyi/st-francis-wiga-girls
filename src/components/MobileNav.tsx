import { Menu } from 'lucide-react';
import { Sheet, SheetTrigger, SheetClose, SheetContent, SheetTitle, SheetDescription } from './ui/sheet';
import { cn } from '../lib/utils';

interface Props {
  items: { href: string; label: string }[];
  current: string;
  phone?: string;
  school: string;
}

export default function MobileNav({ items, current, phone, school }: Props) {
  const isCurrent = (href: string) => current === href || current.startsWith(`${href}/`);
  return (
    <Sheet>
      <SheetTrigger
        className="flex h-11 items-center gap-2 rounded-md border border-field px-3.5 text-sm font-medium text-ink hover:bg-tint"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
        Menu
      </SheetTrigger>
      <SheetContent aria-describedby={undefined}>
        <div className="border-b border-line px-5 pb-4 pt-5">
          <SheetTitle className="font-display text-lg font-bold text-ink">{school}</SheetTitle>
          <SheetDescription className="text-sm text-muted">Navigate the site</SheetDescription>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-3" aria-label="Mobile">
          <ul className="space-y-1">
            {items.map((n) => (
              <li key={n.href}>
                <SheetClose asChild>
                  <a
                    href={n.href}
                    aria-current={isCurrent(n.href) ? 'page' : undefined}
                    className={cn(
                      'flex min-h-12 items-center rounded-md px-3 text-base transition-colors hover:bg-tint',
                      isCurrent(n.href) ? 'bg-tint font-semibold text-primary-strong' : 'text-body',
                    )}
                  >
                    {n.label}
                  </a>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-2 border-t border-line p-4">
          <a href="/admissions" className="flex min-h-12 items-center justify-center rounded-md bg-accent px-4 font-semibold text-on-accent hover:brightness-95">
            Admissions
          </a>
          {phone ? (
            <a href={`tel:${phone.replace(/\s/g, '')}`} className="flex min-h-12 items-center justify-center rounded-md border border-field px-4 font-medium text-ink hover:bg-tint">
              Call {phone}
            </a>
          ) : (
            <a href="/contact" className="flex min-h-12 items-center justify-center rounded-md border border-field px-4 font-medium text-ink hover:bg-tint">
              Contact us
            </a>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
