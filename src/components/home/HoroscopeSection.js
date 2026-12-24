'use client';

import { useState } from 'react';
import { horoscope } from '@/data/horoscope.mjs';
import { dateText, timeText } from '@/lib/panchang.mjs';
import { useLiveSky } from '@/components/panchang/usePanchang';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import './horoscope-section.css';

// Keep the sign order and initial selection used by the reference section.
const zodiacSigns = [
  { id: 'capricorn', en: 'Capricorn', hi: 'मकर' },
  { id: 'scorpio', en: 'Scorpio', hi: 'वृश्चिक' },
  { id: 'aquarius', en: 'Aquarius', hi: 'कुंभ' },
  { id: 'pisces', en: 'Pisces', hi: 'मीन' },
  { id: 'taurus', en: 'Taurus', hi: 'वृषभ' },
  { id: 'libra', en: 'Libra', hi: 'तुला' },
  { id: 'aries', en: 'Aries', hi: 'मेष' },
  { id: 'virgo', en: 'Virgo', hi: 'कन्या' },
  { id: 'cancer', en: 'Cancer', hi: 'कर्क' },
  { id: 'leo', en: 'Leo', hi: 'सिंह' },
  { id: 'sagittarius', en: 'Sagittarius', hi: 'धनु' },
  { id: 'gemini', en: 'Gemini', hi: 'मिथुन' },
];

export default function HoroscopeSection() {
  const { language } = useLanguage();
  const [selectedSign, setSelectedSign] = useState('libra');
  const isHindi = language === 'hi';
  const { sky, now, today } = useLiveSky();
  const result = sky && horoscope(sky, selectedSign, now, isHindi);
  const selected = zodiacSigns.find((sign) => sign.id === selectedSign);
  const signName = isHindi ? selected.hi : selected.en;

  return (
    <section id="todays-horoscope" className="section horoscope-section" aria-labelledby="horoscope-heading">
      <div className="container">
        <div className="horoscope-header">
          <h2 id="horoscope-heading" className="section-title horoscope-title">
            {isHindi ? 'आज का' : "Today's"}{' '}
            <span>{isHindi ? 'राशिफल' : 'Horoscope'}</span>
          </h2>
          <p className="horoscope-subtitle">
            {isHindi ? 'अपनी जन्म चंद्र राशि चुनें' : 'Choose your birth Moon sign'}
            {sky && <time dateTime={today}> · {dateText(now, isHindi)} · IST</time>}
          </p>
        </div>

        <div className="horoscope-signs" role="group" aria-label={isHindi ? 'अपनी राशि चुनें' : 'Choose your zodiac sign'}>
          {zodiacSigns.map((sign) => (
            <button
              key={sign.id}
              type="button"
              className="horoscope-sign"
              aria-pressed={selectedSign === sign.id}
              aria-controls="horoscope-reading"
              onClick={() => setSelectedSign(sign.id)}
            >
              <span className="horoscope-icon">
                <Image src={`/images/zodiac/${sign.id}.svg`} alt="" width={48} height={48} />
              </span>
              <span>{isHindi ? sign.hi : sign.en}</span>
            </button>
          ))}
        </div>

        <div id="horoscope-reading" className="horoscope-reading" role="status" aria-live="polite" aria-atomic="true">
          <h3 className="horoscope-reading-title">
            {signName} · {result?.focus ?? (isHindi ? 'गणना जारी है…' : 'Calculating transits…')}
          </h3>
          {result && (
            <>
              <div className="horoscope-transit">
                <span>{isHindi ? 'चंद्रमा' : 'Moon in'} {result.moon}</span>
                <span>{isHindi ? 'भाव' : 'House'} {result.house}</span>
                <span>{result.solar}</span>
              </div>
              <p>{result.reading} {result.prompt}</p>
              <p className="horoscope-change">
                {isHindi ? 'चंद्रमा की अगली राशि' : 'Moon enters'} {result.next} · {timeText(sky.moon.until, today)} IST
              </p>
            </>
          )}
        </div>
        <p className="horoscope-note">
          {isHindi
            ? 'वर्तमान सूर्य और चंद्र गोचर पर आधारित सामान्य ज्योतिषीय मार्गदर्शन। व्यक्तिगत भविष्यवाणी नहीं।'
            : 'A general astrological interpretation of current sidereal Sun and Moon transits. Individual experiences vary.'}
        </p>
      </div>
    </section>
  );
}
