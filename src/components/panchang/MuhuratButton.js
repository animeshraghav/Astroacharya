'use client';

import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import { useLanguage } from '@/context/LanguageContext';
import { panchangName } from '@/data/panchangHindi.mjs';
import { getWhatsAppUrl } from '@/lib/contact';
import { dateText } from '@/lib/panchang.mjs';

export default function MuhuratButton({ reading }) {
  const hindi = useLanguage().language === 'hi';
  if (!reading) return null;

  const city = panchangName(reading.city, hindi);
  const date = dateText(reading.rise, hindi);
  const message = hindi
    ? `नमस्ते आचार्य जी, मैंने ${city} के लिए ${date} का पंचांग देखा। कृपया मेरे लिए शुभ मुहूर्त चुनने में मार्गदर्शन करें। इसके लिए आपको कौन-कौन सी जानकारी चाहिए?`
    : `Namaste Acharya Ji, I was looking at the Panchang for ${city} on ${date}. Could you help me find a personalized muhurat for my occasion? What details do you need from me?`;
  const href = getWhatsAppUrl(undefined, message);
  if (!href) return null;

  return (
    <a className="btn btn--whatsapp pan-muhurat" href={href} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon size={22} />
      <span>{hindi ? 'अपना शुभ मुहूर्त जानें' : 'Explore Personalized Muhurat'}</span>
      <span className="sr-only">{hindi ? ' व्हाट्सऐप पर' : ' on WhatsApp'}</span>
    </a>
  );
}
