'use client';

import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/config/site';
import { useLanguage } from '@/context/LanguageContext';

export default function AboutIntroSection() {
  const { language, t } = useLanguage();

  return (
    <section
      className="section"
      aria-labelledby="about-intro-heading"
      style={{
        background: 'var(--bg-feature)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(ellipse 60% 80% at 80% 50%, rgba(200, 169, 107, 0.06) 0%, transparent 60%)',
        }}
      />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '4rem',
          alignItems: 'center',
        }}>
          {/* Portrait frame */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{
              width: 'min(320px, 100%)',
              aspectRatio: '3 / 4',
              borderRadius: 'var(--radius-xl)',
              background: 'linear-gradient(145deg, rgba(200, 169, 107, 0.12), rgba(255, 153, 51, 0.06))',
              border: '1px solid rgba(200, 169, 107, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
            }}>
              <Image
                src="/images/guruji_potrait.webp"
                alt={t('practitionerName', siteConfig.practitionerName)}
                fill
                sizes="(max-width: 640px) 280px, 320px"
                style={{ objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute',
                inset: 'auto 0 0',
                padding: '3rem 1rem 1.5rem',
                background: 'linear-gradient(transparent, rgba(26, 18, 8, 0.9) 60%)',
                color: 'white',
                textAlign: 'center',
                fontSize: '0.875rem',
                fontWeight: 600,
              }}>
                {t('experienceYears', '25+ Years Experience')}
              </div>
              {/* Gold frame corners */}
              <div style={{ position: 'absolute', top: '12px', left: '12px', width: '24px', height: '24px', borderTop: '2px solid rgba(200, 169, 107, 0.4)', borderLeft: '2px solid rgba(200, 169, 107, 0.4)' }} />
              <div style={{ position: 'absolute', top: '12px', right: '12px', width: '24px', height: '24px', borderTop: '2px solid rgba(200, 169, 107, 0.4)', borderRight: '2px solid rgba(200, 169, 107, 0.4)' }} />
              <div style={{ position: 'absolute', bottom: '12px', left: '12px', width: '24px', height: '24px', borderBottom: '2px solid rgba(200, 169, 107, 0.4)', borderLeft: '2px solid rgba(200, 169, 107, 0.4)' }} />
              <div style={{ position: 'absolute', bottom: '12px', right: '12px', width: '24px', height: '24px', borderBottom: '2px solid rgba(200, 169, 107, 0.4)', borderRight: '2px solid rgba(200, 169, 107, 0.4)' }} />
            </div>
          </div>

          {/* Text Content */}
          <div>
            <div className="section-eyebrow dark-section">
              {t('aboutSection.tag', 'Meet The Astrologer')}
            </div>
            <h2
              id="about-intro-heading"
              className="section-title"
              style={{ color: 'var(--feature-text)' }}
            >
              {t('practitionerName', siteConfig.practitionerName)}
            </h2>
            <p style={{
              fontSize: '0.875rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--gold-text)',
              marginBottom: '1.25rem',
            }}>
              {t('hero.badge', 'Vedic Astrologer & Spiritual Consultant')}
            </p>
            <p style={{
              fontSize: '1.0625rem',
              color: 'var(--feature-muted)',
              lineHeight: 1.8,
              marginBottom: '1.25rem',
              maxWidth: 'none',
            }}>
              {t('aboutSection.p1', 'Dr. Vikas Kaushik is a revered practitioner of classical Vedic Astrology (Jyotish Shastra), Vastu Shastra, and sacred rites with over two decades of dedicated consultative practice.')}
            </p>
            <p style={{
              fontSize: '1.0625rem',
              color: 'var(--feature-muted)',
              lineHeight: 1.8,
              marginBottom: '2rem',
              maxWidth: 'none',
            }}>
              {t('aboutSection.p2', 'Every consultation is conducted with deep academic rigor and empathy. Whether navigating career choices, marriage matchmaking, domestic harmony, or spiritual peace, Dr. Kaushik offers authentic remedies rooted in ancient Shastras.')}
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/about" className="btn btn--primary">
                {t('aboutSection.readBio', 'Learn More About Dr. Kaushik')} &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
