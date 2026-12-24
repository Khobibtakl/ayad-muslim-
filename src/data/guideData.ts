import type { LocalizedText } from '../types';

// Practical Islamic guide content. Steps summarise the well-established
// practice described in the Qur'an and authentic Sunnah (references given
// per section). Detailed rulings can differ between madhhabs — users are
// advised in the UI to confirm details with a qualified local scholar.
export interface GuideSection {
  id: string;
  title: LocalizedText;
  intro: { ps: string; en: string; fa: string };
  steps: Array<{ ps: string; en: string; fa: string }>;
  dua?: { arabic: string; ps: string; en: string; reference: string };
  reference: string;
}

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: 'wudu',
    title: { ps: 'اودس (وضو)', ar: 'الوضوء', fa: 'وضو', en: 'Wudu (Ablution)' },
    intro: {
      ps: 'اودس د لمانځه لپاره شرط دی. الله تعالی فرمایي: «کله چې لمانځه ته پورته شئ، مخونه او لاسونه تر څنګلو ومینځئ، سر مسح کړئ او پښې تر بجلکو ومینځئ» (المائده: ۶).',
      en: 'Wudu is a condition for prayer. Allah says: "When you rise for prayer, wash your faces and your hands to the elbows, wipe your heads, and wash your feet to the ankles" (Al-Ma\'idah 5:6).',
      fa: 'وضو شرط نماز است. خداوند می‌فرماید: «چون برای نماز برخاستید، صورت‌ها و دست‌ها را تا آرنج بشویید، سر را مسح کنید و پاها را تا قوزک بشویید» (مائده: ۶).',
    },
    steps: [
      { ps: 'نیت وکړئ او «بسم الله» ووایئ، لاسونه تر مړوندونو درې ځله ومینځئ.', en: 'Make intention, say Bismillah, and wash both hands to the wrists three times.', fa: 'نیت کنید، بسم‌الله بگویید و دست‌ها را تا مچ سه بار بشویید.' },
      { ps: 'خوله درې ځله او پزه درې ځله په اوبو ومینځئ.', en: 'Rinse the mouth three times and sniff water into the nose three times.', fa: 'دهان و بینی را هر کدام سه بار بشویید.' },
      { ps: 'ټول مخ درې ځله ومینځئ.', en: 'Wash the whole face three times.', fa: 'تمام صورت را سه بار بشویید.' },
      { ps: 'ښی لاس بیا کیڼ لاس تر څنګلو درې درې ځله ومینځئ.', en: 'Wash the right arm then the left arm up to the elbows, three times each.', fa: 'دست راست سپس دست چپ را تا آرنج سه بار بشویید.' },
      { ps: 'سر یو ځل مسح کړئ او غوږونه مسح کړئ.', en: 'Wipe the head once and wipe the ears.', fa: 'سر را یک بار مسح کنید و گوش‌ها را مسح نمایید.' },
      { ps: 'ښی پښه بیا کیڼه پښه تر بجلکو درې درې ځله ومینځئ، د پښو ګوتې هم خلال کړئ.', en: 'Wash the right foot then the left foot up to the ankles, three times each, washing between the toes.', fa: 'پای راست سپس پای چپ را تا قوزک سه بار بشویید و میان انگشتان را خلال کنید.' },
    ],
    dua: {
      arabic: 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
      ps: 'زه ګواهي ورکوم چې له الله پرته بل معبود نشته، یو دی، شریک نه لري، او محمد ﷺ د هغه بنده او رسول دی.',
      en: 'I bear witness that none is worthy of worship except Allah alone, with no partner, and that Muhammad is His servant and Messenger.',
      reference: 'صحيح مسلم 234',
    },
    reference: 'القرآن 5:6 — صحيح البخاري 159، صحيح مسلم 226',
  },
  {
    id: 'prayer',
    title: { ps: 'لمونځ څنګه وکړو؟', ar: 'كيفية الصلاة', fa: 'چگونه نماز بخوانیم؟', en: 'How to Pray' },
    intro: {
      ps: 'لمونځ د اسلام دویم رکن دی او په ورځ کې پنځه ځله فرض دی: سهار (۲ رکعته)، ماسپښین (۴)، مازدیګر (۴)، ماښام (۳) او ماسختن (۴). نبي کریم ﷺ فرمایلي: «لمونځ داسې وکړئ لکه ما چې لیدلی یم» (بخاري ۶۳۱).',
      en: 'Prayer is the second pillar of Islam, five times daily: Fajr (2 rak\'ahs), Dhuhr (4), Asr (4), Maghrib (3) and Isha (4). The Prophet ﷺ said: "Pray as you have seen me praying" (Bukhari 631).',
      fa: 'نماز رکن دوم اسلام و پنج بار در روز فرض است: صبح (۲ رکعت)، ظهر (۴)، عصر (۴)، مغرب (۳) و عشا (۴). پیامبر ﷺ فرمود: «چنان نماز بخوانید که مرا دیده‌اید» (بخاری ۶۳۱).',
    },
    steps: [
      { ps: 'اودس وکړئ، پاک ځای او پاکې جامې واغوندئ، قبلې ته مخ کړئ او نیت وکړئ.', en: 'Perform wudu, wear clean clothes on a clean place, face the qibla and make intention.', fa: 'وضو بگیرید، لباس پاک بپوشید، رو به قبله بایستید و نیت کنید.' },
      { ps: 'لاسونه پورته کړئ او «الله اکبر» ووایئ (تکبیر تحریمه)، بیا ثنا، فاتحه او یو سورت ولولئ.', en: 'Raise the hands and say "Allahu Akbar" (opening takbir), then recite the opening supplication, Al-Fatiha and a surah.', fa: 'دست‌ها را بلند کنید و «الله اکبر» بگویید، سپس ثنا، فاتحه و سوره‌ای بخوانید.' },
      { ps: 'رکوع وکړئ: «سبحان ربي العظيم» درې ځله، بیا پورته شئ: «سمع الله لمن حمده، ربنا ولك الحمد».', en: 'Bow (ruku) saying "Subhana Rabbiyal-Azim" three times, then rise saying "Sami\'allahu liman hamidah, Rabbana wa lakal-hamd".', fa: 'رکوع کنید و «سبحان ربي العظيم» را سه بار بگویید، سپس برخیزید: «سمع الله لمن حمده، ربنا ولك الحمد».' },
      { ps: 'سجده وکړئ: «سبحان ربي الأعلى» درې ځله، کښېنئ، بیا دویمه سجده وکړئ. دا یو رکعت شو.', en: 'Prostrate (sujud) saying "Subhana Rabbiyal-A\'la" three times, sit, then prostrate again. That completes one rak\'ah.', fa: 'سجده کنید و «سبحان ربي الأعلى» را سه بار بگویید، بنشینید و سجده دوم را انجام دهید. یک رکعت کامل شد.' },
      { ps: 'په دویم رکعت کې فاتحه او سورت ولولئ، بیا التحیات ولولئ. که لمونځ له دوو رکعتو زیات وي، درېیم رکعت ته پورته شئ او یوازې فاتحه ولولئ.', en: 'In the second rak\'ah recite Al-Fatiha and a surah, then sit for Tashahhud. If the prayer has more than two rak\'ahs, stand for the next and recite Al-Fatiha only.', fa: 'در رکعت دوم فاتحه و سوره بخوانید، سپس برای تشهد بنشینید. اگر نماز بیش از دو رکعت است، برای رکعت بعد برخیزید و فقط فاتحه بخوانید.' },
      { ps: 'په وروستي قعده کې التحیات، درود شریف او دعا ولولئ، بیا ښي او چپ لوري ته سلام وګرځوئ: «السلام عليكم ورحمة الله».', en: 'In the final sitting recite Tashahhud, Salawat and supplication, then give salam to the right and left: "Assalamu alaikum wa rahmatullah".', fa: 'در قعده آخر تشهد، صلوات و دعا بخوانید، سپس به راست و چپ سلام دهید: «السلام عليكم ورحمة الله».' },
    ],
    dua: {
      arabic: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
      ps: 'ټولې ستاینې، لمونځونه او پاکې خبرې د الله لپاره دي. سلام دې وي پر تا اې نبي، او د الله رحمت او برکتونه دې وي. سلام دې وي پر موږ او د الله پر نېکو بندګانو. ګواهي ورکوم چې له الله پرته بل معبود نشته او محمد ﷺ د هغه بنده او رسول دی.',
      en: 'All greetings, prayers and pure words belong to Allah. Peace be upon you, O Prophet, and Allah\'s mercy and blessings. Peace be upon us and upon Allah\'s righteous servants. I bear witness that none is worthy of worship except Allah, and that Muhammad is His servant and Messenger.',
      reference: 'صحيح البخاري 831، صحيح مسلم 402',
    },
    reference: 'صحيح البخاري 631 — د تفصیل لپاره له خپل مذهب عالم څخه زده کړه وکړئ',
  },
  {
    id: 'fasting',
    title: { ps: 'روژه (رمضان)', ar: 'الصيام', fa: 'روزه (رمضان)', en: 'Fasting (Ramadan)' },
    intro: {
      ps: 'د رمضان روژه د اسلام څلورم رکن دی: له سپېدو (فجر) تر لمر لوېدو (مغرب) پورې له خوړو، څښاک او جماع څخه ځان ساتل. «اې مؤمنانو! پر تاسو روژه فرض شوې لکه پر پخوانیو چې فرض وه، تر څو تقوا ترلاسه کړئ» (البقره: ۱۸۳).',
      en: 'Fasting Ramadan is the fourth pillar of Islam: abstaining from food, drink and marital relations from dawn (Fajr) to sunset (Maghrib). "O you who believe, fasting is prescribed for you as it was prescribed for those before you, so that you may attain taqwa" (Al-Baqarah 2:183).',
      fa: 'روزه رمضان رکن چهارم اسلام است: از سپیده‌دم تا غروب از خوردن، آشامیدن و همبستری پرهیز کردن. «ای مؤمنان، روزه بر شما فرض شد چنان‌که بر پیشینیان فرض شده بود، تا پرهیزگار شوید» (بقره: ۱۸۳).',
    },
    steps: [
      { ps: 'د شپې له خوا د روژې نیت وکړئ او پېشمنی (سحري) وکړئ؛ په پېشمني کې برکت دی (بخاري ۱۹۲۳).', en: 'Make the intention at night and eat suhoor (pre-dawn meal); there is blessing in suhoor (Bukhari 1923).', fa: 'شب نیت روزه کنید و سحری بخورید؛ در سحری برکت است (بخاری ۱۹۲۳).' },
      { ps: 'له فجر تر مغرب پورې له خوړو، څښاک او نورو ماتوونکو څخه ځان وساتئ، ژبه له دروغو او غیبت وساتئ.', en: 'From Fajr to Maghrib abstain from food, drink and other invalidators, and guard the tongue from lies and backbiting.', fa: 'از فجر تا مغرب از خوردن، آشامیدن و دیگر مبطلات پرهیز کنید و زبان را از دروغ و غیبت نگه دارید.' },
      { ps: 'په لمر لوېدو سره سمدستي روژه ماته کړئ؛ په خرما یا اوبو پیل کول سنت دي.', en: 'Break the fast promptly at sunset; beginning with dates or water is the Sunnah.', fa: 'هنگام غروب بی‌درنگ افطار کنید؛ آغاز با خرما یا آب سنت است.' },
      { ps: 'د روژې په شپو کې تراویح، قرآن تلاوت، صدقه او دعا زیاته کړئ؛ د قدر شپه په وروستیو لسو شپو کې ولټوئ.', en: 'Increase Taraweeh, Qur\'an recitation, charity and dua in its nights; seek Laylatul Qadr in the last ten nights.', fa: 'در شب‌های آن تراویح، تلاوت قرآن، صدقه و دعا را بیشتر کنید و شب قدر را در ده شب آخر بجویید.' },
      { ps: 'ناروغ، مسافر، حامله او شیدې ورکوونکې ښځې ته په شریعت کې اسانتیاوې شته؛ قضا او فدیه دې له عالم وپوښتل شي (البقره: ۱۸۴-۱۸۵).', en: 'The ill, travellers, pregnant and breastfeeding women have concessions in the Shariah; ask a scholar about making up fasts and fidyah (Al-Baqarah 2:184-185).', fa: 'بیمار، مسافر، زن باردار و شیرده در شریعت تخفیف دارند؛ درباره قضا و فدیه از عالم بپرسید (بقره: ۱۸۴-۱۸۵).' },
    ],
    dua: {
      arabic: 'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',
      ps: 'تنده لاړه، رګونه لانده شول او اجر ثابت شو، ان شاء الله.',
      en: 'The thirst is gone, the veins are moistened, and the reward is confirmed, if Allah wills.',
      reference: 'سنن أبي داود 2357',
    },
    reference: 'القرآن 2:183-185 — صحيح البخاري 1923',
  },
  {
    id: 'hajj',
    title: { ps: 'حج او عمره', ar: 'الحج والعمرة', fa: 'حج و عمره', en: 'Hajj & Umrah' },
    intro: {
      ps: 'حج د اسلام پنځم رکن دی او پر هغه چا فرض دی چې وس یې لري، په عمر کې یو ځل (آل عمران: ۹۷). عمره په هر وخت کې کېږي: احرام، طواف، سعي او د وېښتانو لنډول/خرېیل.',
      en: 'Hajj is the fifth pillar of Islam, obligatory once in a lifetime for whoever is able (Aal-i-Imran 3:97). Umrah can be performed any time: ihram, tawaf, sa\'i, and shortening/shaving the hair.',
      fa: 'حج رکن پنجم اسلام و بر توانمند یک بار در عمر فرض است (آل عمران: ۹۷). عمره در هر وقت انجام می‌شود: احرام، طواف، سعی و کوتاه کردن یا تراشیدن مو.',
    },
    steps: [
      { ps: 'احرام: له میقات څخه نیت وکړئ، احرام واغوندئ او تلبیه ووایئ.', en: 'Ihram: make intention at the miqat, wear ihram garments and recite the talbiyah.', fa: 'احرام: از میقات نیت کنید، لباس احرام بپوشید و تلبیه بگویید.' },
      { ps: 'طواف: د کعبې شاوخوا اوه ځله وګرځئ، له حجر اسود څخه پیل وکړئ.', en: 'Tawaf: circle the Kaaba seven times, beginning at the Black Stone.', fa: 'طواف: هفت بار دور کعبه بگردید، از حجرالاسود آغاز کنید.' },
      { ps: 'سعي: د صفا او مروه ترمنځ اوه ځله تګ وکړئ (له صفا پیل).', en: 'Sa\'i: walk seven times between Safa and Marwah, beginning at Safa.', fa: 'سعی: هفت بار میان صفا و مروه بروید، از صفا آغاز کنید.' },
      { ps: 'حج: د ذي الحجې په ۹مه په عرفات کې وقوف وکړئ — «حج عرفات دی» (ترمذي ۸۸۹).', en: 'Hajj: stand at Arafat on 9 Dhul-Hijjah — "Hajj is Arafat" (Tirmidhi 889).', fa: 'حج: روز ۹ ذی‌حجه در عرفات وقوف کنید — «حج عرفات است» (ترمذی ۸۸۹).' },
      { ps: 'مزدلفه کې شپه تېره کړئ، په منی کې جمرې وولئ، قرباني وکړئ، وېښتان وخرېیئ/لنډ کړئ.', en: 'Spend the night at Muzdalifah, stone the jamarat at Mina, offer sacrifice, and shave or shorten the hair.', fa: 'شب را در مزدلفه بگذرانید، در منا رمی جمرات کنید، قربانی کنید و مو را بتراشید یا کوتاه نمایید.' },
      { ps: 'طواف افاضه وکړئ او د منی په ورځو کې جمرې وولئ؛ له مکې وتلو مخکې طواف وداع وکړئ.', en: 'Perform Tawaf al-Ifadah, stone the jamarat during the days of Mina, and perform the farewell tawaf before leaving Makkah.', fa: 'طواف افاضه انجام دهید، در روزهای منا رمی کنید و پیش از ترک مکه طواف وداع نمایید.' },
    ],
    dua: {
      arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
      ps: 'حاضر یم اې الله، حاضر یم؛ حاضر یم، ته شریک نه لرې، حاضر یم؛ یقیناً ستاینه، نعمت او ملک ستا دی، ته شریک نه لرې.',
      en: 'Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Surely all praise, blessing and sovereignty are Yours; You have no partner.',
      reference: 'صحيح البخاري 1549، صحيح مسلم 1184',
    },
    reference: 'القرآن 3:97 — صحيح مسلم 1218 (حجة الوداع)',
  },
  {
    id: 'janazah',
    title: { ps: 'جنازه', ar: 'الجنازة', fa: 'جنازه', en: 'Janazah (Funeral)' },
    intro: {
      ps: 'د مسلمان پر مسلمان حقونه دي: د جنازې لمونځ او تر قبره ورسره تلل (بخاري ۱۲۴۰). د مړي غسل، کفن، جنازه او دفن د مسلمانانو فرض کفایه دي.',
      en: 'A Muslim has rights over another Muslim, including attending the funeral prayer and following it to the grave (Bukhari 1240). Washing, shrouding, praying over and burying the deceased are a communal obligation.',
      fa: 'مسلمان بر مسلمان حقوقی دارد، از جمله نماز جنازه و تشییع تا قبر (بخاری ۱۲۴۰). غسل، کفن، نماز و دفن میت فرض کفایی است.',
    },
    steps: [
      { ps: 'مړی غسل ورکړئ، په سپین کفن کې یې ونغاړئ او ژر یې دفن ته چمتو کړئ.', en: 'Wash the deceased, wrap them in a white shroud (kafan) and prepare burial promptly.', fa: 'میت را غسل دهید، در کفن سفید بپیچید و برای دفن آماده کنید.' },
      { ps: 'د جنازې لمونځ ولاړ کېږي، رکوع او سجده نه لري؛ څلور تکبیرونه دي.', en: 'The janazah prayer is performed standing, with no bowing or prostration; it has four takbirs.', fa: 'نماز جنازه ایستاده خوانده می‌شود، رکوع و سجده ندارد و چهار تکبیر دارد.' },
      { ps: 'لومړی تکبیر وروسته ثنا، دویم وروسته درود شریف، درېیم وروسته د مړي لپاره دعا، څلورم وروسته سلام.', en: 'After the first takbir recite thana, after the second Salawat, after the third supplicate for the deceased, and after the fourth give salam.', fa: 'پس از تکبیر اول ثنا، پس از دوم صلوات، پس از سوم دعا برای میت و پس از چهارم سلام دهید.' },
      { ps: 'مړی په قبر کې پر ښي اړخ، قبلې ته مخامخ کېږدئ او خاوره پرې واچوئ؛ د هغه لپاره د ثبات دعا وکړئ.', en: 'Place the deceased in the grave on their right side facing the qibla, cover with earth, and supplicate for their steadfastness.', fa: 'میت را در قبر بر پهلوی راست رو به قبله بگذارید، خاک بریزید و برای ثبات او دعا کنید.' },
    ],
    dua: {
      arabic: 'اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ',
      ps: 'اې الله! هغه وبخښه، پرې رحم وکړه، عافیت ورکړه، معاف یې کړه، مېلمستیا یې عزتمنه کړه او د ننوتلو ځای یې پراخ کړه.',
      en: 'O Allah, forgive him and have mercy on him, grant him safety and pardon him, honour his resting place and widen his entrance.',
      reference: 'صحيح مسلم 963',
    },
    reference: 'صحيح البخاري 1240، صحيح مسلم 963',
  },
  {
    id: 'zakat',
    title: { ps: 'زکات او نصاب', ar: 'الزكاة والنصاب', fa: 'زکات و نصاب', en: 'Zakat & Nisab' },
    intro: {
      ps: 'زکات د اسلام درېیم رکن دی. که شتمني نصاب ته ورسېږي او یو قمري کال پرې تېر شي، ۲.۵٪ زکات فرض دی. نصاب: سره زر ۸۷.۴۸ ګرامه (۲۰ مثقال)، سپین زر ۶۱۲.۳۶ ګرامه (۲۰۰ درهم).',
      en: 'Zakat is the third pillar of Islam. If wealth reaches the nisab and a lunar year passes over it, 2.5% is due. Nisab: gold 87.48g (20 mithqal), silver 612.36g (200 dirhams).',
      fa: 'زکات رکن سوم اسلام است. اگر مال به نصاب برسد و یک سال قمری بر آن بگذرد، ۲.۵٪ واجب است. نصاب: طلا ۸۷.۴۸ گرم (۲۰ مثقال)، نقره ۶۱۲.۳۶ گرم (۲۰۰ درهم).',
    },
    steps: [
      { ps: 'ټوله زکاتي شتمني حساب کړئ: نغدې، سره/سپین زر، سوداګریز مال او پورونه چې بېرته درکول کېږي.', en: 'Total zakatable wealth: cash, gold/silver, trade goods and recoverable debts owed to you.', fa: 'همه مال زکاتی را حساب کنید: نقد، طلا و نقره، مال تجارت و طلب‌های قابل وصول.' },
      { ps: 'که ټولګه نصاب ته رسېدلې وي او کال پرې تېر شوی وي، ۲.۵٪ (څلوېښتمه برخه) زکات ورکړئ.', en: 'If the total reaches nisab and a year has passed, pay 2.5% (one fortieth) as zakat.', fa: 'اگر مجموع به نصاب رسیده و سال بر آن گذشته است، ۲.۵٪ (یک چهلم) زکات بدهید.' },
      { ps: 'زکات یوازې اتو ډلو ته ورکول کېږي چې په قرآن کې یادې دي: فقیران، مسکینان، د زکات کارکوونکي، زړونه نرمېدونکي، غلامان ازادول، پوروړي، د الله په لاره کې او مسافر (التوبه: ۶۰).', en: 'Zakat is given only to the eight categories named in the Qur\'an: the poor, the needy, zakat workers, those whose hearts are reconciled, freeing captives, debtors, in Allah\'s cause, and the stranded traveller (At-Tawbah 9:60).', fa: 'زکات فقط به هشت گروه نام‌برده در قرآن داده می‌شود: فقیران، مسکینان، کارگزاران زکات، مؤلفة القلوب، آزاد کردن بردگان، بدهکاران، در راه خدا و درراه‌مانده (توبه: ۶۰).' },
      { ps: 'د دې اپلیکیشن د زکات حسابوونکې برخې څخه کار واخلئ او د ځانګړو حالاتو لپاره له عالم وپوښتئ.', en: 'Use this app\'s Zakat calculator section, and ask a scholar about special cases.', fa: 'از بخش ماشین حساب زکات این برنامه استفاده کنید و موارد خاص را از عالم بپرسید.' },
    ],
    reference: 'القرآن 9:60 — صحيح البخاري 1454',
  },
  {
    id: 'seerah',
    title: { ps: 'سیرت النبي ﷺ — مهمې پېښې', ar: 'السيرة النبوية', fa: 'سیره پیامبر ﷺ — رویدادهای مهم', en: 'Seerah — Key Events' },
    intro: {
      ps: 'د نبي کریم محمد ﷺ د ژوند مهمې پېښې په لنډ ډول. سرچینه: سیرت ابن هشام، الرحیق المختوم او صحیح روایات.',
      en: 'Key events from the life of Prophet Muhammad ﷺ in brief. Sources: Seerah of Ibn Hisham, Ar-Raheeq Al-Makhtum and authentic narrations.',
      fa: 'رویدادهای مهم زندگی پیامبر محمد ﷺ به‌طور خلاصه. منابع: سیره ابن هشام، الرحیق المختوم و روایات صحیح.',
    },
    steps: [
      { ps: '۵۷۰ عیسوي (عام الفیل): په مکه کې زېږېدنه؛ پلار یې عبدالله او مور یې آمنه وه.', en: '570 CE (Year of the Elephant): born in Makkah to Abdullah and Aminah.', fa: '۵۷۰ میلادی (عام‌الفیل): تولد در مکه؛ پدر عبدالله و مادر آمنه.' },
      { ps: '۶۱۰ عیسوي: په غار حرا کې لومړۍ وحي (سورت العلق) په ۴۰ کلنۍ کې.', en: '610 CE: first revelation in Cave Hira (Surah Al-Alaq) at age 40.', fa: '۶۱۰ میلادی: نخستین وحی در غار حرا (سوره علق) در ۴۰ سالگی.' },
      { ps: '۶۲۲ عیسوي (۱ هجري): مدینې ته هجرت؛ د هجري کلیز پیل.', en: '622 CE (1 AH): migration (Hijrah) to Madinah; beginning of the Hijri calendar.', fa: '۶۲۲ میلادی (۱ هجری): هجرت به مدینه؛ آغاز تقویم هجری.' },
      { ps: '۲ هجري: د بدر غزا؛ روژه او د قبلې بدلون کعبې ته.', en: '2 AH: Battle of Badr; fasting prescribed and qibla changed to the Kaaba.', fa: '۲ هجری: غزوه بدر؛ فرض شدن روزه و تغییر قبله به کعبه.' },
      { ps: '۳ هجري: د احد غزا. ۵ هجري: د خندق غزا.', en: '3 AH: Battle of Uhud. 5 AH: Battle of the Trench (Khandaq).', fa: '۳ هجری: غزوه احد. ۵ هجری: غزوه خندق.' },
      { ps: '۶ هجري: د حدیبیې سوله. ۸ هجري: د مکې فتحه.', en: '6 AH: Treaty of Hudaybiyyah. 8 AH: Conquest of Makkah.', fa: '۶ هجری: صلح حدیبیه. ۸ هجری: فتح مکه.' },
      { ps: '۱۰ هجري: حجة الوداع او د عرفات خطبه. ۱۱ هجري: په مدینه کې وفات.', en: '10 AH: Farewell Hajj and sermon at Arafat. 11 AH: passed away in Madinah.', fa: '۱۰ هجری: حجةالوداع و خطبه عرفات. ۱۱ هجری: وفات در مدینه.' },
    ],
    reference: 'سيرة ابن هشام — الرحيق المختوم (صفي الرحمن المباركفوري)',
  },
  {
    id: 'prophets',
    title: { ps: 'په قرآن کې یاد شوي پیغمبران', ar: 'الأنبياء في القرآن', fa: 'پیامبران نام‌برده در قرآن', en: 'Prophets Mentioned in the Qur\'an' },
    intro: {
      ps: 'په قرآن کریم کې د ۲۵ پیغمبرانو نومونه په ښکاره ډول یاد شوي دي. موږ پر ټولو ایمان لرو: «د هغه له پیغمبرانو څخه د هېڅ یوه ترمنځ توپیر نه کوو» (البقره: ۲۸۵).',
      en: 'Twenty-five prophets are mentioned by name in the Qur\'an. We believe in all of them: "We make no distinction between any of His messengers" (Al-Baqarah 2:285).',
      fa: 'نام ۲۵ پیامبر به‌صراحت در قرآن آمده است. به همه ایمان داریم: «میان هیچ‌یک از پیامبرانش تفاوت نمی‌گذاریم» (بقره: ۲۸۵).',
    },
    steps: [
      { ps: 'آدم، ادریس، نوح، هود، صالح علیهم السلام', en: 'Adam, Idris, Nuh (Noah), Hud, Salih (peace be upon them)', fa: 'آدم، ادریس، نوح، هود، صالح علیهم السلام' },
      { ps: 'ابراهیم، لوط، اسماعیل، اسحاق، یعقوب علیهم السلام', en: 'Ibrahim (Abraham), Lut (Lot), Ismail, Ishaq (Isaac), Yaqub (Jacob)', fa: 'ابراهیم، لوط، اسماعیل، اسحاق، یعقوب علیهم السلام' },
      { ps: 'یوسف، شعیب، ایوب، ذوالکفل، موسی علیهم السلام', en: 'Yusuf (Joseph), Shuayb, Ayyub (Job), Dhul-Kifl, Musa (Moses)', fa: 'یوسف، شعیب، ایوب، ذوالکفل، موسی علیهم السلام' },
      { ps: 'هارون، داود، سلیمان، الیاس، الیسع علیهم السلام', en: 'Harun (Aaron), Dawud (David), Sulayman (Solomon), Ilyas (Elias), Al-Yasa (Elisha)', fa: 'هارون، داود، سلیمان، الیاس، الیسع علیهم السلام' },
      { ps: 'یونس، زکریا، یحیی، عیسی او محمد ﷺ — خاتم النبیین', en: 'Yunus (Jonah), Zakariyya, Yahya (John), Isa (Jesus) and Muhammad ﷺ, the Seal of the Prophets', fa: 'یونس، زکریا، یحیی، عیسی و محمد ﷺ — خاتم پیامبران' },
    ],
    reference: 'القرآن 2:285، 4:163-165، 6:83-86',
  },
];
