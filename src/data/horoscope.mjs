import { signs, hindiSigns } from '../lib/panchang.mjs';

// Whole-sign houses counted from the visitor's birth Moon sign.
const lunarHouses = [
  ['Personal rhythm', 'Set your own pace today. Start with the task you would choose if nobody else were setting your agenda.', 'अपनी लय', 'आज अपनी गति खुद तय करें। उस काम से शुरुआत करें जिसे आप बिना किसी दबाव के चुनते।'],
  ['Words and resources', 'A family conversation may turn on how you phrase a request. Say what you need clearly and leave space for a reply.', 'वाणी और परिवार', 'घर में बात करते समय अपनी ज़रूरत साफ़ बताएं और दूसरे को जवाब देने का समय दें।'],
  ['Initiative', 'Reach out to someone you have been meaning to contact. A short message with one specific question can get a project moving.', 'पहल', 'जिससे बात करने की सोच रहे थे, उसे एक छोटा संदेश भेजें। एक स्पष्ट सवाल से रुका काम आगे बढ़ सकता है।'],
  ['Home and comfort', 'Give a familiar space some attention. Clearing a corner or sharing a quiet meal could help you feel more settled.', 'घर और सुकून', 'घर के किसी कोने को संवारें या परिवार के साथ शांति से भोजन करें। छोटे बदलाव सुकून दे सकते हैं।'],
  ['Creative expression', 'Give an idea a first draft. Share it with someone curious enough to ask questions before you polish it.', 'रचनात्मकता', 'अपने विचार को कागज़ पर उतारें। उसे निखारने से पहले किसी जिज्ञासु मित्र की राय लें।'],
  ['Daily routines', 'Look for the small snag that keeps interrupting your day. A checklist or a better handoff could save repeated effort.', 'दिनचर्या', 'रोज़ बार-बार आने वाली छोटी बाधा पहचानें। काम की सूची बनाकर या ज़िम्मेदारी बांटकर उसे कम करें।'],
  ['Partnerships', 'Make room for a second point of view. Before agreeing to a shared plan, ask what a good outcome would look like for each of you.', 'साझेदारी', 'मिलकर योजना बनाने से पहले समझें कि दोनों क्या चाहते हैं। दूसरे के नज़रिए को भी जगह दें।'],
  ['Shared responsibilities', 'Return to a commitment that still feels unclear. Check what each person has agreed to do before making another promise.', 'साझी ज़िम्मेदारियां', 'किसी अधूरी सहमति पर फिर बात करें। नया वादा करने से पहले तय करें कि कौन क्या करेगा।'],
  ['Learning', 'Follow a question beyond the first answer. A teacher, a book or a conversation outside your usual circle may offer a fresh perspective.', 'सीख', 'पहले जवाब पर रुकें नहीं। गुरु, किताब या नए परिचित से बातचीत आपको अलग दृष्टि दे सकती है।'],
  ['Work and visibility', 'Choose one result you can show by evening. A short update on progress may be more useful than taking on another task.', 'काम और पहचान', 'शाम तक दिखने वाला एक लक्ष्य तय करें। नया काम लेने से पहले अपनी प्रगति साझा करें।'],
  ['Friends and goals', 'Invite a friend or colleague into a goal you have been pursuing alone. Name one small way you could help each other.', 'मित्र और लक्ष्य', 'जिस लक्ष्य पर अकेले काम कर रहे हैं उसमें किसी मित्र को शामिल करें। आप दोनों एक-दूसरे की कैसे मदद कर सकते हैं, यह तय करें।'],
  ['Rest and reflection', 'Protect some uninterrupted time. Finish one loose end in private and leave a little space in the evening for rest.', 'विश्राम और चिंतन', 'कुछ समय अपने लिए रखें। एक अधूरा काम शांति से पूरा करें और शाम में आराम की गुंजाइश छोड़ें।'],
];

const solarThemes = [
  ['independence', 'आत्मनिर्भरता'], ['family priorities', 'परिवार की प्राथमिकताएं'],
  ['communication', 'संवाद'], ['home life', 'घर-परिवार'], ['creativity', 'रचनात्मकता'],
  ['everyday habits', 'दिनचर्या'], ['partnerships', 'साझेदारी'], ['shared commitments', 'साझी ज़िम्मेदारियां'],
  ['study and travel', 'अध्ययन और यात्रा'], ['professional goals', 'काम के लक्ष्य'],
  ['community', 'समुदाय'], ['quiet reflection', 'आत्मचिंतन'],
];

