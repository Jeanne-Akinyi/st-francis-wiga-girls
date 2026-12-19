import { Menu, House, Building2, GraduationCap, BookOpen, Users, Camera, FileText, MapPin, ChevronRight, type LucideIcon } from 'lucide-react';
import { Sheet, SheetTrigger, SheetClose, SheetContent, SheetTitle, SheetDescription } from './ui/sheet';
import { cn } from '../lib/utils';

// Icon names come from the nav data in src/data/site.ts
const icons: Record<string, LucideIcon> = {
  home: House, building: Building2, cap: GraduationCap, book: BookOpen, users: Users, camera: Camera, doc: FileText, pin: MapPin,
};

interface Props {
  items: { href: string; label: string; icon?: string }[];
  current: string;
  phone?: string;
  school: string;
}

export default function MobileNav({ items, current, phone, school }: Props) {
  const isCurrent = (href: string) => current === href || href !== '/' && current.startsWith(`${href}/`);
  return (
    <Sheet>
      <SheetTrigger
        className="flex h-10 min-w-10 items-center justify-center gap-2 rounded-md border border-field px-2.5 text-sm font-medium text-ink transition-colors hover:border-primary hover:bg-tint hover:text-primary active:bg-tint-strong"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
        <span className="hidden min-[430px]:inline">Menu</span>
      </SheetTrigger>
      <SheetContent aria-describedby={undefined}>
        <div className="border-b border-line py-4 pl-5 pr-16">
          <SheetTitle className="font-display text-lg font-bold text-ink">{school}</SheetTitle>
          <SheetDescription className="text-sm text-muted">Navigate the site</SheetDescription>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-3" aria-label="Mobile">
          <ul className="space-y-1">
            {items.map((n) => {
              const Icon = n.icon ? icons[n.icon] : undefined;
              const active = isCurrent(n.href);
              return (
                <li key={n.href}>
                  <SheetClose asChild>
                    <a
                      href={n.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'group flex min-h-12 items-center gap-3 rounded-lg px-2 text-base transition-all duration-150 hover:translate-x-0.5 hover:bg-tint active:bg-tint-strong',
                        active ? 'bg-tint font-semibold text-primary-strong' : 'text-body hover:text-ink',
                      )}
                    >
                      {Icon && (
                        <span
                          className={cn(
                            'grid h-9 w-9 shrink-0 place-items-center rounded-md transition-colors duration-150',
                            active ? 'bg-primary text-on-primary' : 'bg-tint-strong text-primary group-hover:bg-primary group-hover:text-on-primary',
                          )}
                          aria-hidden="true"
                        >
                          <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                        </span>
                      )}
                      <span className="flex-1">{n.label}</span>
                      <ChevronRight className="h-4 w-4 text-muted opacity-0 transition-opacity duration-150 group-hover:opacity-100" aria-hidden="true" />
                    </a>
                  </SheetClose>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="space-y-2 border-t border-line p-4">
          <a href="/admissions" className="flex min-h-12 items-center justify-center rounded-md bg-accent px-4 font-semibold text-on-accent shadow-sm transition hover:-translate-y-px hover:shadow-md hover:brightness-95">
            Admissions
          </a>
          {phone ? (
            <a href={`tel:${phone.replace(/\s/g, '')}`} className="flex min-h-12 items-center justify-center rounded-md border border-field px-4 font-medium text-ink transition-colors hover:border-primary hover:bg-tint">
              Call {phone}
            </a>
          ) : (
            <a href="/contact" className="flex min-h-12 items-center justify-center rounded-md border border-field px-4 font-medium text-ink transition-colors hover:border-primary hover:bg-tint">
              Contact us
            </a>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
