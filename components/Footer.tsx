import { Package } from 'lucide-react';
import GithubIcon from './GithubIcon';
import { GITHUB_URL, PORTFOLIO_URL, TECH_STACK } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-[#1A1A2E] dark:bg-[#0D111C] text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6">

          {/* Branding */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center">
                <Package className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-black text-white text-sm tracking-tight">StockPulse</span>
            </div>
            <p className="text-sm text-[#8888AA]">
              A product concept by{' '}
              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors underline underline-offset-2"
              >
                Sujeeth M
              </a>
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col items-start md:items-end gap-2.5">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[12px] font-medium text-[#8888AA] hover:text-white transition-colors"
            >
              <GithubIcon /> View source on GitHub
            </a>
            <p className="text-[11px] text-[#555570]">{TECH_STACK.join(' · ')}</p>
          </div>

        </div>
      </div>
    </footer>
  );
}
