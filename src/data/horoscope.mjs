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

export function horoscope(sky, signId, now, hindi) {
  const birth = signs.findIndex(name => name.toLowerCase() === signId);
  const house = (sky.moon.index - birth + 12) % 12;
  const solar = (signs.indexOf(sky.sun) - birth + 12) % 12;
  const weekday = new Date(now + 330 * 60000).getUTCDay();
  const offset = hindi ? 2 : 0;
  const theme = solarThemes[solar][Number(hindi)];
  return {
    house: house + 1,
    focus: lunarHouses[house][offset],
    reading: lunarHouses[house][offset + 1],
    prompt: weekdayPrompts[weekday][Number(hindi)],
    solar: hindi ? 'सूर्य के गोचर का विषय · ' + theme : 'Solar focus · ' + theme,
    moon: (hindi ? hindiSigns : signs)[sky.moon.index],
    next: (hindi ? hindiSigns : signs)[(sky.moon.index + 1) % 12],
  };
}
