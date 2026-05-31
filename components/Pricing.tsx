'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { PRICING_PLANS } from '@/lib/data';

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="bg-[var(--bg)] border-t border-[var(--border)] transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12 pb-12 sm:pb-16">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0, margin: '120px' }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <p className="label mb-1.5">Pricing</p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl font-black text-[var(--navy)] tracking-tight">
              Simple, honest pricing.
            </h2>

            {/* Monthly / Annual toggle */}
            <div className="inline-flex items-center gap-0.5 p-1 rounded-xl border border-[var(--border)] bg-[var(--card)] self-start sm:self-auto">
              {(['Monthly', 'Annual'] as const).map(label => {
                const isAnnual = label === 'Annual';
                const active   = annual === isAnnual;
                return (
                  <button
                    key={label}
                    onClick={() => setAnnual(isAnnual)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                      active
                        ? 'bg-[var(--navy)] dark:bg-[var(--pink)] text-white shadow-sm'
                        : 'text-[var(--muted)] hover:text-[var(--navy)]'
                    }`}
                  >
                    {label}
                    {isAnnual && (
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md ${active ? 'bg-white/20 text-white' : 'badge-live'}`}>
                        −20%
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="text-[var(--muted)] mt-1.5 text-sm">No hidden fees. Cancel anytime.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0, margin: '100px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div className={`h-full rounded-2xl p-6 flex flex-col transition-all dashed-card ${
                plan.highlighted ? 'border-[var(--pink)] border-2' : ''
              }`}>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-black text-xl text-[var(--navy)]">{plan.name}</h3>
                  {plan.highlighted && (
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[var(--pink-light)] text-[var(--pink)]">
                      Most popular
                    </span>
                  )}
                </div>

                <p className="text-[12px] text-[var(--muted)] mb-5">{plan.description}</p>

                <div className="flex items-baseline gap-1.5 mb-6">
                  <span className="text-4xl font-black text-[var(--navy)] tabular-nums">
                    {annual ? plan.price.annual : plan.price.monthly}
                  </span>
                  <span className="text-sm text-[var(--muted)]">{plan.period}</span>
                  {annual && plan.highlighted && (
                    <span className="text-[10px] font-bold text-green-600 ml-1">billed annually</span>
                  )}
                </div>

                <a
                  href="#"
                  className="inline-flex items-center justify-center w-full px-5 py-2.5 rounded-lg btn-primary text-sm font-semibold mb-6 hover:opacity-85 transition-opacity"
                >
                  {plan.cta}
                </a>

                <ul className="space-y-2.5 flex-1">
                  {plan.features.map(feat => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5 text-[var(--pink)]" />
                      <span className="text-[12.5px] text-[var(--muted)]">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
