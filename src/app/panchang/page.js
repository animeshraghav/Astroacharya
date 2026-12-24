import PanchangContent from '@/components/panchang/PanchangContent';
import '@/components/panchang/panchang.css';

export const metadata = {
  title: 'Panchang | Tithi, Nakshatra & Muhurat',
  description: 'Explore the Hindu Panchang, its five elements, sunrise and moonrise, and traditional auspicious timings with Astroacharya.',
  alternates: { canonical: '/panchang' },
};

export default function PanchangPage() {
  return <PanchangContent />;
}
