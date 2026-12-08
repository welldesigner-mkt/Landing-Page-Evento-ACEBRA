import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS } from '../data/acebraContent';
import { ParallaxReveal } from './ParallaxReveal';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="scroll-mt-28 overflow-x-clip bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <ParallaxReveal direction="up">
          <h2 className="text-center font-display text-[34px] font-bold tracking-[-0.025em] text-[#005B41] sm:text-[44px]">
            Dúvidas frequentes
          </h2>
        </ParallaxReveal>

        <div className="mx-auto mt-10 max-w-[920px] space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="acebra-faq-item overflow-hidden rounded-[14px] bg-[#032219] shadow-[0_10px_24px_-8px_rgba(3,34,25,0.35)]"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 px-7 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FDB913]"
                >
                  <span className="text-[17px] font-bold text-white sm:text-[18px]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#00E65B]' : 'text-white/70'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-7 pb-6 pt-0.5 text-[15px] leading-[1.68] text-white/80 sm:text-[16px]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
