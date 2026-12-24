import {
  EclipticGeoMoon, MakeTime, Observer, SearchAltitude, SearchMoonPhase, SearchRiseSet, SunPosition, e_tilt,
} from 'astronomy-engine';

// City centres, latitude north and longitude east. Use a flat, unobstructed horizon.
export const cities = {
  'New Delhi': [28.6139, 77.2090], Gaya: [24.7914, 85.0002],
  Mumbai: [19.0760, 72.8777], Kolkata: [22.5726, 88.3639],
  Chennai: [13.0827, 80.2707], Bengaluru: [12.9716, 77.5946],
  Hyderabad: [17.3850, 78.4867], Pune: [18.5204, 73.8567],
  Jaipur: [26.9124, 75.7873], Ahmedabad: [23.0225, 72.5714],
  Varanasi: [25.3176, 82.9739], Lucknow: [26.8467, 80.9462],
  Patna: [25.5941, 85.1376], Ujjain: [23.1765, 75.7885],
};

export const signs = 'Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces'.split(' ');
export const hindiSigns = 'मेष वृषभ मिथुन कर्क सिंह कन्या तुला वृश्चिक धनु मकर कुंभ मीन'.split(' ');
const months = 'Chaitra Vaishakha Jyeshtha Ashadha Shravana Bhadrapada Ashwin Kartika Margashirsha Pausha Magha Phalguna'.split(' ');
const tithis = 'Pratipada Dwitiya Tritiya Chaturthi Panchami Shashthi Saptami Ashtami Navami Dashami Ekadashi Dwadashi Trayodashi Chaturdashi'.split(' ');
const stars = 'Ashwini|Bharani|Krittika|Rohini|Mrigashira|Ardra|Punarvasu|Pushya|Ashlesha|Magha|Purva Phalguni|Uttara Phalguni|Hasta|Chitra|Swati|Vishakha|Anuradha|Jyeshtha|Mula|Purva Ashadha|Uttara Ashadha|Shravana|Dhanishtha|Shatabhisha|Purva Bhadrapada|Uttara Bhadrapada|Revati'.split('|');
const yogas = 'Vishkambha Priti Ayushman Saubhagya Shobhana Atiganda Sukarma Dhriti Shula Ganda Vriddhi Dhruva Vyaghata Harshana Vajra Siddhi Vyatipata Variyana Parigha Shiva Siddha Sadhya Shubha Shukla Brahma Indra Vaidhriti'.split(' ');
const movable = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Garaja', 'Vanija', 'Vishti'];
const karanas = ['Kimstughna', ...Array(8).fill(movable).flat(), 'Shakuni', 'Chatushpada', 'Naga'];

const minute = 60000;
export const day = 1440 * minute;
const degrees = x => ((x % 360) + 360) % 360;
export const indianDate = ms => new Date(ms + 330 * minute).toISOString().slice(0, 10);
export const midnight = date => Date.parse(date + 'T00:00:00+05:30');
export const dateText = (ms, hindi = false) => new Date(ms).toLocaleDateString(hindi ? 'hi-IN' : 'en-IN', {
  timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
});

