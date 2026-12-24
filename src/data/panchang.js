export const panchangElements = [
  { name: 'Tithi', hindi: 'तिथि', subtitle: 'Lunar day', icon: '☾', description: 'A lunar day is measured by the angular distance between the Sun and Moon. Tithis help identify traditional observances and fasting days.' },
  { name: 'Vaar', hindi: 'वार', subtitle: 'Day of the week', icon: '☀', description: 'Each weekday has a traditional planetary association and a place in the weekly rhythm of worship and observance.' },
  { name: 'Nakshatra', hindi: 'नक्षत्र', subtitle: 'Lunar constellation', icon: '✧', description: 'The Moon travels through 27 divisions of the zodiac called nakshatras. These form part of traditional muhurat selection.' },
  { name: 'Yoga', hindi: 'योग', subtitle: 'Sun–Moon combination', icon: '✦', description: 'The combined longitudes of the Sun and Moon determine one of 27 yogas used in the daily Panchang.' },
  { name: 'Karana', hindi: 'करण', subtitle: 'Half of a tithi', icon: '◐', description: 'Each tithi has two karanas. Their sequence adds another layer to the traditional assessment of a time for an activity.' },
];

export const hindiDescriptions = {
  Tithi: 'सूर्य और चंद्रमा के बीच का कोण हर 12 डिग्री बढ़ने पर तिथि बदलती है। व्रत और पर्व की तारीख तय करने में तिथि का विशेष महत्व है।',
  Vaar: 'सप्ताह के हर दिन को वार कहते हैं। परंपरा में हर वार एक ग्रह से जुड़ा है और पूजा या व्रत के लिए उसका अपना महत्व है।',
  Nakshatra: 'चंद्रमा के मार्ग को 27 भागों में बाँटा गया है। हर भाग एक नक्षत्र है। शुभ मुहूर्त चुनते समय चंद्रमा का नक्षत्र भी देखा जाता है।',
  Yoga: 'सूर्य और चंद्रमा के निरयण देशांतरों के योग से 27 योगों में से एक निर्धारित होता है। दैनिक पंचांग में इसका उपयोग मुहूर्त के लिए किया जाता है।',
  Karana: 'एक तिथि के दो बराबर भाग होते हैं। हर भाग को करण कहते हैं। किसी कार्य के लिए समय चुनते समय करण भी देखा जाता है।',
};

export const hindiPanchangFaqs = [
  { q: 'पंचांग क्या है?', a: 'पंचांग पारंपरिक हिन्दू कालगणना का साधन है। इसके पाँच अंग हैं तिथि, वार, नक्षत्र, योग और करण। इसका उपयोग पूजा, व्रत और संस्कारों के लिए समय चुनने में होता है।' },
  { q: 'शहर चुनना क्यों ज़रूरी है?', a: 'सूर्योदय और सूर्यास्त का समय स्थान के साथ बदलता है। इसलिए हर शहर का राहु काल अलग हो सकता है। स्थानीय सूर्योदय पर कौन सी तिथि है, इससे पर्व का दिन भी बदल सकता है।' },
  { q: 'पंचांग और राशिफल में क्या अंतर है?', a: 'पंचांग किसी स्थान और दिन की तिथि, नक्षत्र और समय बताता है। व्यक्तिगत राशिफल जन्म की तारीख, समय और स्थान पर आधारित होता है।' },
  { q: 'राहु काल क्या है?', a: 'सूर्योदय से सूर्यास्त तक के समय को आठ बराबर भागों में बाँटा जाता है। इनमें से कौन सा भाग राहु काल होगा, यह वार पर निर्भर करता है। परंपरा के अनुसार इस समय कुछ महत्वपूर्ण कार्य शुरू करने से बचते हैं।' },
  { q: 'क्या विवाह या गृह प्रवेश के लिए दैनिक मुहूर्त पर्याप्त है?', a: 'दैनिक मुहूर्त समय चुनने का एक आधार है। विवाह या गृह प्रवेश के लिए स्थान, पारिवारिक परंपरा और जन्म विवरण के अनुसार आचार्य से परामर्श लें।' },
  { q: 'समय की गणना कैसे होती है?', a: 'एस्ट्रोनॉमी इंजन चुने हुए शहर के केंद्र के लिए सूर्य और चंद्रमा की स्थिति निकालता है। गणना में लाहिड़ी अयनांश का अनुमानित मान, दृश्य क्षितिज पर सूर्य का ऊपरी किनारा और ज्यामितीय क्षितिज पर चंद्रमा का केंद्र लिया जाता है। भूभाग, मौसम और गणना की पद्धति के कारण कुछ मिनट का अंतर हो सकता है।' },
];

export const panchangFaqs = [
  { q: 'What is a Panchang?', a: 'Panchang is a traditional Hindu almanac. Its five principal elements are tithi, vaar, nakshatra, yoga and karana. It is consulted for daily worship, vrats and the selection of ceremonial timings.' },
  { q: 'Why does the city matter?', a: 'Sunrise and sunset depend on location. Daytime intervals such as Rahu Kaal therefore differ between cities, and a tithi at local sunrise may affect the date of an observance.' },
  { q: 'What is the difference between Panchang and a horoscope?', a: 'A Panchang describes calendar elements for a particular place and day. A personal horoscope is based on an individual’s birth date, time and place.' },
  { q: 'What is Rahu Kaal?', a: 'Rahu Kaal is one of eight portions of the daylight period, traditionally avoided for starting certain important activities. Its position depends on the weekday and its duration depends on local sunrise and sunset.' },
  { q: 'Can I use a daily muhurat for a wedding or housewarming?', a: 'A daily timing is only one part of traditional muhurat selection. For ceremonies such as marriage or griha pravesh, consult the practitioner about the location, family tradition and personal birth details.' },
  { q: 'How are the times calculated?', a: 'Astronomy Engine calculates Sun and Moon positions for the selected city centre. We use an approximate Lahiri ayanamsa, the upper edge of the Sun at the apparent horizon and the centre of the Moon at the geometric horizon. Local terrain, weather and different almanac conventions can shift times by a few minutes.' },
];
