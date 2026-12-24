'use client';

import { useState } from 'react';
import { horoscope } from '@/data/horoscope.mjs';
import { dateText, timeText, signs, hindiSigns } from '@/lib/panchang.mjs';
import { useLiveSky } from '@/components/panchang/usePanchang';
import { getWhatsAppUrl } from '@/lib/contact';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import { useLanguage } from '@/context/LanguageContext';
import './horoscope-section.css';

// Each SVG viewport displays one sign from the original 688 × 280 sheet.
const viewBoxes = {
  aries: '32 36 91 90', taurus: '128 14 105 112', gemini: '243 34 87 92',
  cancer: '351 19 95 107', leo: '459 29 98 97', virgo: '572 34 87 92',
  libra: '21 142 106 86', scorpio: '129 129 107 104', sagittarius: '243 133 96 96',
  capricorn: '337 105 123 123', aquarius: '462 131 99 96', pisces: '563 126 105 116',
};

// The horns reach around the crab, and the water jug sits beside the fish.
const signClips = {
  cancer: 'polygon(351px 19px, 446px 19px, 446px 104px, 438px 124px, 438px 126px, 360px 126px, 360px 124px, 351px 104px)',
  capricorn: 'polygon(337px 105px, 354px 105px, 360px 127px, 438px 127px, 443px 105px, 460px 105px, 460px 228px, 341px 228px, 341px 143px, 337px 141px)',
  pisces: 'inset(126px 20px 38px 563px)',
};

function ZodiacIcon({ sign }) {
  return (
    <svg className="horoscope-icon" viewBox={viewBoxes[sign]} aria-hidden="true" focusable="false">
      <image href="/images/zodiac/illustrations.png" width="688" height="280" style={{ clipPath: signClips[sign] }} />
    </svg>
  );
}

const paths = {
  overview: 'M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z M19 2v5m-2.5-2.5h5',
  career: 'M3 7h18v13H3z M8 7V4h8v3 M3 11q9 5 18 0 M12 12v3',
  wellbeing: 'M2 12h5l3-8 4 16 3-8h5',
  love: 'M12 21 4 13C-2 7 6 0 12 7C18 0 26 7 20 13Z',
};

function Topic({ icon, title, text, children }) {
  return (
    <div className="horoscope-topic">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <path d={paths[icon]} />
      </svg>
      <h4>{title}</h4>
      <p>{text}</p>
      {children}
    </div>
  );
}

export default function HoroscopeSection() {
  const { language } = useLanguage();
  const [selected, setSelected] = useState(signs.indexOf('Libra'));
  const isHindi = language === 'hi';
  const labels = isHindi ? hindiSigns : signs;
  const selectedSign = signs[selected].toLowerCase();
  const signName = labels[selected];
  const { sky, now, today } = useLiveSky();
  const result = sky && horoscope(sky, selectedSign, now, isHindi);
  const whatsapp = getWhatsAppUrl(undefined, isHindi
    ? `नमस्ते आचार्य जी, मेरी चंद्र राशि ${signName} है। मुझे अपना व्यक्तिगत राशिफल जानना है। कृपया बताएं कि इसके लिए आपको कौन सी जन्म जानकारी चाहिए?`
    : `Namaste Acharya Ji, my Moon sign is ${signName}. Could you please help me with a personalized horoscope? What birth details do you need from me?`);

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
            {sky && <time dateTime={today}>{dateText(now, isHindi)} · IST</time>}
          </p>
        </div>

        <div className="horoscope-signs" role="group" aria-label={isHindi ? 'अपनी राशि चुनें' : 'Choose your zodiac sign'}>
          {signs.map((sign, index) => (
            <button
              key={sign}
              type="button"
              className="horoscope-sign"
              aria-pressed={selected === index}
              aria-controls="horoscope-reading"
              onClick={() => setSelected(index)}
            >
              <ZodiacIcon sign={sign.toLowerCase()} />
              <span>{labels[index]}</span>
            </button>
          ))}
        </div>

        <div id="horoscope-reading" className="horoscope-reading">
          <div className="horoscope-summary">
            <div className="horoscope-identity">
              <ZodiacIcon sign={selectedSign} />
              <div aria-live="polite" aria-atomic="true">
                <h3>{signName}</h3>
                <span>{result?.focus ?? (isHindi ? 'गणना जारी है…' : 'Calculating transits…')}</span>
              </div>
            </div>
            {result && (
              <>
                <dl>
                  <div><dt>{isHindi ? 'मनोभाव' : 'Mood'}</dt><dd>{result.mood}</dd></div>
                  <div><dt>{isHindi ? 'शुभ अंक' : 'Lucky number'}</dt><dd>{result.number}</dd></div>
                  <div><dt>{isHindi ? 'शुभ रंग' : 'Lucky colour'}</dt><dd><i style={{ background: result.swatch }} />{result.color}</dd></div>
                  <div><dt>{isHindi ? 'मंत्र' : 'Mantra'}</dt><dd>{result.mantra}</dd></div>
                </dl>
                <div className="horoscope-tip">
                  <strong>{isHindi ? 'आज की सलाह' : 'Tip of the day'}</strong>
                  <span>{result.prompt}</span>
                </div>
              </>
            )}
          </div>
          {result && (
            <div className="horoscope-topics">
              <Topic icon="overview" title={isHindi ? 'आज का सार' : 'Overview'} text={result.reading}>
                <div className="horoscope-transit">
                  <span>{isHindi ? 'चंद्रमा' : 'Moon in'} {result.moon}</span>
                  <span>{isHindi ? 'भाव' : 'House'} {result.house}</span>
                  <span>{result.solar}</span>
                </div>
                <p className="horoscope-change">
                  {isHindi ? 'चंद्रमा की अगली राशि' : 'Moon enters'} {result.next} · {timeText(sky.moon.until, today)} IST
                </p>
              </Topic>
              <Topic icon="career" title={isHindi ? 'करियर और धन' : 'Career & Finance'} text={result.career} />
              <Topic icon="wellbeing" title={isHindi ? 'स्वास्थ्य और दिनचर्या' : 'Health & Wellbeing'} text={result.wellbeing} />
              <Topic icon="love" title={isHindi ? 'प्रेम और रिश्ते' : 'Love & Relationships'} text={result.love} />
            </div>
          )}
        </div>
        <p className="horoscope-note">
          {isHindi
            ? 'यह सामान्य राशिफल सूर्य और चंद्रमा के गोचर पर आधारित है। शुभ अंक, रंग और मंत्र आपकी राशि की पारंपरिक मान्यताओं पर आधारित हैं।'
            : 'General guidance based on current Sun and Moon transits. Lucky numbers, colours and mantras are traditional sign associations.'}
        </p>
        {whatsapp && (
          <a className="btn btn--whatsapp horoscope-cta" href={whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={22} />
            <span>{isHindi ? 'अपना व्यक्तिगत राशिफल जानें' : 'Explore Personalized Horoscope'}</span>
            <span className="sr-only">{isHindi ? ' WhatsApp पर' : ' on WhatsApp'}</span>
          </a>
        )}
      </div>
    </section>
  );
}
