'use client';

import Link from 'next/link';
import { useCalendar } from '@/components/panchang/usePanchang';
import PanchangOverview from '@/components/panchang/PanchangOverview';
import MuhuratButton from '@/components/panchang/MuhuratButton';
import { useLanguage } from '@/context/LanguageContext';
import '@/components/panchang/panchang.css';

export default function PanchangSection() {
  const hindi = useLanguage().language === 'hi';
  const calendar = useCalendar();
  return (
    <section className="section panchang-preview" id="panchang" aria-labelledby="panchang-preview-heading">
      <div className="container">
        <PanchangOverview calendar={calendar} preview />
        <div className="pan-actions">
          <Link href="/panchang" className="btn btn--primary pan-explore">
            {hindi ? 'पूरा पंचांग देखें' : 'Explore Panchang'} <span aria-hidden="true">→</span>
          </Link>
          <MuhuratButton reading={calendar.reading} />
        </div>
      </div>
    </section>
  );
}
