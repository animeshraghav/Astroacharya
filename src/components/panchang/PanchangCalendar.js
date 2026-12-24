'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { monthName, panchangName } from '@/data/panchangHindi.mjs';
import { cities, day, indianDate, midnight, timeText } from '@/lib/panchang.mjs';
import { chooseCity, useCalendar } from './usePanchang';
import PanchangOverview, { Choghadiya } from './PanchangOverview';
import MuhuratButton from './MuhuratButton';

function Details({ heading, rows, note, green }) {
  return (
    <section className="panchang-card">
      <h3 className={'panchang-card-heading' + (green ? ' panchang-heading-auspicious' : '')}>
        {heading}<small>{note}</small>
      </h3>
      <dl className="panchang-detail-list">
        {rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
    </section>
  );
}

function Reading({ reading, hindi }) {
  const { sky, calendar, rise, moonrise, moonset, periods, date, observances } = reading;
  const clock = ms => timeText(ms, date, hindi);
  const interval = pair => pair ? pair.map(clock).join(' – ') : (hindi ? 'बुधवार को नहीं' : 'Omitted on Wednesday');
  const ending = item => <>{panchangName(item.name, hindi)}<small>{hindi ? 'समाप्ति' : 'until'} {clock(item.until)}</small></>;
  const weekday = new Date(rise).toLocaleDateString(hindi ? 'hi-IN' : 'en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long' });

  return (
    <>
      <div className="panchang-details-grid">
        <Details heading={hindi ? 'सूर्योदय का पंचांग' : 'Panchang at sunrise'} note={hindi ? 'समाप्ति का समय भारतीय मानक समय में' : 'Ending times in IST'} rows={[
          [hindi ? 'तिथि' : 'Tithi', ending(sky.tithi)], [hindi ? 'नक्षत्र' : 'Nakshatra', ending(sky.nakshatra)],
          [hindi ? 'योग' : 'Yoga', ending(sky.yoga)], [hindi ? 'करण' : 'Karana', ending(sky.karana)],
          [hindi ? 'पक्ष' : 'Paksha', panchangName(sky.paksha, hindi)], [hindi ? 'वार' : 'Vaar / Weekday', weekday],
        ]} />
        <Details heading={hindi ? 'हिन्दू पंचांग' : 'Hindu calendar'} note={hindi ? 'सूर्योदय की राशियाँ लाहिड़ी अयनांश के अनुसार' : 'Lahiri sidereal signs at sunrise'} rows={[
          [hindi ? 'अमान्त मास' : 'Month (Amanta)', monthName(calendar.amanta, hindi)],
          [hindi ? 'पूर्णिमान्त मास' : 'Month (Purnimanta)', monthName(calendar.purnimanta, hindi)],
          [hindi ? 'विक्रम संवत्' : 'Vikram Samvat', calendar.vikram], [hindi ? 'शक संवत्' : 'Shaka Samvat', calendar.shaka],
          [hindi ? 'सूर्य राशि' : 'Sun sign', panchangName(sky.sun, hindi)], [hindi ? 'चंद्र राशि' : 'Moon sign', ending(sky.moon)],
          [hindi ? 'चंद्रोदय' : 'Moonrise', clock(moonrise)], [hindi ? 'चंद्रास्त' : 'Moonset', clock(moonset)],
        ]} />
        <Details heading={hindi ? 'शुभ मुहूर्त' : 'Auspicious timings'} note={hindi ? 'भारतीय मानक समय' : 'Shubh Muhurat'} green rows={[
          [hindi ? 'ब्रह्म मुहूर्त' : 'Brahma Muhurat', interval(periods.brahma)], [hindi ? 'अभिजीत मुहूर्त' : 'Abhijit Muhurat', interval(periods.abhijit)],
          [hindi ? 'गोधूलि मुहूर्त' : 'Godhuli Muhurat', interval(periods.godhuli)], [hindi ? 'विजय मुहूर्त' : 'Vijaya Muhurat', interval(periods.vijaya)],
        ]} />
        <Details heading={hindi ? 'अशुभ समय' : 'Inauspicious timings'} note={hindi ? 'भारतीय मानक समय' : 'Ashubh Muhurat'} rows={[
          [hindi ? 'राहु काल' : 'Rahu Kaal', interval(periods.rahu)], [hindi ? 'यमगण्ड' : 'Yamaganda', interval(periods.yama)],
          [hindi ? 'गुलिक काल' : 'Gulika Kaal', interval(periods.gulika)],
          [hindi ? 'दुर्मुहूर्त' : 'Dur Muhurat', periods.dur.map(pair => <div key={pair[0]}>{interval(pair)}</div>)],
        ]} />
      </div>
      <section className="panchang-card panchang-observances">
        <span aria-hidden="true">✧</span>
        <div>
          <h3>{hindi ? 'प्रमुख पर्व और व्रत' : 'Selected festivals & vrats'}</h3>
          {observances.length ? observances.map(name => <p key={name}><strong>{panchangName(name, hindi)}</strong></p>) :
            <p>{hindi ? 'इस दिन के लिए सूची में कोई पर्व या व्रत नहीं है।' : 'No matching observance in this selection.'}</p>}
          <p>{hindi ? 'ये तिथियाँ चंद्र पंचांग पर आधारित हैं। स्थानीय परंपरा के अनुसार पर्व और व्रत की तारीखें अलग हो सकती हैं।' : 'These are lunar calendar markers. Regional festival and fasting dates can differ.'}</p>
        </div>
      </section>
      <p className="panchang-method">
        {hindi
          ? 'गणना शहर के केंद्र के लिए एस्ट्रोनॉमी इंजन और लाहिड़ी अयनांश के अनुमानित मान से की गई है। उदय और अस्त का समय चुनी हुई तारीख का है। गोधूलि मुहूर्त सूर्यास्त से 12 मिनट पहले शुरू होता है और 12 मिनट बाद समाप्त होता है। समय निकटतम मिनट में दिया गया है और कुछ मिनट का अंतर संभव है।'
          : 'Calculated for the city centre using Astronomy Engine and an approximate Lahiri ayanamsa. Rise and set times use the civil date. Godhuli spans 12 minutes either side of sunset. Times are rounded and can vary by a few minutes.'}
      </p>
    </>
  );
}

