import React from 'react';
import { AlertTriangle, BadgeCheck, CheckCircle2 } from 'lucide-react';
import { CHALLENGE_HIGHLIGHTS } from '../data/acebraContent';
import { ParallaxReveal } from './ParallaxReveal';

export const ChallengeSection: React.FC = () => {
  return (
    <section id="desafio" className="scroll-mt-28 overflow-x-clip bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        {/* Centered Header & Editorial Prose */}
        <ParallaxReveal direction="up">
          <div className="mx-auto max-w-[760px] text-center">
            <h2 className="font-display text-[36px] font-bold leading-[1.1] tracking-[-0.025em] text-[#005B41] sm:text-[48px] lg:text-[54px] text-balance">
              A mudança vai além da leitura de novas leis.
            </h2>

            <p className="mt-7 text-[17px] leading-[1.7] text-[#475569] sm:text-[18px]">
              A nova sistemática tributária exige revisão de processos e adaptação das rotinas
              diárias. Ela impacta diretamente os modelos de contratação, a estrutura de
              documentos, o creditamento e a formação de preços.
            </p>

            <p className="mt-5 text-[17px] leading-[1.7] text-[#475569] sm:text-[18px]">
              Dominar o conteúdo técnico dessa reforma deixou de ser uma opção de mercado. Passou
              a ser uma necessidade estratégica para que as áreas fiscal, contábil, financeira e
              comercial consigam trabalhar com segurança e reduzir os riscos operacionais.
            </p>
          </div>
        </ParallaxReveal>

        {/* Split Comparison Grid balanced to 1440px */}
        <div className="mx-auto mt-16 grid max-w-[1220px] grid-cols-1 items-stretch gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Left: Risco Operacional */}
          <ParallaxReveal
            direction="left"
            distance={120}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="flex flex-col items-start py-4 sm:py-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECFDF7] text-[#005B41]">
                <AlertTriangle className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-display text-[26px] font-bold leading-[1.2] text-[#032219] sm:text-[30px]">
                Risco Operacional
              </h3>

              <p className="mt-4 max-w-[520px] text-[17px] leading-[1.68] text-[#475569]">
                O setor cerealista enfrenta particularidades únicas no creditamento e repasse de
                impostos. A falta de preparação técnica resultará em perdas financeiras severas e
                passivos tributários durante a fase de transição do novo regime.
              </p>
            </div>
          </ParallaxReveal>

          {/* Right: Emerald Agribusiness Card */}
          <ParallaxReveal
            direction="right"
            scaleFrom={0.94}
            distance={120}
            className="lg:col-span-6"
          >
            <article className="flex h-full flex-col justify-between rounded-[24px] bg-[#005B41] p-8 text-white shadow-[0_24px_48px_-12px_rgba(0,91,65,0.28)] sm:p-10 lg:p-12">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FDB913]/15 text-[#FDB913]">
                  <BadgeCheck className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
                </div>

                <h3 className="mt-6 font-display text-[26px] font-bold leading-[1.2] text-white sm:text-[32px] text-balance">
                  Visão aplicada à realidade do agronegócio.
                </h3>

                <p className="mt-4 text-[16px] leading-[1.65] text-white/85 sm:text-[17px]">
                  Treinamento exclusivo desenhado para as nuances do comércio de cereais, chancelado
                  pela ACEPAR/ACEBRA.
                </p>
              </div>

              <ul className="mt-8 space-y-4">
                {CHALLENGE_HIGHLIGHTS.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#00E65B]"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span className="text-[16px] font-medium leading-[1.45] text-white">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </ParallaxReveal>
        </div>
      </div>
    </section>
  );
};
