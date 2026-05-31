'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Package, LayoutGrid, Boxes, Truck, BarChart2, Settings,
  Bell, Search, CheckCircle2, AlertCircle, AlertTriangle, ScanLine,
} from 'lucide-react';
import Sparkline from './Sparkline';
import {
  PRODUCTS, STAT_CARDS, MONTH_LABELS, MONTH_VALUE,
  CHART_PATH, CHART_DOT_Y, SIDEBAR_NAV,
} from '@/lib/data';
import type { StockStatus } from '@/lib/types';

const STATUS_BADGE: Record<StockStatus, string> = {
  'in-stock': 'badge-live',
  'low':      'text-amber-700 bg-amber-50 dark:text-amber-400 dark:bg-amber-900/20',
  'out':      'text-rose-700 bg-rose-50 dark:text-rose-400 dark:bg-rose-900/20',
};

const STATUS_ICON: Record<StockStatus, React.ReactNode> = {
  'in-stock': <CheckCircle2 className="w-2.5 h-2.5" />,
  'low':      <AlertTriangle className="w-2.5 h-2.5" />,
  'out':      <AlertCircle className="w-2.5 h-2.5" />,
};

const STATUS_LABEL: Record<StockStatus, string> = {
  'in-stock': 'In stock', 'low': 'Low', 'out': 'Out',
};

const SIDEBAR_ICONS = [LayoutGrid, Boxes, Truck, BarChart2, Settings];

const COL_WIDTH = 395 / 12;

