'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { calculateDay, cities, indianDate, skyAt } from '@/lib/panchang.mjs';

const cityKey = 'astroacharya_city';
let sessionCity;

function citySnapshot() {
  try {
    const city = sessionCity ?? localStorage.getItem(cityKey);
    if (Object.hasOwn(cities, city)) return city;
  } catch {
    // Private browsing can disable storage.
  }
  return 'New Delhi';
}

function subscribeCity(notify) {
  window.addEventListener('storage', notify);
  window.addEventListener('astroacharya-city', notify);
  return () => {
    window.removeEventListener('storage', notify);
    window.removeEventListener('astroacharya-city', notify);
  };
}

export function chooseCity(city) {
  if (!Object.hasOwn(cities, city)) return;
  try {
    localStorage.setItem(cityKey, city);
    sessionCity = undefined;
  } catch {
    sessionCity = city;
  }
  window.dispatchEvent(new Event('astroacharya-city'));
}

function subscribeClock(notify) {
  let timer;
  function schedule() {
    clearTimeout(timer);
    notify();
    timer = setTimeout(schedule, 60000 - Date.now() % 60000);
  }
  schedule();
  document.addEventListener('visibilitychange', schedule);
  window.addEventListener('pageshow', schedule);
  return () => {
    clearTimeout(timer);
    document.removeEventListener('visibilitychange', schedule);
    window.removeEventListener('pageshow', schedule);
  };
}

const minuteSnapshot = () => Math.floor(Date.now() / 60000) * 60000;
const serverSnapshot = () => null;

export function useLiveSky() {
  const now = useSyncExternalStore(subscribeClock, minuteSnapshot, serverSnapshot);
  const sky = useMemo(() => now === null ? null : skyAt(now), [now]);
  return { now, sky, today: now === null ? '' : indianDate(now) };
}

export function useCalendar(selectedDate) {
  const clock = useLiveSky();
  const city = useSyncExternalStore(subscribeCity, citySnapshot, () => 'New Delhi');
  const date = selectedDate || clock.today;
  const reading = useMemo(() => date ? calculateDay(date, city) : null, [city, date]);
  return { ...clock, city, date, reading };
}
