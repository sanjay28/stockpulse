'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, CheckCircle2 } from 'lucide-react';
import { SCAN_ITEMS } from '@/lib/data';

/**
 * Self-looping stock-intake animation for the hero section.
 * Items scan in one by one → total units reveal → button syncs → toast confirms.
 * Resets and loops every ~6.8 seconds.
 */
export default function AnimatedScan() {
  const [cycle, setCycle]         = useState(0);
  const [visible, setVisible]     = useState(0);
  const [showTotal, setShowTotal] = useState(false);
  const [showSynced, setShowSynced] = useState(false);

  useEffect(() => {
    setVisible(0);
    setShowTotal(false);
    setShowSynced(false);

    const t1 = setTimeout(() => setVisible(1), 500);
    const t2 = setTimeout(() => setVisible(2), 1100);
    const t3 = setTimeout(() => setVisible(3), 1700);
    const t4 = setTimeout(() => setShowTotal(true), 2300);
    const t5 = setTimeout(() => setShowSynced(true), 3200);
    const t6 = setTimeout(() => setCycle(c => c + 1), 6800);

    return () => [t1, t2, t3, t4, t5, t6].forEach(clearTimeout);
  }, [cycle]);

  const total = SCAN_ITEMS
    .slice(0, visible)
    .reduce((sum, item) => sum + parseInt(item.units.replace(/[+,]/g, '')), 0);

  return (
    <div className="relative">
      {/* Pink glow behind the card */}
      <div
        className="absolute -inset-4 rounded-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 50%, rgba(201,24,106,0.07) 0%, transparent 70%)' }}
      />

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 shadow-lg w-[260px]"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[var(--navy)] dark:bg-[var(--pink)] flex items-center justify-center">
              <Package className="w-3 h-3 text-white" />
            </div>
            <span className="font-black text-[var(--navy)] text-xs tracking-tight">StockPulse</span>
          </div>
          <span className="text-[10px] font-mono text-[var(--muted)]">GRN-218</span>
        </div>

        {/* Location */}
        <div className="mb-3">
          <p className="text-[9px] text-[var(--muted)] uppercase tracking-wider mb-0.5">Receiving at</p>
          <p className="font-semibold text-[var(--navy)] text-xs">Camden Warehouse</p>
          <p className="text-[9px] text-[var(--muted)]">Supplier · Vertex Apparel</p>
        </div>

        {/* Scanned items */}
        <div className="border-t border-[var(--border)] pt-3 space-y-1.5 mb-3">
          {SCAN_ITEMS.slice(0, visible).map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="flex justify-between"
            >
              <span className="text-[11px] text-[var(--muted)] truncate pr-2">{item.name}</span>
              <span className="text-[11px] font-semibold text-[var(--navy)] tabular-nums">{item.units}</span>
            </motion.div>
          ))}
          {/* Placeholder rows for items not yet scanned */}
          {Array.from({ length: SCAN_ITEMS.length - visible }).map((_, i) => (
            <div key={`ph-${i}`} className="flex justify-between items-center opacity-20">
              <div className="h-2 w-24 bg-[var(--border)] rounded-full" />
              <div className="h-2 w-8 bg-[var(--border)] rounded-full" />
            </div>
          ))}
        </div>

        {/* Total units */}
        <AnimatePresence>
          {showTotal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="border-t border-[var(--border)] pt-2.5 flex justify-between mb-3"
            >
              <span className="text-[9px] font-bold text-[var(--muted)] uppercase tracking-wider">Units added</span>
              <motion.span
                key={total}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                className="font-black text-[var(--navy)] text-sm tabular-nums"
              >
                +{total.toLocaleString()}
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sync button */}
        <motion.button
          animate={{ backgroundColor: showSynced ? '#16A34A' : undefined }}
          className={`w-full py-2 rounded-lg text-white text-[11px] font-bold transition-colors ${
            showSynced ? 'bg-green-600' : 'bg-[var(--navy)] dark:bg-[var(--pink)]'
          }`}
        >
          {showSynced ? '✓  Stock Updated' : 'Sync to Inventory →'}
        </motion.button>
      </motion.div>

      {/* Live-update toast */}
      <AnimatePresence>
        {showSynced && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4 }}
            className="absolute -bottom-14 left-0 right-0 bg-[var(--card)] border border-[var(--border)] rounded-xl px-3 py-2 shadow-md flex items-center gap-2.5"
          >
            <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#D4F5E2' }}>
              <CheckCircle2 className="w-3.5 h-3.5" style={{ color: '#0A7A3E' }} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-[var(--navy)]">Inventory synced</p>
              <p className="text-[9px] text-[var(--muted)]">3 SKUs · all locations · just now</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
