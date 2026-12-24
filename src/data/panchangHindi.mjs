import { hindiSigns, signs } from '../lib/panchang.mjs';

// Keep city values and calculation keys stable when the visitor switches languages.
const names = {
  'New Delhi': 'नई दिल्ली', Gaya: 'गया', Mumbai: 'मुंबई', Kolkata: 'कोलकाता',
  Chennai: 'चेन्नई', Bengaluru: 'बेंगलुरु', Hyderabad: 'हैदराबाद', Pune: 'पुणे',
  Jaipur: 'जयपुर', Ahmedabad: 'अहमदाबाद', Varanasi: 'वाराणसी', Lucknow: 'लखनऊ',
  Patna: 'पटना', Ujjain: 'उज्जैन',
  ...Object.fromEntries(signs.map((name, i) => [name, hindiSigns[i]])),

  Shukla: 'शुक्ल', Krishna: 'कृष्ण',
  Pratipada: 'प्रतिपदा', Dwitiya: 'द्वितीया', Tritiya: 'तृतीया', Chaturthi: 'चतुर्थी',
  Panchami: 'पंचमी', Shashthi: 'षष्ठी', Saptami: 'सप्तमी', Ashtami: 'अष्टमी',
  Navami: 'नवमी', Dashami: 'दशमी', Ekadashi: 'एकादशी', Dwadashi: 'द्वादशी',
  Trayodashi: 'त्रयोदशी', Chaturdashi: 'चतुर्दशी', Purnima: 'पूर्णिमा', Amavasya: 'अमावस्या',

  Ashwini: 'अश्विनी', Bharani: 'भरणी', Krittika: 'कृत्तिका', Rohini: 'रोहिणी', Mrigashira: 'मृगशिरा',
  Ardra: 'आर्द्रा', Punarvasu: 'पुनर्वसु', Pushya: 'पुष्य', Ashlesha: 'आश्लेषा', Magha: 'मघा',
  'Purva Phalguni': 'पूर्वा फाल्गुनी', 'Uttara Phalguni': 'उत्तरा फाल्गुनी', Hasta: 'हस्त',
  Chitra: 'चित्रा', Swati: 'स्वाती', Vishakha: 'विशाखा', Anuradha: 'अनुराधा', Jyeshtha: 'ज्येष्ठा',
  Mula: 'मूल', 'Purva Ashadha': 'पूर्वाषाढ़ा', 'Uttara Ashadha': 'उत्तराषाढ़ा', Shravana: 'श्रवण',
  Dhanishtha: 'धनिष्ठा', Shatabhisha: 'शतभिषा', 'Purva Bhadrapada': 'पूर्वाभाद्रपद',
  'Uttara Bhadrapada': 'उत्तराभाद्रपद', Revati: 'रेवती',

  Vishkambha: 'विष्कम्भ', Priti: 'प्रीति', Ayushman: 'आयुष्मान', Saubhagya: 'सौभाग्य',
  Shobhana: 'शोभन', Atiganda: 'अतिगण्ड', Sukarma: 'सुकर्मा', Dhriti: 'धृति', Shula: 'शूल',
  Ganda: 'गण्ड', Vriddhi: 'वृद्धि', Dhruva: 'ध्रुव', Vyaghata: 'व्याघात', Harshana: 'हर्षण',
  Vajra: 'वज्र', Siddhi: 'सिद्धि', Vyatipata: 'व्यतीपात', Variyana: 'वरीयान', Parigha: 'परिघ',
  Shiva: 'शिव', Siddha: 'सिद्ध', Sadhya: 'साध्य', Shubha: 'शुभ', Brahma: 'ब्रह्म',
  Indra: 'इन्द्र', Vaidhriti: 'वैधृति',

  Kimstughna: 'किंस्तुघ्न', Bava: 'बव', Balava: 'बालव', Kaulava: 'कौलव', Taitila: 'तैतिल',
  Garaja: 'गर', Vanija: 'वणिज', Vishti: 'विष्टि', Shakuni: 'शकुनि', Chatushpada: 'चतुष्पद', Naga: 'नाग',

  'Ekadashi at sunrise': 'सूर्योदय पर एकादशी',
  'Purnima at sunrise': 'सूर्योदय पर पूर्णिमा',
  'Amavasya at sunrise': 'सूर्योदय पर अमावस्या',
  'Pradosh · Trayodashi at sunset': 'प्रदोष · सूर्यास्त पर त्रयोदशी',
  'Sankashti Chaturthi · Chaturthi at moonrise': 'संकष्टी चतुर्थी · चंद्रोदय पर चतुर्थी',
  'Chaitra Navratri begins': 'चैत्र नवरात्रि आरंभ',
  'Sharad Navratri begins': 'शारदीय नवरात्रि आरंभ',
  'Rama Navami · Navami at midday': 'राम नवमी · मध्याह्न में नवमी',
  'Akshaya Tritiya': 'अक्षय तृतीया',
  'Ganesh Chaturthi · Chaturthi at midday': 'गणेश चतुर्थी · मध्याह्न में चतुर्थी',
  Vijayadashami: 'विजयादशमी',
  'Diwali · Amavasya at sunset': 'दीपावली · सूर्यास्त पर अमावस्या',
  'Kartika Purnima': 'कार्तिक पूर्णिमा',
  'Holika Dahan · Purnima at sunset': 'होलिका दहन · सूर्यास्त पर पूर्णिमा',
};

// Month names and nakshatras have distinct spellings in Hindi.
const months = {
  Chaitra: 'चैत्र', Vaishakha: 'वैशाख', Jyeshtha: 'ज्येष्ठ', Ashadha: 'आषाढ़', Shravana: 'श्रावण',
  Bhadrapada: 'भाद्रपद', Ashwin: 'आश्विन', Kartika: 'कार्तिक', Margashirsha: 'मार्गशीर्ष',
  Pausha: 'पौष', Magha: 'माघ', Phalguna: 'फाल्गुन',
};

export const panchangName = (name, hindi) => hindi ? names[name] ?? name : name;

export function monthName(name, hindi) {
  if (!hindi) return name;
  const month = name.replace(/^Adhika /, '');
  return (month === name ? '' : 'अधिक ') + (months[month] ?? month);
}