export function timeText(ms, date, hindi = false) {
  if (ms == null) return hindi ? 'इस दिन नहीं' : 'None this date';
  const local = new Date(Math.round(ms / minute) * minute + 330 * minute);
  const hour = local.getUTCHours();
  const minutes = String(local.getUTCMinutes()).padStart(2, '0');
  const clock = hindi
    ? String(hour).padStart(2, '0') + ':' + minutes
    : (hour % 12 || 12) + ':' + minutes + (hour < 12 ? ' am' : ' pm');
  if (!date || indianDate(ms + 30000) === date) return clock;
  return clock + ' · ' + local.toLocaleDateString(hindi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' });
}

function positions(ms) {
  const time = MakeTime(new Date(ms));
  const t = time.tt / 36525;
  // Approximate Lahiri at J2000 + general precession. Both ecliptic longitudes
  // are true of date, so include nutation in longitude in the offset.
  const offset = 23.85709 + (5028.796195 * t + 1.1054348 * t * t + e_tilt(time).dpsi) / 3600;
  const sun = degrees(SunPosition(time).elon - offset);
  const moon = degrees(EclipticGeoMoon(time).lon - offset);
  return { sun, moon, phase: degrees(moon - sun), sum: degrees(sun + moon) };
}

// Each of these angles increases by less than 60 degrees in three days.
// Bisect the unwrapped distance so the final sector also works through 360°.
function sector(ms, sky, key, divisions, labels) {
  const width = 360 / divisions;
  const index = Math.floor(sky[key] / width);
  const distance = (index + 1) * width - sky[key];
  let lo = ms;
  let hi = ms + 3 * day;
  while (hi - lo > 1000) {
    const mid = Math.floor((lo + hi) / 2);
    if (degrees(positions(mid)[key] - sky[key]) < distance) lo = mid;
    else hi = mid;
  }
  return { index, name: labels[index], until: hi };
}

export function skyAt(ms) {
  const sky = positions(ms);
  const tithi = sector(ms, sky, 'phase', 30, [...tithis, 'Purnima', ...tithis, 'Amavasya']);
  return {
    tithi,
    nakshatra: sector(ms, sky, 'moon', 27, stars),
    yoga: sector(ms, sky, 'sum', 27, yogas),
    karana: sector(ms, sky, 'phase', 60, karanas),
    moon: sector(ms, sky, 'moon', 12, signs),
    sun: signs[Math.floor(sky.sun / 30)],
    paksha: tithi.index < 15 ? 'Shukla' : 'Krishna',
  };
}

function lunarCalendar(rise, sky) {
  const previous = SearchMoonPhase(0, new Date(rise), -32);
  const next = SearchMoonPhase(0, new Date(rise), 32);
  const startSign = Math.floor(positions(previous.date.getTime()).sun / 30);
  const endSign = Math.floor(positions(next.date.getTime()).sun / 30);
  const extra = startSign === endSign;
  const month = (startSign + 1) % 12;
  const amanta = (extra ? 'Adhika ' : '') + months[month];
  const purnimanta = sky.paksha === 'Shukla' || extra ? amanta : months[(endSign + 1) % 12];
  // Chaitra Shukla Pratipada starts the year in this lunisolar convention.
  const date = new Date(rise + 330 * minute);
  const beforeNewYear = date.getUTCMonth() < 4 && month >= 8;
  const year = date.getUTCFullYear() - Number(beforeNewYear);
  return { amanta, purnimanta, vikram: year + 57, shaka: year - 78 };
}

function periods(weekday, rise, set, previousSet, nextRise) {
  const daylight = set - rise;
  const eighth = daylight / 8;
  const muhurta = daylight / 15;
  const night = (nextRise - set) / 15;
  const beforeDawn = (rise - previousSet) / 15;
  const span = (start, duration) => [start, start + duration];
  const kala = slots => span(rise + slots[weekday] * eighth, eighth);
  const slot = n => span(rise + n * muhurta, muhurta);
  // Zero-based, Sunday first. Tuesday's second interval falls after sunset.
  const dur = [[13], [8, 11], [3], [7], [5, 11], [3, 8], [0]][weekday].map(slot);
  if (weekday === 2) dur.push(span(set + 6 * night, night));
  if (weekday === 6) dur[0][1] += muhurta;
  return {
    brahma: span(rise - 2 * beforeDawn, beforeDawn),
    abhijit: weekday === 3 ? null : slot(7),
    godhuli: span(set - 12 * minute, 24 * minute),
    vijaya: slot(10),
    rahu: kala([7, 1, 6, 4, 5, 3, 2]),
    yama: kala([4, 3, 2, 1, 0, 6, 5]),
    gulika: kala([6, 5, 4, 3, 2, 1, 0]),
    dur,
  };
}

// These are calendar markers. Regional fasting rules can assign a different civil date.
function observances(sky, calendar, evening, noon, moonrise) {
  const names = [];
  const index = sky.tithi.index;
  const month = calendar.amanta;
  if (index % 15 === 10) names.push('Ekadashi at sunrise');
  if (index === 14) names.push('Purnima at sunrise');
  if (index === 29) names.push('Amavasya at sunrise');
  if (evening % 15 === 12) names.push('Pradosh · Trayodashi at sunset');
  if (moonrise === 18) names.push('Sankashti Chaturthi · Chaturthi at moonrise');
  if (month === 'Chaitra' && index === 0) names.push('Chaitra Navratri begins');
  if (month === 'Ashwin' && index === 0) names.push('Sharad Navratri begins');
  if (month === 'Chaitra' && noon === 8) names.push('Rama Navami · Navami at midday');
  if (month === 'Vaishakha' && index === 2) names.push('Akshaya Tritiya');
  if (month === 'Bhadrapada' && noon === 3) names.push('Ganesh Chaturthi · Chaturthi at midday');
  if (month === 'Ashwin' && noon === 9) names.push('Vijayadashami');
  if (month === 'Ashwin' && evening === 29) names.push('Diwali · Amavasya at sunset');
  if (month === 'Kartika' && index === 14) names.push('Kartika Purnima');
  if (month === 'Phalguna' && evening === 14) names.push('Holika Dahan · Purnima at sunset');
  return names;
}

// Each day and night has eight equal parts. The weekday changes at sunrise.
// The first period at night belongs to the fifth weekday counting from today.
const firstPeriod = ['Udveg', 'Amrit', 'Rog', 'Labh', 'Shubh', 'Char', 'Kaal'];
const dayOrder = ['Udveg', 'Char', 'Labh', 'Amrit', 'Kaal', 'Shubh', 'Rog'];
const nightOrder = ['Shubh', 'Amrit', 'Char', 'Rog', 'Kaal', 'Labh', 'Udveg'];

function choghadiya(start, end, weekday, night = false) {
  const order = night ? nightOrder : dayOrder;
  const first = order.indexOf(firstPeriod[(weekday + (night ? 4 : 0)) % 7]);
  const edge = i => Math.round(start + (end - start) * i / 8);
  return Array.from({ length: 8 }, (_, i) => ({
    name: order[(first + i) % 7], start: edge(i), end: edge(i + 1),
  }));
}

export function currentPeriods(reading, ms) {
  const { previousNight, daylight, night, tomorrow } = reading.choghadiya;
  const all = [...previousNight, ...daylight, ...night, ...tomorrow];
  const index = all.findIndex(slot => ms >= slot.start && ms < slot.end);
  if (index < 0) return [];
  return all.slice(index, index + 4);
}

export function calculateDay(date, city) {
  const start = midnight(date);
  const observer = new Observer(...cities[city], 0);
  const event = (body, direction, from = start) => {
    // Panchang convention: geometric lunar centre, apparent solar upper limb.
    const crossing = body === 'Moon'
      ? SearchAltitude(body, observer, direction, new Date(from), 1, 0)
      : SearchRiseSet(body, observer, direction, new Date(from), 1);
    const ms = crossing?.date.getTime();
    return ms < from + day ? ms : null;
  };
  const rise = event('Sun', 1);
  const set = event('Sun', -1);
  const nextRise = event('Sun', 1, start + day);
  const nextSet = event('Sun', -1, start + day);
  const previousSet = event('Sun', -1, start - day);
  const weekday = new Date(start + day / 2).getUTCDay();
  const sky = skyAt(rise);
  const calendar = lunarCalendar(rise, sky);
  const moonrise = event('Moon', 1);
  const tithiAt = ms => Math.floor(positions(ms).phase / 12);
  return {
    date, city, rise, set, nextRise, sky,
    moonrise, moonset: event('Moon', -1),
    calendar,
    periods: periods(weekday, rise, set, previousSet, nextRise),
    choghadiya: {
      previousNight: choghadiya(previousSet, rise, weekday - 1, true),
      daylight: choghadiya(rise, set, weekday),
      night: choghadiya(set, nextRise, weekday, true),
      tomorrow: choghadiya(nextRise, nextSet, weekday + 1),
    },
    observances: observances(sky, calendar, tithiAt(set), tithiAt((rise + set) / 2), moonrise && tithiAt(moonrise)),
  };
}
