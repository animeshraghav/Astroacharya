'use client';

import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';
import Breadcrumb from '@/components/ui/Breadcrumb';
import FAQAccordion from '@/components/ui/FAQAccordion';
import PanchangCalendar from '@/components/panchang/PanchangCalendar';
import { panchangElements, panchangFaqs, hindiDescriptions, hindiPanchangFaqs } from '@/data/panchang';

export default function PanchangContent() {
  const hindi = useLanguage().language === 'hi';
  return (
    <div className="panchang-page">
      <div className="container panchang-body">
        <Breadcrumb items={[{ label: hindi ? 'होम' : 'Home', href: '/' }, { label: hindi ? 'पंचांग' : 'Panchang' }]} />
        <PanchangCalendar />
        <section className="panchang-learn" aria-labelledby="elements-heading">
          <span className="section-eyebrow">{hindi ? 'पंचांग को समझें' : 'Understand your Panchang'}</span>
          <h2 id="elements-heading">{hindi ? 'पंचांग के पाँच अंग' : 'Five elements. One daily guide.'}</h2>
          <p>{hindi
            ? 'पंचांग शब्द पंच और अंग से मिलकर बना है। इसके पाँच अंगों की मदद से आप किसी भी दिन की तिथि और महत्वपूर्ण समय समझ सकते हैं।'
            : <>The word Panchang brings together <em>panch</em> (five) and <em>ang</em> (parts). Each element offers a different way of understanding the traditional calendar.</>}</p>
          <div className="panchang-learning-grid">
            {panchangElements.map((element, index) => (
              <article className="panchang-card panchang-learning-card" id={element.name.toLowerCase()} key={element.name}>
                <span className="panchang-card-number">0{index + 1} <span aria-hidden="true">{element.icon}</span></span>
                <h3>{hindi ? element.hindi : <>{element.name} <span lang="hi">{element.hindi}</span></>}</h3>
                <p>{hindi ? hindiDescriptions[element.name] : element.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="panchang-consult" aria-labelledby="panchang-consult-heading">
          <div>
            <span className="section-eyebrow">{hindi ? 'जीवन के विशेष अवसर' : 'For life’s meaningful moments'}</span>
            <h2 id="panchang-consult-heading">{hindi ? 'अपने लिए सही समय चुनें' : 'Find a time that is personal to you.'}</h2>
            <p>{hindi
              ? 'विवाह, गृह प्रवेश या पारिवारिक समारोह की तैयारी कर रहे हैं? अपने लिए शुभ मुहूर्त जानने हेतु डॉ. विकास कौशिक से परामर्श लें।'
              : 'Planning a wedding, a housewarming or a family ceremony? Speak with Dr. Vikas Kaushik for personalised muhurat guidance.'}</p>
          </div>
          <Link href="/contact" className="btn btn--primary">{hindi ? 'आचार्य से परामर्श लें' : 'Consult the Astrologer'} <span aria-hidden="true">→</span></Link>
        </section>
        <section className="panchang-faq" aria-labelledby="panchang-faq-heading">
          <h2 id="panchang-faq-heading">{hindi ? 'पंचांग के बारे में अक्सर पूछे जाने वाले सवाल' : 'Your Panchang questions, answered'}</h2>
          <FAQAccordion items={hindi ? hindiPanchangFaqs : panchangFaqs} />
        </section>
      </div>
    </div>
  );
}
