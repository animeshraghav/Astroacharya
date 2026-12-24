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

export default function ZodiacIcon({ sign, className }) {
  return (
    <svg className={className} viewBox={viewBoxes[sign]} aria-hidden="true" focusable="false">
      <image href="/images/zodiac/illustrations.png" width="688" height="280" style={{ clipPath: signClips[sign] }} />
    </svg>
  );
}
