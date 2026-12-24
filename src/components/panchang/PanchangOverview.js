'use client';

import { useState } from 'react';
import Link from 'next/link';
import ZodiacIcon from '@/components/ui/ZodiacIcon';
import { useLanguage } from '@/context/LanguageContext';
import { panchangElements } from '@/data/panchang';
import { panchangName } from '@/data/panchangHindi.mjs';
import { cities, currentPeriods, dateText, day, hindiSigns, midnight, timeText } from '@/lib/panchang.mjs';
import { chooseCity } from './usePanchang';

const qualities = {
  Amrit: ['अमृत', 'good'], Labh: ['लाभ', 'good'], Shubh: ['शुभ', 'good'],
  Char: ['चर', 'travel'], Kaal: ['काल', 'caution'], Rog: ['रोग', 'caution'], Udveg: ['उद्वेग', 'caution'],
};
const descriptions = {
  good: ['Auspicious', 'शुभ'], travel: ['For travel', 'यात्रा के लिए'], caution: ['Inauspicious', 'अशुभ'],
};

function Period({ slot, date, hindi, active }) {
  const [name, quality] = qualities[slot.name];
  const clock = ms => timeText(ms, date, hindi).replace(' ', '\u00a0');
  return (
    <div className={'pan-period pan-' + quality} aria-current={active ? 'time' : undefined}>
      <strong>{hindi ? name : slot.name}</strong>
      <span>{descriptions[quality][Number(hindi)]}</span>
      <small>{clock(slot.start)} – {clock(slot.end)}</small>
    </div>
  );
}

