'use client';

import { useEffect, useState } from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppUrl } from '@/lib/contact';

export default function WhatsAppFloat() {
  const waUrl = getWhatsAppUrl();
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!waUrl || !footer || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      setFooterVisible(entry.isIntersecting);
    }, { threshold: 0.08 });

    observer.observe(footer);
    return () => observer.disconnect();
  }, [waUrl]);

  if (!waUrl) return null;

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-float${footerVisible ? ' wa-float--hidden' : ''}`}
      aria-label="Contact Dr. Vikas Kaushik via WhatsApp"
      aria-hidden={footerVisible || undefined}
      tabIndex={footerVisible ? -1 : undefined}
    >
      <span className="wa-float__tooltip" aria-hidden="true">Chat with us</span>
      <span className="wa-float__button">
        <WhatsAppIcon size={40} />
        <span className="wa-float__notification" aria-hidden="true" />
      </span>
    </a>
  );
}