// Sunday through Saturday, in IST.
const weekdayPrompts = [
  ['Choose one priority you can stand behind.', 'एक ऐसी प्राथमिकता चुनें जिस पर आप दृढ़ रह सकें।'],
  ['Check in with how you feel before answering a request.', 'किसी अनुरोध का उत्तर देने से पहले अपनी भावना समझें।'],
  ['Put your energy into a practical first step.', 'अपनी ऊर्जा पहले व्यावहारिक कदम पर लगाएं।'],
  ['Write down the details you want others to remember.', 'ज़रूरी बातें लिख लें ताकि वे याद रहें।'],
  ['Share something useful you have learned this week.', 'इस हफ़्ते सीखी कोई उपयोगी बात साझा करें।'],
  ['Show appreciation through a small, thoughtful gesture.', 'किसी छोटे से काम से आभार जताएं।'],
  ['Set aside time for a responsibility you have postponed.', 'टाली गई ज़िम्मेदारी के लिए समय निकालें।'],
];

// Symbolic associations of each birth sign's ruler. These are separate from
// the calculated transits and aren't predictions or numerical ratings.
const rulers = {
  mars: [9, 'Coral', 'मूंगा', '#ed6554', 'Om Mangalaya Namah', 'ॐ मंगलाय नमः'],
  venus: [6, 'Rose', 'गुलाबी', '#eb90ad', 'Om Shukraya Namah', 'ॐ शुक्राय नमः'],
  mercury: [5, 'Green', 'हरा', '#43a578', 'Om Budhaya Namah', 'ॐ बुधाय नमः'],
  moon: [2, 'Pearl white', 'मोती जैसा सफ़ेद', '#fffdf2', 'Om Somaya Namah', 'ॐ सोमाय नमः'],
  sun: [1, 'Gold', 'सुनहरा', '#f1b627', 'Om Suryaya Namah', 'ॐ सूर्याय नमः'],
  jupiter: [3, 'Yellow', 'पीला', '#fadc34', 'Om Gurave Namah', 'ॐ गुरवे नमः'],
  saturn: [8, 'Indigo', 'नील', '#474894', 'Om Shanaishcharaya Namah', 'ॐ शनैश्चराय नमः'],
};
const signRulers = ['mars', 'venus', 'mercury', 'moon', 'sun', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'saturn', 'jupiter'];

