import React from 'react';
import { FOOTER_SOCIALS } from '../data/acebraContent';
import { AcebraLogo, AceparLogo, AndavLogo } from './BrandLogos';
import { ParallaxReveal } from './ParallaxReveal';

export const PartnersSection: React.FC = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <ParallaxReveal direction="up">
          <div className="flex flex-col items-center text-center">
            <p className="text-[15px] font-medium text-[#005B41]">Realização</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-10 sm:gap-14">
              <AcebraLogo variant="dark" className="h-10 w-auto sm:h-11" />
              <AceparLogo className="h-10 w-auto sm:h-11" />
            </div>

            <p className="mt-14 text-[15px] font-medium text-[#005B41]">Apoio</p>
            <div className="mt-5 flex justify-center">
              <AndavLogo className="h-14 w-auto sm:h-16" />
            </div>
          </div>
        </ParallaxReveal>
      </div>
    </section>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#032219] py-14 text-white lg:py-16">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          {/* Left Column: ACEBRA Logo & Address */}
          <div>
            <AcebraLogo variant="light" className="h-9 w-auto" />
            <address className="mt-5 not-italic text-[15px] leading-[1.65] text-white/80">
              <p>Associação das Empresas Cerealistas do Brasil.</p>
              <p>SRTVN Quadra 701 Conjunto C, Bloco B, Sala 601</p>
              <p>Ed. Centro Empresarial Brasília - Brasília, DF</p>
              <p>CEP: 70719-903</p>
            </address>
          </div>

          {/* Right Column: Social Links & Copyright */}
          <div className="flex flex-col md:items-end md:text-right">
            <nav aria-label="Redes sociais" className="flex flex-wrap items-center gap-6">
              {FOOTER_SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] font-medium text-white/90 transition-colors duration-150 hover:text-[#FDB913] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FDB913]"
                >
                  {social.label}
                </a>
              ))}
            </nav>

            <p className="mt-10 text-[14px] text-white/65">
              © 2026 ACEBRA - Associação das Empresas Cerealistas do Brasil. Brasília, DF.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
