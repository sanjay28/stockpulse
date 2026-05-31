# Changelog

All notable changes follow [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [0.1.0] — 2026-05-31

### Added
- Initial release — StockPulse landing page and dashboard preview
- Hero with self-looping stock-intake animation (items scan in, units tally, sync state, toast)
- Dashboard mockup: sidebar, stat cards, inventory-value chart, stock-levels table
- Interactive SVG chart: hover shows live month + inventory value
- "How it works" 3-step section (scan & track → low-stock alerts → supplier auto-reorder)
- 2-tier pricing (Starter + Business) with monthly/annual toggle
- Sparkline SVG charts using `currentColor`
- Dark / light mode via CSS custom properties
- Framer Motion scroll animations
- Standalone public repo: clean `@/lib/` + `@/components/` imports, `providers/ThemeProvider.tsx`
- MIT `LICENSE`, `.env.example`, GitHub issue & PR templates