export default function Dashboard() {
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);

  const areaPath = `${CHART_PATH} L395,100 L0,100 Z`;
  const dotX = (i: number) => i * COL_WIDTH + COL_WIDTH / 2;

  return (
    <section
      id="dashboard"
      className="bg-[var(--bg)] border-t border-[var(--border)] transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-12 sm:pb-16">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0, margin: '100px' }}
          transition={{ duration: 0.5 }}
          className="mb-7"
        >
          <p className="label mb-1.5">Dashboard preview</p>
          <h2 className="text-2xl sm:text-3xl font-black text-[var(--navy)] tracking-tight">
            Your whole inventory, live.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0, margin: '80px' }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          <div className="bg-[var(--card)] rounded-2xl border border-[var(--border)] overflow-hidden shadow-sm">

            {/* Browser chrome */}
            <div className="bg-[var(--cream)] dark:bg-[#161D27] border-b border-[var(--border)] px-4 py-2.5 flex items-center gap-3">
              <div className="flex gap-1.5">
                {['#FF5F57', '#FEBC2E', '#28C840'].map(c => (
                  <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                ))}
              </div>
              <div className="flex-1 max-w-[260px] mx-auto bg-[var(--border)] dark:bg-[#2D3748] rounded-md px-3 py-1 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
                <span className="text-[10px] text-[var(--muted)] font-mono truncate">
                  app.stockpulse.io/dashboard
                </span>
              </div>
              <div className="flex-shrink-0 w-16" />
            </div>

            {/* App shell */}
            <div className="flex" style={{ minHeight: 500 }}>

              {/* Sidebar */}
              <div className="w-48 bg-[var(--cream)] dark:bg-[#12151C] border-r border-[var(--border)] p-4 flex flex-col gap-1 flex-shrink-0 hidden sm:flex">
                <div className="flex items-center gap-2 px-2 py-2.5 mb-2">
                  <div className="w-6 h-6 rounded-lg bg-[var(--navy)] dark:bg-[var(--pink)] flex items-center justify-center">
                    <Package className="w-3 h-3 text-white" />
                  </div>
                  <span className="font-black text-[var(--navy)] text-xs tracking-tight">
                    Stock<span className="text-[var(--pink)]">Pulse</span>
                  </span>
                </div>

                {SIDEBAR_NAV.map(({ label, active }, i) => {
                  const Icon = SIDEBAR_ICONS[i];
                  return (
                    <div
                      key={label}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12px] font-semibold cursor-pointer transition-colors ${
                        active
                          ? 'bg-[var(--pink-light)] text-[var(--pink)]'
                          : 'text-[var(--muted)] hover:text-[var(--navy)] hover:bg-[var(--card)]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />{label}
                    </div>
                  );
                })}

                <div className="mt-auto pt-3 border-t border-[var(--border)]">
                  <div className="flex items-center gap-2 px-2 py-1">
                    <div className="w-6 h-6 rounded-full bg-[var(--blue-pill)] flex items-center justify-center text-[9px] font-bold text-[var(--blue-pill-text)]">
                      RP
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold text-[var(--navy)] leading-none">Riya P.</p>
                      <p className="text-[9px] text-[var(--muted)]">Business plan</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main content */}
              <div className="flex-1 p-4 sm:p-5 flex flex-col gap-4 overflow-hidden bg-[var(--bg)]">

                {/* Top bar */}
                <div className="flex items-center justify-between flex-shrink-0">
                  <div>
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <CheckCircle2 className="w-3 h-3" style={{ color: '#0A7A3E' }} />
                      <p className="text-[10px] font-medium" style={{ color: '#0A7A3E' }}>
                        GRN-218 received · 2 min ago
                      </p>
                    </div>
                    <p className="font-black text-[var(--navy)] text-sm">Good morning, Riya 👋</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="hidden sm:flex items-center gap-1.5 border border-[var(--border)] rounded-xl px-2.5 py-1.5 bg-[var(--card)]">
                      <Search className="w-3 h-3 text-[var(--muted)]" />
                      <span className="text-[11px] text-[var(--muted)]">Search SKUs...</span>
                    </div>
                    <div className="w-8 h-8 rounded-xl border border-[var(--border)] bg-[var(--card)] flex items-center justify-center relative">
                      <Bell className="w-3.5 h-3.5 text-[var(--muted)]" />
                      <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[var(--pink)]" />
                    </div>
                  </div>
                </div>

                {/* Stat cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 flex-shrink-0">
                  {STAT_CARDS.map(s => (
                    <div key={s.label} className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-3">
                      <p className="text-[var(--muted)] text-[10px] font-semibold uppercase tracking-wider mb-1.5">
                        {s.label}
                      </p>
                      <p className="font-black text-[var(--navy)] text-base leading-none mb-1.5 tabular-nums">
                        {s.value}
                      </p>
                      <div className="flex items-end justify-between">
                        <p className={`text-[10px] font-semibold ${
                          s.up === true  ? 'text-green-600 dark:text-green-400'
                          : s.up === false ? 'text-rose-600 dark:text-rose-400'
                          : 'text-[var(--muted)]'
                        }`}>
                          {s.note}
                        </p>
                        <span className="text-[var(--pink)]">
                          <Sparkline data={s.spark} />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chart + product table */}
                <div className="grid lg:grid-cols-[1fr_auto] gap-4 flex-1 min-h-0">

                  {/* Inventory value area chart with hover tooltip */}
                  <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 flex flex-col min-h-[200px]">
                    <div className="flex items-center justify-between mb-3 flex-shrink-0">
                      <div>
                        <p className="text-[var(--muted)] text-[10px] font-semibold uppercase tracking-wider mb-0.5">
                          Inventory value
                        </p>
                        <p className="font-black text-[var(--navy)] text-base tabular-nums">
                          {hoveredMonth !== null
                            ? `£${MONTH_VALUE[hoveredMonth]}k`
                            : '£86k'}
                        </p>
                        {hoveredMonth !== null && (
                          <p className="text-[10px] text-[var(--muted)]">{MONTH_LABELS[hoveredMonth]} 2024</p>
                        )}
                      </div>
                      {hoveredMonth === null && (
                        <span
                          className="text-[10px] font-semibold px-2.5 py-1 rounded-lg"
                          style={{ color: '#0A7A3E', background: '#D4F5E2' }}
                        >
                          ↑ 10% vs last month
                        </span>
                      )}
                    </div>

                    <div className="flex-1 relative" style={{ minHeight: 100 }}>
                      <svg
                        className="w-full h-full"
                        viewBox="0 0 395 100"
                        preserveAspectRatio="none"
                        style={{ overflow: 'visible' }}
                      >
                        <defs>
                          <linearGradient id="spAreaGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%"   stopColor="var(--pink)" stopOpacity="0.18" />
                            <stop offset="100%" stopColor="var(--pink)" stopOpacity="0"    />
                          </linearGradient>
                        </defs>

                        <path d={areaPath}   fill="url(#spAreaGrad)" />
                        <path d={CHART_PATH} fill="none" stroke="var(--pink)" strokeWidth="1.5" strokeLinecap="round" />

                        {/* Hover elements */}
                        {hoveredMonth !== null && (
                          <>
                            <line
                              x1={dotX(hoveredMonth)} y1={0}
                              x2={dotX(hoveredMonth)} y2={100}
                              stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3"
                            />
                            <circle
                              cx={dotX(hoveredMonth)}
                              cy={CHART_DOT_Y[hoveredMonth]}
                              r="3.5"
                              fill="var(--pink)"
                            />
                          </>
                        )}

                        {/* Invisible hit zones — one per month */}
                        {MONTH_LABELS.map((_, i) => (
                          <rect
                            key={i}
                            x={i * COL_WIDTH} y={0}
                            width={COL_WIDTH}  height={100}
                            fill="transparent"
                            style={{ cursor: 'crosshair' }}
                            onMouseEnter={() => setHoveredMonth(i)}
                            onMouseLeave={() => setHoveredMonth(null)}
                          />
                        ))}
                      </svg>

                      <div className="absolute bottom-0 left-0 right-0 flex justify-between pointer-events-none">
                        {['Jan','Mar','May','Jul','Sep','Nov'].map(m => (
                          <span key={m} className="text-[8px] text-[var(--muted)]">{m}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Product table — visible at all screen sizes */}
                  <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden flex flex-col lg:w-[300px]">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
                      <p className="font-black text-[var(--navy)] text-[13px]">Stock levels</p>
                      <button className="flex items-center gap-1 text-[11px] text-[var(--pink)] font-semibold hover:opacity-75 transition-opacity">
                        <ScanLine className="w-3 h-3" /> Scan
                      </button>
                    </div>
                    <div>
                      {PRODUCTS.map((p, i) => (
                        <div
                          key={p.sku}
                          className={`flex items-center gap-2.5 px-4 py-2.5 hover:bg-[var(--cream)] transition-colors ${
                            i < PRODUCTS.length - 1 ? 'border-b border-[var(--border)]' : ''
                          }`}
                        >
                          <div
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-[9px] font-bold flex-shrink-0"
                            style={{ background: 'var(--blue-pill)', color: 'var(--blue-pill-text)' }}
                          >
                            {p.initials}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] font-semibold text-[var(--navy)] truncate">{p.name}</p>
                            <p className="text-[9px] text-[var(--muted)] font-mono">{p.sku}</p>
                          </div>
                          <p className="text-[12px] font-black text-[var(--navy)] tabular-nums flex-shrink-0">
                            {p.units}
                          </p>
                          <span className={`flex items-center gap-1 text-[9px] font-semibold px-1.5 py-0.5 rounded-md flex-shrink-0 ${STATUS_BADGE[p.status]}`}>
                            {STATUS_ICON[p.status]}
                            <span className="hidden sm:inline">{STATUS_LABEL[p.status]}</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
