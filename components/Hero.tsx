'use client';

import { motion } from 'framer-motion';
import AnimatedScan from './AnimatedScan';
import GithubIcon from './GithubIcon';
import { TECH_STACK, GITHUB_URL } from '@/lib/data';

export default function Hero() {
  return (
    <div
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, var(--sky) 0%, #D8EEF8 40%, var(--bg) 100%)',
        minHeight: '420px',
      }}
    >
      {/* Decorative gradient blobs — mirrors the portfolio homepage hero */}
      <div
        className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 120% 100% at 15% 110%, var(--sky) 0%, transparent 60%), radial-gradient(ellipse 80% 80% at 80% 120%, #D8EEF8 0%, transparent 55%)',
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-16 sm:pb-20">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-center">

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-xl"
          >
            <p className="label mb-2">📦 Featured project</p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--navy)] leading-[1.08] tracking-tight mb-4">
              Never run out of<br />
              <span className="text-[var(--pink)]">stock again.</span>
            </h1>

            <p className="text-[var(--muted)] leading-relaxed mb-6 max-w-md text-[15px] sm:text-base">
              StockPulse tracks every unit in real time across all your locations — with
              low-stock alerts and supplier auto-reorder, so the shelves are never empty.
            </p>

            <div className="flex flex-wrap gap-3 mb-7">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg btn-primary text-sm font-semibold hover:opacity-85 transition-opacity"
              >
                Try for free →
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border-2 border-[var(--dashed)] bg-white dark:bg-[var(--card)] text-[var(--navy)] text-sm font-semibold hover:border-[var(--pink)] transition-colors"
              >
                <GithubIcon /> View source
              </a>
            </div>

            {/* Tech stack pills */}
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.map(t => (
                <span key={t} className="pill" style={{ fontSize: '11px', padding: '3px 11px' }}>
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Animated stock-intake card — desktop only */}
          <div className="hidden lg:block pb-16">
            <AnimatedScan />
          </div>

        </div>
      </div>
    </div>
  );
}
