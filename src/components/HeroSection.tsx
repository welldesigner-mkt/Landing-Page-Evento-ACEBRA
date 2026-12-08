import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_DETAILS } from '../data/acebraContent';

interface HeroSectionProps {
  onEnrollClick: () => void;
}

const HERO_IMAGE_SRC = '/src/assets/images/hero-bg-novo.png';

export const HeroSection: React.FC<HeroSectionProps> = ({ onEnrollClick }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[760px] flex-col justify-center overflow-hidden bg-[#021912] pt-32 pb-20 lg:min-h-[840px] lg:pt-36 lg:pb-24"
    >
      {/* Background Grain Silos Image + Emerald Scrim */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {!imageError && (
          <img
            src={HERO_IMAGE_SRC}
            alt="Silos metálicos de armazenamento de grãos em cooperativa cerealista"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full select-none object-cover object-center opacity-90"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#021912]/55 via-[#03291E]/35 to-[#021610]/90"
        />
      </div>

      {/* Centered Content Container (1440px max width) */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex max-w-[920px] flex-col items-center text-center"
        >
          <h1 className="font-display text-[40px] font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[68px] text-balance">
            <span className="block text-[#FDB913]">Reforma Tributária:</span>
            <span className="mt-1 block">IBS e CBS aplicados ao setor cerealista.</span>
          </h1>

          <p className="mt-6 max-w-[660px] text-[17px] leading-[1.6] text-white/85 sm:text-[19px] text-pretty">
            Entenda os impactos concretos na sua operação e prepare sua equipe técnica para a
            transição do sistema tributário nacional.
          </p>

          <div className="mt-9">
            <button
              type="button"
              onClick={onEnrollClick}
              className="nuvem-btn inline-flex min-h-[52px] cursor-pointer items-center rounded-xl bg-[#00B140] px-8 py-3.5 text-[16px] font-bold text-white shadow-[0_14px_30px_-6px_rgba(0,177,64,0.45)] hover:bg-[#00c949] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDB913]"
            >
              <span>Inscreva-se agora!</span>
              <ArrowRight className="ml-2.5 h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Frosted Glass Event Metadata Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 w-full max-w-[740px] rounded-[20px] border border-white/15 bg-white/[0.06] px-6 py-7 shadow-[0_24px_48px_rgba(0,0,0,0.45)] backdrop-blur-md sm:px-10 sm:py-8"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-0">
              <div className="flex flex-col items-center justify-center sm:border-r sm:border-white/12 sm:pr-6">
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/60">
                  {HERO_DETAILS[0].label}
                </span>
                <p className="mt-1.5 text-[18px] font-medium text-white tabular-nums">
                  {HERO_DETAILS[0].value}
                </p>
              </div>

              <div className="flex flex-col items-center justify-center sm:pl-6">
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/60">
                  {HERO_DETAILS[1].label}
                </span>
                <p className="mt-1.5 text-[18px] font-medium text-white">
                  {HERO_DETAILS[1].value}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5 text-center">
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/60">
                {HERO_DETAILS[2].label}
              </span>
              <p className="mt-1.5 text-[18px] font-medium text-white tabular-nums">
                {HERO_DETAILS[2].value}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