// Mood, work, wellbeing and relationships for each transiting lunar house.
const dailyGuidance = [
  [
    ['Independent', 'Choose a task you can finish without waiting for approval.', 'Leave a little space between commitments to catch your breath.', 'Tell someone what you would enjoy doing together today.'],
    ['स्वतंत्र', 'ऐसा काम चुनें जिसे पूरा करने के लिए मंज़ूरी का इंतज़ार न करना पड़े।', 'दो कामों के बीच थोड़ा समय अपने लिए रखें।', 'किसी अपने को बताएं कि आज आप उनके साथ क्या करना चाहेंगे।'],
  ],
  [
    ['Grounded', 'Check the total cost of a purchase, including any recurring fees.', 'Give your next meal your full attention. Leave your phone aside.', 'A kind word about an everyday favour can mean a lot at home.'],
    ['स्थिर', 'खरीदारी से पहले नियमित शुल्क समेत पूरी कीमत देख लें।', 'खाना खाते समय फ़ोन अलग रखकर भोजन का आनंद लें।', 'घर में किसी की छोटी सी मदद के लिए दिल से धन्यवाद कहें।'],
  ],
  [
    ['Curious', 'Put the key question at the top of your next work message.', 'A change of scenery between tasks may feel refreshing.', 'Send a voice note to a friend you rarely get to see.'],
    ['जिज्ञासु', 'काम से जुड़े अगले संदेश की शुरुआत अपने मुख्य सवाल से करें।', 'दो कामों के बीच थोड़ी देर खुली हवा में समय बिताएं।', 'जिस दोस्त से कम मिलना होता है उसे अपनी आवाज़ में संदेश भेजें।'],
  ],
  [
    ['Reflective', 'Review a household expense with everyone who shares it.', 'Create a quiet spot at home where you can unwind this evening.', 'Ask a family member to tell you a story from their childhood.'],
    ['चिंतनशील', 'घर का कोई साझा खर्च सबके साथ बैठकर देखें।', 'शाम के आराम के लिए घर में एक शांत जगह बनाएं।', 'परिवार के किसी सदस्य से उनके बचपन की कहानी सुनें।'],
  ],
  [
    ['Playful', 'Try a small version of a creative idea before buying supplies.', 'Make room for an activity you enjoy just for the fun of it.', 'Surprise someone with a favourite song or an old photo.'],
    ['खुशमिज़ाज', 'सामान खरीदने से पहले अपने विचार को छोटे स्तर पर आज़माएं।', 'कुछ समय ऐसा काम करें जो आपको बस खुशी देता है।', 'किसी अपने को उनका पसंदीदा गीत या पुरानी तस्वीर भेजें।'],
  ],
  [
    ['Practical', 'Group small errands together and check one pending bill.', 'Block out a break in your calendar before the day fills up.', 'Take care of a shared chore without waiting to be asked.'],
    ['व्यावहारिक', 'छोटे काम साथ निपटाएं और एक बकाया बिल देख लें।', 'दिन व्यस्त होने से पहले आराम का समय तय कर लें।', 'बिना कहे घर का कोई साझा काम पूरा करें।'],
  ],
  [
    ['Cooperative', 'Agree on a deadline and budget before dividing up the work.', 'Invite a friend to join you for a gentle walk or a quiet break.', 'Let the other person choose the plan for your next evening together.'],
    ['सहयोगी', 'काम बांटने से पहले समय और बजट पर सहमति बनाएं।', 'किसी मित्र को साथ टहलने या सुकून से बैठने के लिए बुलाएं।', 'अगली मुलाकात की योजना अपने साथी को बनाने दें।'],
  ],
  [
    ['Observant', 'Reconcile a shared expense while the details are still fresh.', 'Give yourself a quiet moment after a demanding conversation.', 'Ask before sharing something a friend told you in confidence.'],
    ['सजग', 'साझा खर्च का हिसाब तब कर लें जब सारी बातें याद हों।', 'कठिन बातचीत के बाद कुछ पल शांति से बिताएं।', 'मित्र की निजी बात साझा करने से पहले उनकी अनुमति लें।'],
  ],
  [
    ['Inquisitive', 'Ask an experienced colleague to show you how they approach a difficult task.', 'Take a screen break with a few pages of a book you enjoy.', 'Ask someone close about a place they would love to visit.'],
    ['खोजी', 'किसी अनुभवी सहकर्मी से कठिन काम करने का उनका तरीका जानें।', 'स्क्रीन से विराम लेकर अपनी पसंद की किताब के कुछ पन्ने पढ़ें।', 'किसी अपने से पूछें कि वह कहां घूमना चाहेंगे।'],
  ],
  [
    ['Focused', 'Keep a record of a recent achievement for your next work review.', 'Choose a clear stopping time so your evening stays yours.', 'Celebrate a small milestone with someone who supported you.'],
    ['एकाग्र', 'अगली समीक्षा के लिए अपनी हाल की उपलब्धि लिख लें।', 'काम खत्म करने का समय तय करें ताकि शाम अपने लिए बची रहे।', 'जिसने आपका साथ दिया उसके साथ छोटी सी सफलता मनाएं।'],
  ],
  [
    ['Sociable', 'Introduce two people who could help each other with a project.', 'Balance time with friends with a few minutes of solitude.', 'Include someone who has been quiet in a group conversation.'],
    ['मिलनसार', 'दो ऐसे लोगों का परिचय कराएं जो काम में एक-दूसरे की मदद कर सकें।', 'दोस्तों के साथ समय बिताने के बाद कुछ पल अकेले भी रहें।', 'समूह में शांत बैठे व्यक्ति को भी बातचीत में शामिल करें।'],
  ],
  [
    ['Introspective', 'Look over recurring payments for services you no longer use.', 'Silence nonessential alerts when you settle in for the evening.', 'If you need some time alone, say when you would like to reconnect.'],
    ['अंतर्मुखी', 'जिन सेवाओं का अब उपयोग नहीं करते उनके नियमित भुगतान देखें।', 'शाम के आराम के समय गैरज़रूरी सूचनाएं बंद कर दें।', 'अगर अकेले समय चाहिए तो बता दें कि दोबारा कब बात करेंगे।'],
  ],
];

export function horoscope(sky, signId, now, hindi) {
  const birth = signs.findIndex(name => name.toLowerCase() === signId);
  const house = (sky.moon.index - birth + 12) % 12;
  const solar = (signs.indexOf(sky.sun) - birth + 12) % 12;
  const weekday = new Date(now + 330 * 60000).getUTCDay();
  const offset = hindi ? 2 : 0;
  const theme = solarThemes[solar][Number(hindi)];
  const [mood, career, wellbeing, love] = dailyGuidance[house][Number(hindi)];
  const [number, color, colorHi, swatch, mantra, mantraHi] = rulers[signRulers[birth]];
  return {
    mood, career, wellbeing, love, number, swatch,
    color: hindi ? colorHi : color,
    mantra: hindi ? mantraHi : mantra,
    house: house + 1,
    focus: lunarHouses[house][offset],
    reading: lunarHouses[house][offset + 1],
    prompt: weekdayPrompts[weekday][Number(hindi)],
    solar: hindi ? 'सूर्य के गोचर का विषय · ' + theme : 'Solar focus · ' + theme,
    moon: (hindi ? hindiSigns : signs)[sky.moon.index],
    next: (hindi ? hindiSigns : signs)[(sky.moon.index + 1) % 12],
  };
}