export default function PanchangCalendar() {
  const hindi = useLanguage().language === 'hi';
  const [selectedDate, setSelectedDate] = useState('');
  const calendar = useCalendar(selectedDate);
  const { today, now, city, date, reading } = calendar;
  const [reset, setReset] = useState(0);

  function choose(nextDate, nextCity) {
    chooseCity(nextCity);
    setSelectedDate(nextDate === today ? '' : nextDate);
    // Also discard an unsaved form edit when Today is pressed on today's page.
    setReset(value => value + 1);
  }

  function shiftDay(amount) {
    choose(indianDate(midnight(date) + amount * day), city);
  }

  return (
    <section aria-labelledby="daily-panchang-heading" className="panchang-calendar">
      <form className="panchang-search panchang-card" key={date + city + reset} onSubmit={event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        choose(form.get('date'), form.get('city'));
      }}>
        <div>
          <label htmlFor="panchang-city">{hindi ? 'आपका शहर' : 'Your city'}</label>
          <select name="city" id="panchang-city" defaultValue={city}>
            {Object.keys(cities).map(name => <option key={name} value={name}>{panchangName(name, hindi)}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="panchang-date">{hindi ? 'तारीख चुनें' : 'Choose a date'}</label>
          <input type="date" lang={hindi ? 'hi-IN' : 'en-IN'} id="panchang-date" name="date" defaultValue={date} min="1900-01-01" max="2100-12-31" required />
        </div>
        <button className="btn btn--primary" type="submit" disabled={!date}>{hindi ? 'पंचांग देखें' : 'View Panchang'} <span aria-hidden="true">→</span></button>
      </form>
      <div className="panchang-day-nav">
        <button type="button" disabled={!date || date <= '1900-01-01'} onClick={() => shiftDay(-1)}>← {hindi ? 'पिछला दिन' : 'Previous day'}</button>
        <button type="button" disabled={!today} onClick={() => choose(today, city)}>{hindi ? 'आज' : 'Today'}</button>
        <button type="button" disabled={!date || date >= '2100-12-31'} onClick={() => shiftDay(1)}>{hindi ? 'अगला दिन' : 'Next day'} →</button>
      </div>
      <PanchangOverview calendar={calendar} />
      {reading && <Choghadiya key={date + city} reading={reading} now={date === today ? now : null} />}
      {reading && <Reading reading={reading} hindi={hindi} />}
      <div className="panchang-cities">
        <h3>{hindi ? 'शहर के अनुसार पंचांग देखें' : 'Explore Panchang by city'}</h3>
        <div>{Object.keys(cities).map(name => (
          <button key={name} type="button" disabled={!date} aria-pressed={city === name} onClick={() => choose(date, name)}>{panchangName(name, hindi)}</button>
        ))}</div>
      </div>
      <div className="pan-actions"><MuhuratButton reading={reading} /></div>
    </section>
  );
}
