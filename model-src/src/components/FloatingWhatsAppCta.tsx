import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO, buildWhatsAppUrl } from '../data/flowData';
import { useI18n } from '../i18n/LanguageContext';

interface FloatingWhatsAppCtaProps {
  hidden?: boolean;
  siteContext?: 'gateway' | 'tech' | 'design';
}

/**
 * زر CTA عائم عبر واتساب — يعرض نص طلب الصيانة في فلو تك ونص طلب التصميم والتنفيذ في فلو ديزاين،
 * ويتموضع منطقياً عند end-3.5 / end-5 (يساراً في RTL ويميناً في LTR).
 */
export function FloatingWhatsAppCta({
  hidden = false,
  siteContext = 'tech',
}: FloatingWhatsAppCtaProps) {
  const { dict } = useI18n();
  if (hidden || !dict) return null;

  const isDesign = siteContext === 'design';
  const rawLabel = isDesign
    ? dict.contact.floatingDesignCtaLabel
    : dict.contact.floatingCtaLabel;
  const rawAria = isDesign
    ? dict.contact.floatingDesignCtaAria
    : dict.contact.floatingCtaAria;
  const whatsappMessage = isDesign
    ? dict.contact.floatingDesignCtaWhatsapp
    : dict.contact.floatingCtaWhatsapp;
  const ariaLabel = rawAria.replace('{phone}', CONTACT_INFO.phoneDisplay);

  return (
    <a
      href={buildWhatsAppUrl(whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="flow-hover-lift fixed bottom-3.5 end-3.5 z-50 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-l from-[#1B7051] to-[#14573F] px-4 py-2.5 font-display text-[11.5px] font-extrabold text-[#FFF1DC] shadow-[0_8px_20px_-6px_rgba(34,16,43,0.36)] ring-2 ring-[#FFF1DC]/85 sm:bottom-5 sm:end-5 sm:min-h-[48px] sm:px-5 sm:py-3 sm:text-xs"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">{rawLabel}</span>
    </a>
  );
}