export function Choghadiya({ reading, now }) {
  const hindi = useLanguage().language === 'hi';
  const [selected, setSelected] = useState(null);
  const { rise, set, date, choghadiya } = reading;
  const tabs = [
    ['previousNight', hindi ? 'पिछली रात' : 'Previous night'],
    ['daylight', hindi ? 'दिन' : 'Day'],
    ['night', hindi ? 'रात' : 'Night'],
  ];
  const automatic = now == null ? 'daylight' : now < rise ? 'previousNight' : now < set ? 'daylight' : 'night';
  const period = selected ?? automatic;
  return (
    <section className="pan-schedule" aria-labelledby="pan-period-title">
      <div className="pan-schedule-top">
        <h2 id="pan-period-title">{hindi ? 'चौघड़िया' : 'Choghadiya'}</h2>
        <div role="group" aria-labelledby="pan-period-title">
          {tabs.map(([key, label]) => (
            <button type="button" key={key} aria-pressed={period === key}
              onClick={() => setSelected(key === automatic ? null : key)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="pan-grid">
        {choghadiya[period].map(slot => (
          <Period key={slot.start} slot={slot} date={date} hindi={hindi} active={now != null && slot.start <= now && now < slot.end} />
        ))}
      </div>
      <p className="panchang-method">{hindi
        ? 'सूर्योदय से सूर्यास्त तक और सूर्यास्त से अगले सूर्योदय तक आठ-आठ भाग होते हैं। मुहूर्त चुनते समय राहु काल भी देखें।'
        : 'Day runs from sunrise to sunset. Night runs from sunset to the following sunrise. Check Rahu Kaal separately, as the timings can overlap.'}</p>
    </section>
  );
}

function Cycle({ reading, now, hindi }) {
  const { rise, set, date, periods } = reading;
  const origin = midnight(date);
  const angle = ms => (ms - origin) / day * 360;
  const hours = Math.round((set - rise) / 60000);
  const duration = n => Math.floor(n / 60) + (hindi ? ' घं ' : 'h ') + n % 60 + (hindi ? ' मि' : 'm');
  const range = pair => pair ? pair.map(ms => timeText(ms, date, hindi)).join(' – ') : (hindi ? 'बुधवार को नहीं' : 'Omitted on Wednesday');
  // Rings share the same midnight origin. The inner tracks may overlap in time.
  const arc = (pair, radius, thickness, color) => pair && (
    <circle cx="120" cy="120" r={radius} pathLength="360" fill="none" stroke={color}
      strokeWidth={thickness} strokeDasharray={angle(pair[1]) - angle(pair[0]) + ' 360'}
      transform={'rotate(' + (angle(pair[0]) - 90) + ' 120 120)'} />
  );
  return (
    <div className="pan-cycle">
      <div className="pan-dial">
        <svg viewBox="0 0 240 240" aria-hidden="true">
          <circle cx="120" cy="120" r="96" fill="#fffcf6" stroke="var(--plum-light)" strokeWidth="20" />
          {arc([rise, set], 96, 20, 'var(--orange-surface)')}
          {arc(periods.rahu, 80, 7, 'var(--pan-rahu)')}
          {arc(periods.abhijit, 71, 7, 'var(--sage)')}
          {Array.from({ length: 24 }, (_, i) => (
            <path key={i} d="M120 18v4" stroke="white" opacity=".72" transform={'rotate(' + (i * 15) + ' 120 120)'} />
          ))}
          <g textAnchor="middle" fill="currentColor" fontSize="10">
            <text x="120" y="10">00</text><text x="233" y="124">06</text>
            <text x="120" y="238">12</text><text x="7" y="124">18</text>
          </g>
          {now != null && <circle cx="120" cy="24" r="7" stroke="white" strokeWidth="3"
            fill="var(--saffron)" transform={'rotate(' + angle(now) + ' 120 120)'} />}
        </svg>
        <div>
          <small>{now != null ? (hindi ? 'अभी' : 'Local time') : (hindi ? 'दिन की अवधि' : 'Daylight')}</small>
          <strong>{now != null ? timeText(now, date, hindi) : duration(hours)}</strong>
          <small>{hindi ? 'भारतीय समय' : 'IST'}</small>
        </div>
      </div>
      <dl className="pan-legend">
        <div><dt>{hindi ? 'दिन' : 'Day'}</dt><dd>{duration(hours)}</dd></div>
        <div><dt>{hindi ? 'रात' : 'Night'}</dt><dd>{duration(1440 - hours)}</dd></div>
        <div><dt>{hindi ? 'राहु काल' : 'Rahu Kaal'}</dt><dd>{range(periods.rahu)}</dd></div>
        <div><dt>{hindi ? 'अभिजीत' : 'Abhijit'}</dt><dd>{range(periods.abhijit)}</dd></div>
      </dl>
    </div>
  );
}

function SkySummary({ reading, sky, live, hindi, preview }) {
  const values = {
    Tithi: sky.tithi, Nakshatra: sky.nakshatra, Yoga: sky.yoga, Karana: sky.karana,
    Vaar: { name: new Date(reading.rise).toLocaleDateString(hindi ? 'hi-IN' : 'en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long' }) },
  };
  return (
    <div className="pan-sky">
      <div className="pan-moon">
        <ZodiacIcon className="pan-sign" sign={sky.moon.name.toLowerCase()} />
        <div>
          <small>{hindi ? 'चंद्र राशि' : 'Moon sign'}</small>
          <strong>{hindi ? hindiSigns[sky.moon.index] : sky.moon.name}</strong>
          <small>{hindi ? 'समाप्ति' : 'Until'} {timeText(sky.moon.until, reading.date, hindi)}</small>
        </div>
      </div>
      <div className="pan-sun">
        {[reading.rise, reading.set].map((ms, i) => (
          <div key={ms}>
            <svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="M3 22h26M7 26h18m-14 4h10M8 22a8 8 0 0 1 16 0M3 17l-2-1m30 0-2 1M6 10l2 2m16 0 2-2M16 3v7" />
              <path d={i ? 'M12 6l4 4 4-4' : 'M12 7l4-4 4 4'} />
            </svg>
            <span>{i ? (hindi ? 'सूर्यास्त' : 'Sunset') : (hindi ? 'सूर्योदय' : 'Sunrise')}</span>
            <strong>{timeText(ms, reading.date, hindi)}</strong>
          </div>
        ))}
      </div>
      <div className={'pan-elements' + (live ? ' panchang-live' : '')}>
        <h3>{live ? (hindi ? 'अभी का पंचांग' : 'Panchang now') : (hindi ? 'सूर्योदय पर' : 'At sunrise')}</h3>
        {panchangElements.map(({ name, hindi: label }) => {
          const item = values[name];
          return (
            <Link key={name} className="panchang-element-mini" href={(preview ? '/panchang' : '') + '#' + name.toLowerCase()}>
              <span>{hindi ? label : name}</span>
              <strong>{name === 'Tithi' && panchangName(sky.paksha, hindi) + ' '}{panchangName(item.name, hindi)}
                {item.until && <small>{hindi ? 'समाप्ति' : 'Until'} {timeText(item.until, reading.date, hindi)}</small>}
              </strong>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default function PanchangOverview({ calendar, preview = false }) {
  const { reading, date, today, sky, now, city } = calendar;
  const hindi = useLanguage().language === 'hi';
  const live = !!reading && today === date;
  const rahuActive = live && now >= reading.periods.rahu[0] && now < reading.periods.rahu[1];
  const [current, ...upcoming] = reading ? currentPeriods(reading, live ? now : reading.rise) : [];
  const Heading = preview ? 'h2' : 'h1';
  return (
    <div className="pan-overview">
      <div className="pan-main">
        <div className="pan-feature">
          <div className="panchang-preview-top">
            <Heading id={preview ? 'panchang-preview-heading' : 'daily-panchang-heading'}>
              {live || !date ? (hindi ? 'आज का' : 'Today’s') : (hindi ? 'दैनिक' : 'Daily')}{' '}
              <span>{hindi ? 'पंचांग' : 'Panchang'}</span>
            </Heading>
            <p role="status">{reading ? dateText(reading.rise, hindi) : (hindi ? 'गणना जारी है…' : 'Calculating…')}<br />{panchangName(city, hindi)} · {hindi ? 'भारतीय मानक समय' : 'IST'}</p>
            {preview && (
              <label className="pan-city">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.6" />
                </svg>
                <span className="sr-only">{hindi ? 'शहर चुनें' : 'Panchang city'}</span>
                <select value={city} onChange={event => chooseCity(event.target.value)}>
                  {Object.keys(cities).map(name => <option key={name} value={name}>{panchangName(name, hindi)}</option>)}
                </select>
              </label>
            )}
            {current && <div className="pan-status">
              <h3>{live ? (hindi ? 'वर्तमान चौघड़िया' : 'Current Choghadiya') : (hindi ? 'सूर्योदय का चौघड़िया' : 'Choghadiya at sunrise')}</h3>
              <Period slot={current} date={date} hindi={hindi} />
              {rahuActive && <small className="pan-warning">{hindi ? 'अभी राहु काल भी है।' : 'Rahu Kaal is also in effect.'}</small>}
            </div>}
          </div>
          {reading && <Cycle reading={reading} now={live ? now : null} hindi={hindi} />}
        </div>
        {reading && <div className="pan-upcoming">
          <h3>{hindi ? 'अगले तीन चौघड़िये' : 'Next three periods'}</h3>
          <div>{upcoming.map(slot => <Period key={slot.start} date={date} slot={slot} hindi={hindi} />)}</div>
        </div>}
      </div>
      {reading && <SkySummary reading={reading} sky={live ? sky : reading.sky} live={live} hindi={hindi} preview={preview} />}
    </div>
  );
}
