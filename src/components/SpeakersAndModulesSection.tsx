import React from 'react';
import { Compass, FileText, GraduationCap, Settings, TrendingUp } from 'lucide-react';
import { MODULE_TOPICS, ModuleTopic } from '../data/acebraContent';
import { ParallaxReveal } from './ParallaxReveal';

function renderModuleIcon(icon: ModuleTopic['icon']) {
  const iconProps = { className: 'h-6 w-6', strokeWidth: 2, 'aria-hidden': true as const };
  switch (icon) {
    case 'compass':
      return <Compass {...iconProps} />;
    case 'cog':
      return <Settings {...iconProps} />;
    case 'file':
      return <FileText {...iconProps} />;
    case 'trending':
      return <TrendingUp {...iconProps} />;
  }
}

export const SpeakersAndModulesSection: React.FC = () => {
  return (
    <section id="programa" className="scroll-mt-28 overflow-x-clip bg-[#ECFDF7] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        {/* Quem Ministra */}
        <ParallaxReveal direction="up">
          <div className="mx-auto max-w-[820px] text-center">
            <div className="inline-flex items-center gap-2 rounded-lg bg-[#D8F5EC] px-3.5 py-1.5 text-[13px] font-bold uppercase tracking-[0.08em] text-[#005B41]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>QUEM MINISTRA</span>
            </div>

            <h2 className="mt-6 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#005B41] sm:text-[50px] lg:text-[56px] text-balance">
              Garcia &amp; Moreno
              <span className="block">Consultoria Corporativa</span>
            </h2>

            <p className="mx-auto mt-6 max-w-[680px] text-[17px] leading-[1.68] text-[#475569] sm:text-[18px]">
              Com mais de 50 anos de expertise fisco-contábil no agro brasileiro, a equipe possui
              profundo conhecimento prático no aprimoramento das rotinas internas de empresas do
              setor.
            </p>

            {/* KPI Metrics */}
            <div className="mx-auto mt-10 flex max-w-[540px] items-center justify-center gap-8 sm:gap-14">
              <div className="flex flex-col items-center">
                <span className="font-display text-[48px] font-extrabold leading-none tracking-[-0.03em] text-[#005B41] tabular-nums sm:text-[56px]">
                  50+
                </span>
                <span className="mt-2.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#475569]">
                  ANOS DE EXPERTISE
                </span>
              </div>

              <div className="h-14 w-px bg-[#005B41]/20" aria-hidden="true" />

              <div className="flex flex-col items-center">
                <span className="font-display text-[48px] font-extrabold leading-none tracking-[-0.03em] text-[#005B41] tabular-nums sm:text-[56px]">
                  100%
                </span>
                <span className="mt-2.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#475569]">
                  FOCO AGRO
                </span>
              </div>
            </div>
          </div>
        </ParallaxReveal>

        {/* O que vamos abordar */}
        <div className="mx-auto mt-20 max-w-[1220px] lg:mt-24">
          <ParallaxReveal direction="up">
            <h3 className="text-center font-display text-[30px] font-bold tracking-[-0.02em] text-[#032219] sm:text-[36px]">
              O que vamos abordar
            </h3>
          </ParallaxReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {MODULE_TOPICS.map((topic, index) => (
              <ParallaxReveal
                key={topic.id}
                direction={index % 2 === 0 ? 'left' : 'right'}
                scaleFrom={0.92}
                distance={96}
              >
                <article className="acebra-module-card flex h-full flex-col rounded-[20px] border border-[#005B41]/10 bg-white p-8 shadow-[0_10px_30px_-10px_rgba(0,91,65,0.08)] sm:p-10">
                  <div className="acebra-module-icon flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECFDF7] text-[#005B41]">
                    {renderModuleIcon(topic.icon)}
                  </div>

                  <h4 className="mt-6 font-display text-[22px] font-bold leading-[1.25] text-[#032219] sm:text-[24px]">
                    {topic.title}
                  </h4>

                  <p className="mt-3 text-[16px] leading-[1.65] text-[#475569]">
                    {topic.description}
                  </p>
                </article>
              </ParallaxReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
