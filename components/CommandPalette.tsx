'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, FileCode, Briefcase, Mail, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { projects } from '@/content/projects';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const quickLinks = [
  { href: '/work', label: 'Work', icon: Briefcase },
  { href: '/services', label: 'Services', icon: FileCode },
  { href: '/contact', label: 'Contact', icon: Mail },
];

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredProjects = useMemo(() => {
    if (!query.trim()) return projects.slice(0, 5);
    const q = query.toLowerCase();
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.categoryTags.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  const items = useMemo(() => {
    const links = quickLinks.map((l) => ({ type: 'link' as const, href: l.href, label: l.label, icon: l.icon }));
    const projs = filteredProjects.map((p) => ({
      type: 'project' as const,
      href: `/work/${p.slug}`,
      label: p.title,
      slug: p.slug,
    }));
    return [...links, ...projs];
  }, [filteredProjects]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!open) return;
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => (i + 1) % items.length);
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => (i - 1 + items.length) % items.length);
        return;
      }
      if (e.key === 'Enter' && items[selectedIndex]) {
        e.preventDefault();
        const item = items[selectedIndex];
        if (item.type === 'link' || item.type === 'project') {
          router.push(item.href);
          onClose();
        }
      }
    },
    [open, onClose, items, selectedIndex, router]
  );

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    setSelectedIndex((i) => Math.min(i, Math.max(0, items.length - 1)));
  }, [items.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onClose(); // Parent will toggle; we just need to close if open
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/50" aria-hidden onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="fixed left-1/2 top-[20%] z-50 w-full max-w-lg -translate-x-1/2 rounded-xl border border-border bg-card p-2 shadow-xl"
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-2 rounded-md border border-border bg-muted/50 px-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search pages and projects..."
            className="flex-1 bg-transparent py-2.5 text-sm outline-none placeholder:text-muted-foreground"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>
        <ul className="mt-2 max-h-[60vh] overflow-auto py-1" role="listbox">
          <li className="px-2 py-1.5 text-xs font-medium text-muted-foreground">Quick links</li>
          {quickLinks.map((link, i) => {
            const idx = i;
            const isSelected = selectedIndex === idx;
            return (
              <li key={link.href} role="option" aria-selected={isSelected}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className={cn(
                    'flex items-center gap-2 rounded-md px-2 py-2 text-sm',
                    isSelected ? 'bg-accent text-accent-foreground' : 'hover:bg-muted'
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                  <ArrowRight className="ml-auto h-3 w-3 opacity-50" />
                </Link>
              </li>
            );
          })}
          <li className="mt-2 px-2 py-1.5 text-xs font-medium text-muted-foreground">Projects</li>
          {filteredProjects.slice(0, 6).map((p, i) => {
            const idx = quickLinks.length + i;
            const isSelected = selectedIndex === idx;
            return (
              <li key={p.slug} role="option" aria-selected={isSelected}>
                <Link
                  href={`/work/${p.slug}`}
                  onClick={onClose}
                  className={cn(
                    'flex items-center gap-2 rounded-md px-2 py-2 text-sm',
                    isSelected ? 'bg-accent text-accent-foreground' : 'hover:bg-muted'
                  )}
                >
                  <FileCode className="h-4 w-4" />
                  {p.title}
                  <ArrowRight className="ml-auto h-3 w-3 opacity-50" />
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 border-t border-border px-2 pt-2 text-xs text-muted-foreground">
          <kbd className="rounded bg-muted px-1">⌘K</kbd> to toggle • ↑↓ to navigate • Enter to open
        </p>
      </div>
    </>
  );
}
