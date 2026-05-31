'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { Package, Moon, Sun } from 'lucide-react';
import GithubIcon from './GithubIcon';
import { GITHUB_URL } from '@/lib/data';

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-[#0F1117]/90 backdrop-blur-md border-b border-[var(--border)] transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 select-none group">
          <div className="w-7 h-7 rounded-lg bg-[var(--navy)] dark:bg-[var(--pink)] flex items-center justify-center shadow-sm group-hover:opacity-85 transition-opacity">
            <Package className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-black text-[var(--navy)] text-sm tracking-tight">
            Stock<span className="text-[var(--pink)]">Pulse</span>
          </span>
        </Link>

        {/* Right: theme + source + CTA */}
        <div className="flex items-center gap-3">
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--navy)] hover:border-[var(--pink)] transition-all"
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          )}

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--muted)] text-sm font-semibold hover:border-[var(--pink)] hover:text-[var(--navy)] transition-all"
          >
            <GithubIcon /> Source
          </a>

          <a
            href="#pricing"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg btn-primary text-sm font-semibold hover:opacity-85 transition-opacity"
          >
            Get started →
          </a>
        </div>

      </div>
    </nav>
  );
}
