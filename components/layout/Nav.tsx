'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Sheet, SheetContent, SheetTrigger, SheetHeader } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const BOOK_CALL_URL = process.env.NEXT_PUBLIC_BOOK_CALL_URL || '/contact';
const isExternalBookCall = BOOK_CALL_URL.startsWith('http');

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <Link href="/" className="font-semibold text-foreground hover:text-accent transition-colors">
            Tahbas
          </Link>

          <div className="hidden md:flex md:items-center md:gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  pathname === link.href
                    ? 'text-accent bg-muted/50'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle className="hidden sm:inline-flex" />
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <a
                href={BOOK_CALL_URL}
                {...(isExternalBookCall && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                Book a Call
              </a>
            </Button>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <div className="flex flex-col gap-2 pt-4">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          'rounded-md px-3 py-2 text-sm font-medium',
                          pathname === link.href ? 'text-accent bg-muted' : 'text-foreground'
                        )}
                      >
                        {link.label}
                      </Link>
                    ))}
                    <Button asChild className="mt-4">
                      <a
                        href={BOOK_CALL_URL}
                        {...(isExternalBookCall && { target: '_blank', rel: 'noopener noreferrer' })}
                        onClick={() => setOpen(false)}
                      >
                        Book a Call
                      </a>
                    </Button>
                  </div>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>
    </>
  );
}
