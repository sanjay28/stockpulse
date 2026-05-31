'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, Truck } from 'lucide-react';

const steps = [
  {
    n: '01',
    title: 'Scan & track stock',
    desc: 'Scan barcodes at goods-in or sale and StockPulse updates unit counts across every location in real time.',
    visual: (
      <div className="bg-[var(--bg)] border border-[var(--border)] rounded-xl p-3 mt-4 space-y-1.5">
        <div className="flex justify-between items-center">
          <span className="text-[10px] text-[var(--muted)]">Location</span>
          <span className="text-[10px] font-semibold text-[var(--navy)]">Camden Warehouse</span>
        </div>
        {[['Nimbus Running Shoe', '+48'], ['Trail Daypack 24L', '+30']].map(([d, a]) => (
          <div key={d} className="flex justify-between items-center border-t border-[var(--border)] pt-1.5">
            <span className="text-[10px] text-[var(--muted)] truncate pr-2">{d}</span>
            <span className="text-[10px] font-bold text-[var(--navy)] tabular-nums">{a}</span>
          </div>
        ))}
        <div className="border-t border-[var(--border)] pt-1.5 flex justify-between">
          <span className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider">Units added</span>
          <span className="text-[10px] font-black text-[var(--navy)]">+78</span>
        </div>
      </div>
    ),
  },
  {
    n: '02',
    title: 'Get low-stock alerts',
    desc: 'Set a reorder point per SKU. The moment stock dips below it, your team gets an instant alert — no surprises.',
    visual: (
      <div className="bg-[var(--bg)] border border-[var(--border)] rounded-xl p-3 mt-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0" style={{ background: '#FEF3C7' }}>
            <AlertTriangle className="w-2.5 h-2.5" style={{ color: '#B45309' }} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-bold text-[var(--navy)] truncate">Aero Cycling Jersey is low</p>
            <p className="text-[9px] text-[var(--muted)]">SKU-4022 · reorder point 10</p>
          </div>
        </div>
        <div className="border-t border-[var(--border)] pt-2 flex items-center justify-between">
          <span className="text-[10px] text-[var(--muted)]">8 units left</span>
          <span className="text-[9px] px-2 py-0.5 rounded-md bg-[var(--navy)] dark:bg-[var(--pink)] text-white font-semibold">
            Reorder →
          </span>
        </div>
      </div>
    ),
  },
  {
    n: '03',
    title: 'Auto-reorder suppliers',
    desc: 'StockPulse drafts a purchase order to the right supplier and tracks it through to delivery — automatically.',
    visual: (
      <div className="bg-[var(--bg)] border border-[var(--border)] rounded-xl p-3 mt-4 text-center">
        <div
          className="w-8 h-8 rounded-full mx-auto mb-1.5 flex items-center justify-center"
          style={{ background: '#D4F5E2' }}
        >
          <Truck className="w-4 h-4" style={{ color: '#0A7A3E' }} />
        </div>
        <p className="font-black text-[var(--navy)] text-sm tabular-nums">PO-1184 sent</p>
        <p className="text-[10px] text-[var(--muted)]">Vertex Apparel · 120 units</p>
        <p className="text-[9px] mt-1 font-semibold" style={{ color: '#0A7A3E' }}>Confirmed · ETA Dec 12 ✓</p>
      </div>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[var(--bg)] border-t border-[var(--border)] transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12 pb-12 sm:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0, margin: '120px' }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <p className="label mb-1.5">How it works</p>
          <h2 className="text-2xl sm:text-3xl font-black text-[var(--navy)] tracking-tight">
            Three steps. Zero stockouts.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0, margin: '100px' }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 h-full hover:border-[var(--pink)] hover:shadow-sm transition-all">
                <div className="w-8 h-8 rounded-full border-2 border-[var(--pink)] text-[var(--pink)] flex items-center justify-center text-xs font-black mb-3">
                  {step.n}
                </div>
                <h3 className="font-black text-[var(--navy)] text-[14px] mb-1.5">{step.title}</h3>
                <p className="text-[var(--muted)] text-[12.5px] leading-relaxed">{step.desc}</p>
                {step.visual}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
