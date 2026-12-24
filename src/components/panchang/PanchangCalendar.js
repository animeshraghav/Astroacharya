'use client';

import { useState } from 'react';
import { cities, day, indianDate, midnight, timeText } from '@/lib/panchang.mjs';
import { chooseCity, useCalendar } from './usePanchang';
import PanchangOverview, { Choghadiya } from './PanchangOverview';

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

function Reading({ reading }) {
  const { sky, calendar, rise, moonrise, moonset, periods, date, observances } = reading;
  const clock = ms => timeText(ms, date);
  const interval = pair => pair ? pair.map(clock).join(' – ') : 'Omitted on Wednesday';
  const ending = item => <>{item.name}<small>until {clock(item.until)}</small></>;

  return (
    <>
      <div className="panchang-details-grid">
        <Details heading="Panchang at sunrise" note="Ending times in IST" rows={[
          ['Tithi', ending(sky.tithi)], ['Nakshatra', ending(sky.nakshatra)],
          ['Yoga', ending(sky.yoga)], ['Karana', ending(sky.karana)],
          ['Paksha', sky.paksha], ['Vaar / Weekday', new Date(rise).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long' })],
        ]} />
        <Details heading="Hindu calendar" note="Lahiri sidereal signs at sunrise" rows={[
          ['Month (Amanta)', calendar.amanta], ['Month (Purnimanta)', calendar.purnimanta],
          ['Vikram Samvat', calendar.vikram], ['Shaka Samvat', calendar.shaka],
          ['Sun sign', sky.sun], ['Moon sign', ending(sky.moon)],
          ['Moonrise', clock(moonrise)], ['Moonset', clock(moonset)],
        ]} />
        <Details heading="Auspicious timings" note="Shubh Muhurat" green rows={[
          ['Brahma Muhurat', interval(periods.brahma)], ['Abhijit Muhurat', interval(periods.abhijit)],
          ['Godhuli Muhurat', interval(periods.godhuli)], ['Vijaya Muhurat', interval(periods.vijaya)],
        ]} />
        <Details heading="Inauspicious timings" note="Ashubh Muhurat" rows={[
          ['Rahu Kaal', interval(periods.rahu)], ['Yamaganda', interval(periods.yama)],
          ['Gulika Kaal', interval(periods.gulika)],
          ['Dur Muhurat', periods.dur.map(pair => <div key={pair[0]}>{interval(pair)}</div>)],
        ]} />
      </div>
      <section className="panchang-card panchang-observances">
        <span aria-hidden="true">✧</span>
        <div>
          <h3>Selected festivals &amp; vrats</h3>
          {observances.length ? observances.map(name => <p key={name}><strong>{name}</strong></p>) : <p>No matching observance in this selection.</p>}
          <p>These are lunar calendar markers. Regional festival and fasting dates can differ.</p>
        </div>
      </section>
      <p className="panchang-method">
        Calculated for the city centre using Astronomy Engine and an approximate Lahiri ayanamsa.
        Rise and set times use the civil date. Godhuli spans 12 minutes either side of sunset.
        Times are rounded and can vary by a few minutes.
      </p>
    </>
  );
}

export default function PanchangCalendar() {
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
          <label htmlFor="panchang-city">Your city</label>
          <select name="city" id="panchang-city" defaultValue={city}>
            {Object.keys(cities).map(name => <option key={name}>{name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="panchang-date">Choose a date</label>
          <input type="date" id="panchang-date" name="date" defaultValue={date} min="1900-01-01" max="2100-12-31" required />
        </div>
        <button className="btn btn--primary" type="submit" disabled={!date}>View Panchang <span aria-hidden="true">→</span></button>
      </form>
      <div className="panchang-day-nav">
        <button type="button" disabled={!date || date <= '1900-01-01'} onClick={() => shiftDay(-1)}>← Previous day</button>
        <button type="button" disabled={!today} onClick={() => choose(today, city)}>Today</button>
        <button type="button" disabled={!date || date >= '2100-12-31'} onClick={() => shiftDay(1)}>Next day →</button>
      </div>
      <PanchangOverview calendar={calendar} />
      {reading && <Choghadiya key={date + city} reading={reading} now={date === today ? now : null} />}
      {reading && <Reading reading={reading} />}
      <div className="panchang-cities">
        <h3>Explore Panchang by city</h3>
        <div>{Object.keys(cities).map(name => (
          <button key={name} type="button" disabled={!date} aria-pressed={city === name} onClick={() => choose(date, name)}>{name}</button>
        ))}</div>
      </div>
    </section>
  );
}
