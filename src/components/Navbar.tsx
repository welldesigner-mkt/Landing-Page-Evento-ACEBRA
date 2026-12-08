import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { NAV_LINKS } from '../data/acebraContent';
import { AcebraLogo } from './BrandLogos';

interface NavbarProps {
  activeSection: string;
  onScrollToSection: (sectionId: string) => void;
  onOpenRegistration: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onScrollToSection,
  onOpenRegistration,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onScrollToSection(target);
  };

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="relative flex items-center justify-between gap-8 rounded-full border border-white/15 bg-[#041D15]/80 px-5 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.4)] backdrop-blur-md lg:px-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FDB913]"
            aria-label="ACEBRA — Voltar ao topo"
          >
            <AcebraLogo variant="light" className="h-8 w-auto sm:h-9" />
          </a>

          {/* Zone 2: Navigation links */}
          <nav
            className="hidden items-center gap-8 md:flex lg:gap-12"
            aria-label="Navegação principal"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.target;
              return (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleLinkClick(item.target)}
                  className={`cursor-pointer whitespace-nowrap shrink-0 text-[15px] font-medium tracking-[0.01em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FDB913] ${
                    isActive
                      ? 'font-semibold text-[#FDB913]'
                      : 'text-white/85 hover:text-[#FDB913]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenRegistration}
              className="nuvem-btn hidden cursor-pointer items-center rounded-full bg-[#FDB913] px-6 py-2.5 text-[15px] font-bold text-[#032219] shadow-[0_6px_18px_rgba(253,185,19,0.28)] hover:bg-[#ffc638] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDB913] sm:inline-flex whitespace-nowrap shrink-0"
            >
              <span>Inscrever-se Agora</span>
              <span className="nuvem-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#FDB913]/60 hover:text-[#FDB913] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Accessible Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="mt-3 rounded-2xl border border-white/15 bg-[#041D15]/95 p-4 shadow-2xl backdrop-blur-xl md:hidden">
            <nav className="flex flex-col gap-1.5" aria-label="Menu móvel">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleLinkClick(item.target)}
                  className="min-h-[44px] w-full cursor-pointer rounded-xl px-4 py-2.5 text-left text-[15px] font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-[#FDB913]"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenRegistration();
                }}
                className="mt-2 min-h-[44px] w-full cursor-pointer rounded-full bg-[#FDB913] px-5 py-2.5 text-center text-[15px] font-bold text-[#032219] transition-colors hover:bg-[#ffc638]"
              >
                Inscrever-se Agora
              </button>
            </nav>
          </div>
        )}
      </div>
    </motion.header>
  );
};
