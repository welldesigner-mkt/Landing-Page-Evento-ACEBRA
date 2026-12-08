import React, { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ACEBRA_WHATSAPP_NUMBER,
  PRICING_TIERS,
  PricingTier,
  buildWhatsappEnrollmentMessage,
  calculateRegistration,
} from '../data/acebraContent';

interface RegistrationModalProps {
  isOpen: boolean;
  initialTierId: PricingTier['id'];
  onClose: () => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  initialTierId,
  onClose,
}) => {
  const [tierId, setTierId] = useState<PricingTier['id']>(initialTierId);
  const [generalQty, setGeneralQty] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'PIX' | 'Boleto'>('PIX');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTierId(initialTierId);
      setErrorMsg('');
      setSubmittedMessage(null);
      setCopied(false);
    }
  }, [isOpen, initialTierId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const summary = calculateRegistration(tierId, generalQty);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setErrorMsg('Informe o nome completo do responsável pela inscrição.');
      return;
    }
    if (company.trim().length < 2) {
      setErrorMsg('Informe o nome da empresa ou cooperativa.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Informe um endereço de e-mail válido.');
      return;
    }

    setErrorMsg('');
    const message = buildWhatsappEnrollmentMessage({
      name,
      company,
      email,
      paymentMethod,
      summary,
    });
    setSubmittedMessage(message);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="registration-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#021610]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-[600px] overflow-y-auto rounded-[24px] border border-[#005B41]/15 bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="registration-modal-title"
                  className="font-display text-[24px] font-bold text-[#005B41] sm:text-[28px]"
                >
                  Garantir Inscrição
                </h2>
                <p className="mt-1 text-[15px] text-[#475569]">
                  15 e 16 de Junho, 2026 · Hotel Pestana, Curitiba/PR
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar janela de inscrição"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#ECFDF7] text-[#005B41] transition-colors hover:bg-[#005B41] hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {submittedMessage ? (
              <div className="mt-6 space-y-5">
                <div className="rounded-2xl border border-[#00B140]/25 bg-[#ECFDF7] p-5">
                  <p className="text-[16px] font-bold text-[#005B41]">
                    Pré-inscrição preparada com sucesso
                  </p>
                  <p className="mt-1 text-[14px] text-[#475569]">
                    Resumo pronto para envio imediato à equipe ACEBRA/ACEPAR via WhatsApp.
                  </p>
                  <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-white p-4 font-sans text-[14px] leading-[1.6] text-[#032219] border border-[#005B41]/10">
                    {submittedMessage}
                  </pre>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={`https://wa.me/${ACEBRA_WHATSAPP_NUMBER}?text=${encodeURIComponent(submittedMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#00B140] px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[#00c949]"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>Abrir no WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#005B41]/25 bg-white px-5 py-3 text-[15px] font-semibold text-[#005B41] transition-colors hover:bg-[#ECFDF7]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#00B140]" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copiar resumo</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedMessage(null)}
                  className="w-full cursor-pointer text-center text-[14px] font-semibold text-[#005B41] hover:underline"
                >
                  Editar dados da inscrição
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                {/* Tier Selection */}
                <div>
                  <span className="block text-[14px] font-bold text-[#032219]">
                    Selecione a categoria
                  </span>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {PRICING_TIERS.map((tier) => {
                      const active = tierId === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setTierId(tier.id)}
                          className={`flex cursor-pointer items-center justify-between rounded-xl border p-3.5 text-left transition-all ${
                            active
                              ? 'border-[#005B41] bg-[#ECFDF7] shadow-sm'
                              : 'border-slate-200 bg-white hover:border-[#005B41]/40'
                          }`}
                        >
                          <div>
                            <span className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#005B41]">
                              {tier.category === 'associado' ? 'Associado' : 'Público Geral'}
                            </span>
                            <span className="text-[15px] font-semibold text-[#032219]">
                              {tier.label}
                            </span>
                          </div>
                          <span className="font-display text-[17px] font-bold text-[#005B41] tabular-nums">
                            {tier.formattedPrice}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity stepper when Público Geral selected */}
                {summary.tier.category === 'geral' && (
                  <div className="flex items-center justify-between rounded-xl bg-[#ECFDF7] px-4 py-3">
                    <span className="text-[15px] font-semibold text-[#032219]">
                      Quantidade de participantes
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setGeneralQty((q) => Math.max(1, q - 1))}
                        aria-label="Diminuir participantes"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#005B41]/25 bg-white text-[#005B41] hover:bg-[#005B41] hover:text-white"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="min-w-[2ch] text-center font-display text-[18px] font-bold text-[#032219] tabular-nums">
                        {generalQty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setGeneralQty((q) => Math.min(20, q + 1))}
                        aria-label="Aumentar participantes"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#005B41]/25 bg-white text-[#005B41] hover:bg-[#005B41] hover:text-white"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Contact Fields */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="reg-name"
                      className="block text-[14px] font-semibold text-[#032219]"
                    >
                      Nome completo
                    </label>
                    <input
                      id="reg-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex.: João Silva"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-[15px] text-[#032219] focus:border-[#005B41] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="reg-company"
                      className="block text-[14px] font-semibold text-[#032219]"
                    >
                      Empresa / Cooperativa
                    </label>
                    <input
                      id="reg-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Ex.: Cerealista Paraná"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-[15px] text-[#032219] focus:border-[#005B41] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="reg-email"
                      className="block text-[14px] font-semibold text-[#032219]"
                    >
                      E-mail corporativo
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="contato@empresa.com.br"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-[15px] text-[#032219] focus:border-[#005B41] focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-[14px] font-semibold text-[#032219]">
                      Forma de pagamento
                    </span>
                    <div className="mt-1.5 grid grid-cols-2 gap-2">
                      {(['PIX', 'Boleto'] as const).map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={`min-h-[44px] cursor-pointer rounded-xl border px-3 py-2 text-[14px] font-bold transition-colors ${
                            paymentMethod === method
                              ? 'border-[#005B41] bg-[#005B41] text-white'
                              : 'border-slate-300 bg-white text-[#032219] hover:border-[#005B41]'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {errorMsg && (
                  <p role="alert" className="text-[14px] font-semibold text-red-700">
                    {errorMsg}
                  </p>
                )}

                {/* Summary Bar & Submit */}
                <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#032219] p-5 text-white sm:flex-row">
                  <div>
                    <span className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-white/65">
                      Total ({summary.participantCount}{' '}
                      {summary.participantCount === 1 ? 'vaga' : 'vagas'})
                    </span>
                    <span className="font-display text-[26px] font-bold text-[#FDB913] tabular-nums">
                      {summary.formattedTotal}
                    </span>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#00B140] px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[#00c949] sm:w-auto"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>Continuar para WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
