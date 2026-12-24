import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateDay, cities, day, indianDate, midnight, skyAt, timeText } from '../src/lib/panchang.mjs';

// New Delhi reference dates from Drik Panchang's daily almanac. Allow for
// differences in the ephemeris, location and minute rounding.
function near(ms, date, clock) {
  const expected = Date.parse(date + 'T' + clock + ':00+05:30');
  assert.ok(Math.abs(ms - expected) < 3 * 60000, timeText(ms, date) + ' vs ' + clock);
}

test('New Delhi, 24 December 2026: solar, lunar and sidereal events', () => {
  const d = calculateDay('2026-12-24', 'New Delhi');
  near(d.rise, d.date, '07:11');
  near(d.set, d.date, '17:30');
  near(d.moonrise, d.date, '17:52');
  near(d.moonset, d.date, '07:22');
  assert.equal(d.sky.tithi.name, 'Pratipada');
  assert.equal(d.sky.paksha, 'Krishna');
  assert.equal(d.sky.nakshatra.name, 'Ardra');
  assert.equal(d.sky.yoga.name, 'Shukla');
  near(d.sky.tithi.until, '2026-12-25', '03:07');
  near(d.sky.nakshatra.until, '2026-12-25', '01:47');
  near(d.sky.yoga.until, d.date, '12:51');
});

test('Purnima, weekday windows and a phase transition', () => {
  const d = calculateDay('2025-03-14', 'New Delhi');
  assert.equal(d.sky.tithi.name, 'Purnima');
  near(d.sky.tithi.until, d.date, '12:23');
  near(d.periods.rahu[0], d.date, '11:01');
  near(d.periods.rahu[1], d.date, '12:30');
  near(d.periods.yama[0], d.date, '15:30');
  near(d.periods.gulika[0], d.date, '08:02');
  assert.equal(skyAt(d.sky.tithi.until + 1000).paksha, 'Krishna');
  assert.equal(calculateDay('2025-03-30', 'New Delhi').calendar.vikram, 2082);
});

test('intercalary month and a civil day without moonset', () => {
  const d = calculateDay('2026-05-22', 'New Delhi');
  assert.equal(d.calendar.amanta, 'Adhika Jyeshtha');
  assert.equal(d.sky.tithi.name, 'Shashthi');
  assert.equal(d.sky.karana.name, 'Taitila');
  assert.equal(d.moonset, null);
  near(d.moonrise, d.date, '11:01');
  near(d.sky.nakshatra.until, '2026-05-23', '02:08');
  assert.ok(calculateDay('2026-11-08', 'New Delhi').observances.some(x => x.includes('Diwali')));
});

test('all cities, leap day, IST midnight and supported year boundaries', () => {
  assert.equal(indianDate(midnight('2028-03-01') - 1), '2028-02-29');
  for (const date of ['1900-01-01', '2028-02-29', '2100-12-31']) {
    const sunrises = new Set();
    for (const city of Object.keys(cities)) {
      const d = calculateDay(date, city);
      assert.ok(d.rise >= midnight(date) && d.rise < d.set && d.set < midnight(date) + day);
      for (const name of ['tithi', 'nakshatra', 'yoga', 'karana', 'moon']) {
        const item = d.sky[name];
        assert.ok(item.name && item.until > d.rise && item.until < d.rise + 3 * day);
      }
      sunrises.add(d.rise);
    }
    assert.equal(sunrises.size, 14);
  }
});
