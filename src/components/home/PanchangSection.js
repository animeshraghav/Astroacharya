'use client';

import Link from 'next/link';
import { useCalendar } from '@/components/panchang/usePanchang';
import { dateText, timeText } from '@/lib/panchang.mjs';
import { useLanguage } from '@/context/LanguageContext';
import { panchangElements } from '@/data/panchang';
import '@/components/panchang/panchang.css';

export default function PanchangSection() {
  const { language } = useLanguage();
  const hindi = language === 'hi';
  const { sky, reading, now, city } = useCalendar();
  const values = sky && {
    Tithi: sky.paksha + ' ' + sky.tithi.name,
    Vaar: new Date(now).toLocaleDateString(hindi ? 'hi-IN' : 'en-IN', { weekday: 'long', timeZone: 'Asia/Kolkata' }),
    Nakshatra: sky.nakshatra.name,
    Yoga: sky.yoga.name,
    Karana: sky.karana.name,
  };
  return (
    <section className="section panchang-preview" id="panchang" aria-labelledby="panchang-preview-heading">
      <div className="container">
        <div className="panchang-preview-top">
          <div>
            <span className="section-eyebrow">{hindi ? 'वैदिक पंचांग' : 'The Vedic calendar'}</span>
            <h2 className="section-title" id="panchang-preview-heading">{hindi ? 'आज का पंचांग' : 'Today’s Panchang'}</h2>
            <p>{reading && dateText(now, hindi)} · {city} {reading && ' · ' + timeText(now) + ' IST'}</p>
          </div>
          <Link href="/panchang" className="btn btn--primary">{hindi ? 'पंचांग देखें' : 'Explore Panchang'} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="panchang-elements-mini">
          {panchangElements.map((element) => (
            <Link href={`/panchang#${element.name.toLowerCase()}`} key={element.name} className="panchang-element-mini">
              <span aria-hidden="true">{element.icon}</span><strong>{hindi ? element.hindi : element.name}</strong>
              <small>{values?.[element.name] ?? '…'}</small>
            </Link>
          ))}
        </div>
        {reading && <p className="panchang-preview-note">
          {hindi ? 'सूर्योदय' : 'Sunrise'} <strong>{timeText(reading.rise)}</strong> · {hindi ? 'सूर्यास्त' : 'Sunset'} <strong>{timeText(reading.set)}</strong>
          {' · '}{hindi ? 'राहु काल' : 'Rahu Kaal'} <strong>{reading.periods.rahu.map(ms => timeText(ms)).join(' – ')}</strong>
        </p>}
      </div>
    </section>
  );
}
