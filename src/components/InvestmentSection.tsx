import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { PRICING_TIERS, PricingTier } from '../data/acebraContent';
import { ParallaxReveal } from './ParallaxReveal';

interface InvestmentSectionProps {
  onSelectTier: (tierId: PricingTier['id']) => void;
}

export const InvestmentSection: React.FC<InvestmentSectionProps> = ({ onSelectTier }) => {
  const associatedTiers = PRICING_TIERS.filter((tier) => tier.category === 'associado');
  const generalTier = PRICING_TIERS.find((tier) => tier.category === 'geral')!;

  return (
    <section id="investimento" className="scroll-mt-28 overflow-x-clip bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <ParallaxReveal direction="up">
          <div className="mx-auto max-w-[740px] text-center">
            <h2 className="font-display text-[36px] font-bold tracking-[-0.025em] text-[#005B41] sm:text-[50px]">
              Investimento
            </h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-[#475569]">
              Vagas limitadas para garantir a qualidade técnica e interação.
              <strong className="mt-1 block font-bold text-[#032219]">
                Associados ACEPAR/ACEBRA possuem condições especiais.
              </strong>
            </p>
          </div>
        </ParallaxReveal>

        {/* Dual-Column Pricing Card */}
        <ParallaxReveal direction="pricing" className="mx-auto mt-12 max-w-[1060px]">
          <div className="acebra-pricing-card overflow-hidden rounded-[24px] border border-[#005B41]/12 shadow-[0_20px_50px_-15px_rgba(0,91,65,0.16)]">
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Left Column: Empresas Associadas */}
              <div className="flex flex-col bg-[#ECFDF7] p-8 sm:p-10 lg:p-12">
                <div className="flex justify-center">
                  <span className="inline-flex rounded-lg bg-[#D3F3E7] px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.06em] text-[#005B41]">
                    EMPRESAS ASSOCIADAS
                  </span>
                </div>

                <div className="mt-8 divide-y divide-[#005B41]/25">
                  {associatedTiers.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => onSelectTier(tier.id)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4.5 text-left transition-colors hover:bg-[#005B41]/[0.04] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#005B41]"
                    >
                      <span className="text-[17px] font-medium text-[#032219] group-hover:text-[#005B41]">
                        {tier.label}
                      </span>
                      <span className="font-display text-[22px] font-bold text-[#005B41] tabular-nums sm:text-[24px]">
                        {tier.formattedPrice}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Column: Público Geral */}
              <div className="flex flex-col border-t border-[#005B41]/15 bg-[#D8F5EC] p-8 sm:p-10 md:border-t-0 md:border-l lg:p-12">
                <div className="flex justify-center">
                  <span className="inline-flex rounded-lg bg-[#C2E9DC] px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.06em] text-[#334155]">
                    PÚBLICO GERAL
                  </span>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectTier(generalTier.id)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 border-b border-[#005B41]/25 py-4.5 text-left transition-colors hover:bg-[#005B41]/[0.04] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#005B41]"
                  >
                    <span className="text-[17px] font-medium text-[#032219]">
                      {generalTier.label}
                    </span>
                    <span className="font-display text-[22px] font-bold text-[#032219] tabular-nums sm:text-[24px]">
                      {generalTier.formattedPrice}
                    </span>
                  </button>

                  <p className="mt-4 text-[15px] leading-[1.6] text-[#475569]">
                    Valores por participante. Pagamento via boleto ou PIX.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Emerald CTA Bar */}
            <div className="flex justify-center bg-[#005B41] px-6 py-7">
              <button
                type="button"
                onClick={() => onSelectTier('assoc-1')}
                className="nuvem-btn inline-flex min-h-[50px] cursor-pointer items-center justify-center rounded-xl bg-[#00B140] px-8 py-3.5 text-[16px] font-bold text-white shadow-[0_12px_28px_-6px_rgba(0,0,0,0.3)] hover:bg-[#00c949] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDB913]"
              >
                <MessageCircle className="mr-2.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Garantir Inscrição via WhatsApp</span>
                <span className="nuvem-btn-arrow" aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </ParallaxReveal>
      </div>
    </section>
  );
};
