import React, { useState, useEffect } from 'react';
import { Search, Heart, Volume2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Emotion } from '../types';
import ReactGA from 'react-ga';

const EmotionsPage = () => {
  useEffect(() => {
    ReactGA.pageview(window.location.pathname);
  }, []);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion | null>(null);

  // Mock data for demonstration
  const emotions: Emotion[] = [
    {
      id: 1,
      name: 'Sadness',
      icon: '😢',
      quranVerses: [
        {
          id: 101,
          surah: 94,
          ayah: 6,
          text: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
          translation: 'Verily, with hardship comes ease.',
        },
        {
          id: 102,
          surah: 2,
          ayah: 286,
          text: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
          translation: 'Allah does not burden a soul beyond that it can bear.',
        },
      ],
      hadiths: [
        {
          id: 201,
          collection: 'bukhari',
          book: 'patience',
          number: '5640',
          text: 'ما يصيب المسلم من نصب ولا وصب ولا هم ولا حزن ولا أذى ولا غم حتى الشوكة يشاكها إلا كفر الله بها من خطاياه',
          translation: 'No fatigue, nor disease, nor sorrow, nor sadness, nor hurt, nor distress befalls a Muslim, even if it were the prick he receives from a thorn, but that Allah expiates some of his sins for that.',
          reference: 'Sahih al-Bukhari 5641',
        },
      ],
      advice: [
        'Remember that every hardship is temporary',
        'Increase in dhikr (remembrance of Allah)',
        'Perform salah with full concentration',
        'Reach out to family and friends for support',
        'Practice gratitude for the blessings you still have',
      ],
    },
    {
      id: 2,
      name: 'Anxiety',
      icon: '😰',
      quranVerses: [
        {
          id: 103,
          surah: 13,
          ayah: 28,
          text: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
          translation: 'Unquestionably, by the remembrance of Allah hearts are assured.',
        },
        {
          id: 104,
          surah: 3,
          ayah: 160,
          text: 'إِن يَنصُرْكُمُ اللَّهُ فَلَا غَالِبَ لَكُمْ ۖ وَإِن يَخْذُلْكُمْ فَمَن ذَا الَّذِي يَنصُرُكُم مِّن بَعْدِهِ ۗ وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ',
          translation: 'If Allah should aid you, no one can overcome you; but if He should forsake you, who is there that can aid you after Him? And upon Allah let the believers rely.',
        },
      ],
      hadiths: [
        {
          id: 202,
          collection: 'tirmidhi',
          book: 'faith',
          number: '2516',
          text: 'لو أنكم تتوكلون على الله حق توكله لرزقكم كما يرزق الطير تغدو خماصا وتروح بطانا',
          translation: 'If you were to rely upon Allah with the required reliance, then He would provide for you just as a bird is provided for, it goes out in the morning empty, and returns full.',
          reference: 'Jami` at-Tirmidhi 2344',
        },
      ],
      advice: [
        'Practice deep breathing exercises',
        'Recite Surah Al-Fatiha slowly and reflect on its meaning',
        'Make dua for peace and tranquility',
        'Limit exposure to stressful news and social media',
        'Establish a consistent routine of prayer and dhikr',
      ],
    },
    {
      id: 3,
      name: 'Gratitude',
      icon: '🙏',
      quranVerses: [
        {
          id: 105,
          surah: 14,
          ayah: 7,
          text: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
          translation: 'If you are grateful, I will surely increase you [in favor].',
        },
        {
          id: 106,
          surah: 55,
          ayah: 13,
          text: 'فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ',
          translation: 'So which of the favors of your Lord would you deny?',
        },
      ],
      hadiths: [
        {
          id: 203,
          collection: 'muslim',
          book: 'zuhd',
          number: '2999',
          text: 'عجبا لأمر المؤمن إن أمره كله خير وليس ذاك لأحد إلا للمؤمن إن أصابته سراء شكر فكان خيرا له وإن أصابته ضراء صبر فكان خيرا له',
          translation: 'How wonderful is the affair of the believer, for his affairs are all good, and this applies to no one but the believer. If something good happens to him, he is thankful for it and that is good for him. If something bad happens to him, he bears it with patience and that is good for him.',
          reference: 'Sahih Muslim 2999',
        },
      ],
      advice: [
        'Keep a daily gratitude journal',
        'Express thanks to Allah after every prayer',
        'Share your blessings with others through charity',
        'Reflect on the countless blessings in your life',
        'Thank people who have helped you',
      ],
    },
    {
      id: 4,
      name: 'Fear',
      icon: '😨',
      quranVerses: [
        {
          id: 107,
          surah: 33,
          ayah: 3,
          text: 'وَتَوَكَّلْ عَلَى اللَّهِ ۚ وَكَفَىٰ بِاللَّهِ وَكِيلًا',
          translation: 'And rely upon Allah; and sufficient is Allah as Disposer of affairs.',
        },
        {
          id: 108,
          surah: 3,
          ayah: 173,
          text: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
          translation: 'Sufficient for us is Allah, and [He is] the best Disposer of affairs.',
        },
      ],
      hadiths: [
        {
          id: 204,
          collection: 'bukhari',
          book: 'tawhid',
          number: '7405',
          text: 'أنا عند ظن عبدي بي، وأنا معه إذا ذكرني، فإن ذكرني في نفسه ذكرته في نفسي، وإن ذكرني في ملأ ذكرته في ملأ خير منهم',
          translation: 'I am as My servant thinks I am, and I am with him when he remembers Me. If he remembers Me in himself, I too remember him in Myself; and if he remembers Me in a group of people, I remember him in a group that is better than them.',
          reference: 'Sahih al-Bukhari 7405',
        },
      ],
      advice: [
        'Recite Ayatul Kursi for protection',
        'Remember that all events are by Allah\'s decree',
        'Seek knowledge about what you fear to reduce uncertainty',
        'Make dua for courage and strength',
        'Connect with supportive community members',
      ],
    },
    {
      id: 5,
      name: 'Loneliness',
      icon: '😔',
      quranVerses: [
        {
          id: 109,
          surah: 16,
          ayah: 128,
          text: 'إِنَّ اللَّهَ مَعَ الَّذِينَ اتَّقَوا وَّالَّذِينَ هُم مُّحْسِنُونَ',
          translation: 'Indeed, Allah is with those who fear Him and those who are doers of good.',
        },
        {
          id: 110,
          surah: 50,
          ayah: 16,
          text: 'وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ',
          translation: 'And We are closer to him than [his] jugular vein.',
        },
      ],
      hadiths: [
        {
          id: 205,
          collection: 'bukhari',
          book: 'adab',
          number: '6011',
          text: 'المؤمن للمؤمن كالبنيان يشد بعضه بعضا',
          translation: 'The believers in their mutual kindness, compassion and sympathy are just like one body. When one limb suffers, the whole body responds to it with wakefulness and fever.',
          reference: 'Sahih al-Bukhari 6011',
        },
      ],
      advice: [
        'Increase your attendance at the mosque',
        'Join Islamic study circles or community events',
        'Volunteer for charitable causes',
        'Reach out to family members or friends',
        'Remember that Allah is always with you',
      ],
    },
    {
      id: 6,
      name: 'Anger',
      icon: '😠',
      quranVerses: [
        {
          id: 111,
          surah: 3,
          ayah: 134,
          text: 'وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ ۗ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ',
          translation: 'Who restrain anger and who pardon the people - and Allah loves the doers of good.',
        },
      ],
      hadiths: [
        {
          id: 206,
          collection: 'bukhari',
          book: 'adab',
          number: '6116',
          text: 'ليس الشديد بالصرعة، إنما الشديد الذي يملك نفسه عند الغضب',
          translation: 'The strong is not the one who overcomes the people by his strength, but the strong is the one who controls himself while in anger.',
          reference: 'Sahih al-Bukhari 6114',
        },
      ],
      advice: [
        'Seek refuge in Allah from Shaitan',
        'If standing, sit down; if sitting, lie down',
        'Perform wudu when angry',
        'Practice deep breathing',
        'Remember the rewards of restraining anger',
      ],
    },
    {
      id: 7,
      name: 'Hope',
      icon: '🌟',
      quranVerses: [
        {
          id: 112,
          surah: 12,
          ayah: 87,
          text: 'وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ ۖ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ',
          translation: 'And never give up hope of Allah\'s mercy. Indeed, no one despairs of Allah\'s mercy except the disbelieving people.',
        },
        {
          id: 113,
          surah: 94,
          ayah: 5,
          text: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',
          translation: 'For indeed, with hardship [will be] ease.',
        }
      ],
      hadiths: [
        {
          id: 207,
          collection: 'tirmidhi',
          book: 'dua',
          number: '3573',
          text: 'الدعاء هو العبادة',
          translation: 'Supplication is worship.',
          reference: 'Jami` at-Tirmidhi 3573'
        }
      ],
      advice: [
        'Make dua with complete conviction',
        'Remember Allah\'s past favors',
        'Plan for the future while trusting in Allah',
        'Read success stories of prophets',
        'Help others to increase optimism'
      ]
    },
    {
      id: 8,
      name: 'Joy',
      icon: '😊',
      quranVerses: [
        {
          id: 114,
          surah: 93,
          ayah: 5,
          text: 'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ',
          translation: 'And your Lord is going to give you, and you will be satisfied.',
        }
      ],
      hadiths: [
        {
          id: 208,
          collection: 'muslim',
          book: 'virtue',
          number: '2747',
          text: 'التبسم في وجه أخيك صدقة',
          translation: 'Your smile for your brother is charity.',
          reference: 'Sahih Muslim 2747'
        }
      ],
      advice: [
        'Share your happiness with others',
        'Express gratitude through extra prayers',
        'Give charity in thankfulness',
        'Make dua for continued blessings',
        'Spread positivity in your community'
      ]
    },
    {
      id: 9,
      name: 'Regret',
      icon: '😔',
      quranVerses: [
        {
          id: 115,
          surah: 39,
          ayah: 53,
          text: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ',
          translation: 'Say, "O My servants who have transgressed against themselves, do not despair of the mercy of Allah."',
        }
      ],
      hadiths: [
        {
          id: 209,
          collection: 'ibn-majah',
          book: 'zuhd',
          number: '4250',
          text: 'التائب من الذنب كمن لا ذنب له',
          translation: 'The one who repents from sin is like one who has never sinned.',
          reference: 'Sunan Ibn Majah 4250'
        }
      ],
      advice: [
        'Make sincere tawbah (repentance)',
        'Learn from past mistakes',
        'Make amends where possible',
        'Increase in good deeds',
        'Plan for better future actions'
      ]
    },
    {
      id: 10,
      name: 'Confidence',
      icon: '💪',
      quranVerses: [
        {
          id: 116,
          surah: 3,
          ayah: 139,
          text: 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ',
          translation: 'Do not lose heart nor fall into despair! You are superior if you are true believers.',
        }
      ],
      hadiths: [
        {
          id: 210,
          collection: 'muslim',
          book: 'destiny',
          number: '2664',
          text: 'المؤمن القوي خير وأحب إلى الله من المؤمن الضعيف وفي كل خير',
          translation: 'The strong believer is better and more beloved to Allah than the weak believer, while there is good in both.',
          reference: 'Sahih Muslim 2664'
        }
      ],
      advice: [
        'Build skills and knowledge',
        'Trust in Allah\'s plan',
        'Maintain good physical health',
        'Associate with positive people',
        'Set and achieve small goals'
      ]
    },
    {
      id: 11,
      name: 'Jealousy',
      icon: '😤',
      quranVerses: [
        {
          id: 117,
          surah: 4,
          ayah: 32,
          text: 'وَلَا تَتَمَنَّوْا مَا فَضَّلَ اللَّهُ بِهِ بَعْضَكُمْ عَلَىٰ بَعْضٍ',
          translation: 'And do not wish for that by which Allah has made some of you exceed others.',
        },
        {
          id: 118,
          surah: 113,
          ayah: 5,
          text: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
          translation: 'And from the evil of an envier when he envies.',
        }
      ],
      hadiths: [
        {
          id: 211,
          collection: 'bukhari',
          book: 'manners',
          number: '5717',
          text: 'إِيَّاكُمْ وَالْحَسَدَ فَإِنَّ الْحَسَدَ يَأْكُلُ الْحَسَنَاتِ كَمَا تَأْكُلُ النَّارُ الْحَطَبَ',
          translation: 'Beware of jealousy, for jealousy devours good deeds just as fire devours wood.',
          reference: 'Sunan Abu Dawud 4903'
        }
      ],
      advice: [
        'Say "MashaAllah" when seeing blessings in others',
        'Make dua for those you feel jealous of',
        'Focus on your own blessings and be grateful',
        'Remember that Allah\'s wisdom in distribution is perfect',
        'Channel the energy into productive self-improvement'
      ]
    },
    {
      id: 12,
      name: 'Contentment',
      icon: '😌',
      quranVerses: [
        {
          id: 119,
          surah: 9,
          ayah: 59,
          text: 'وَقَالُوا حَسْبُنَا اللَّهُ سَيُؤْتِينَا اللَّهُ مِن فَضْلِهِ وَرَسُولُهُ إِنَّا إِلَى اللَّهِ رَاغِبُونَ',
          translation: 'And they say, "Sufficient for us is Allah; Allah will give us of His bounty, and so will His Messenger; indeed, we are desirous toward Allah."',
        }
      ],
      hadiths: [
        {
          id: 212,
          collection: 'tirmidhi',
          book: 'zuhd',
          number: '2346',
          text: 'قَدْ أَفْلَحَ مَنْ أَسْلَمَ وَرُزِقَ كَفَافًا وَقَنَّعَهُ اللَّهُ بِمَا آتَاهُ',
          translation: 'He has succeeded who embraces Islam, is provided with sufficient sustenance, and is content with what Allah has given him.',
          reference: 'Sahih Muslim 1054'
        }
      ],
      advice: [
        'Practice gratitude daily',
        'Focus on what you have rather than what you lack',
        'Compare yourself to those who have less in worldly matters',
        'Remember that true wealth is contentment of the heart',
        'Maintain a simple lifestyle'
      ]
    },
    {
      id: 13,
      name: 'Overwhelmed',
      icon: '😫',
      quranVerses: [
        {
          id: 120,
          surah: 94,
          ayah: 5,
          text: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',
          translation: 'For indeed, with hardship comes ease.',
        },
        {
          id: 121,
          surah: 2,
          ayah: 286,
          text: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
          translation: 'Allah does not burden a soul beyond that it can bear.',
        }
      ],
      hadiths: [
        {
          id: 213,
          collection: 'bukhari',
          book: 'deeds',
          number: '6464',
          text: 'سَدِّدُوا وَقَارِبُوا وَأَبْشِرُوا',
          translation: 'Do good deeds properly, sincerely and moderately, and rejoice.',
          reference: 'Sahih al-Bukhari 6464'
        }
      ],
      advice: [
        'Break tasks into smaller, manageable parts',
        'Take regular breaks for prayer and reflection',
        'Delegate responsibilities when possible',
        'Practice deep breathing exercises',
        'Make a structured daily schedule'
      ]
    },
    {
      id: 14,
      name: 'Motivation',
      icon: '🔥',
      quranVerses: [
        {
          id: 122,
          surah: 13,
          ayah: 11,
          text: 'إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ',
          translation: 'Indeed, Allah will not change the condition of a people until they change what is in themselves.',
        }
      ],
      hadiths: [
        {
          id: 214,
          collection: 'bukhari',
          book: 'knowledge',
          number: '71',
          text: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ',
          translation: 'Whoever takes a path seeking knowledge, Allah will make easy for him the path to Paradise.',
          reference: 'Sahih Muslim 2699'
        }
      ],
      advice: [
        'Set clear and achievable goals',
        'Start each task with Bismillah',
        'Visualize the rewards in both worlds',
        'Find an accountability partner',
        'Celebrate small victories'
      ]
    },
    {
      id: 15,
      name: 'Patience',
      icon: '🧘‍♂️',
      quranVerses: [
        {
          id: 123,
          surah: 2,
          ayah: 153,
          text: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
          translation: 'O you who believe, seek help through patience and prayer. Indeed, Allah is with the patient.',
        }
      ],
      hadiths: [
        {
          id: 215,
          collection: 'bukhari',
          book: 'patience',
          number: '1469',
          text: 'وَمَا أُعْطِيَ أَحَدٌ عَطَاءً خَيْرًا وَأَوْسَعَ مِنَ الصَّبْرِ',
          translation: 'Nobody is given a blessing better and more comprehensive than patience.',
          reference: 'Sahih al-Bukhari 1469'
        }
      ],
      advice: [
        'Remember the rewards of patience',
        'Study the lives of patient prophets',
        'Practice mindful breathing',
        'Avoid hasty decisions',
        'Focus on long-term benefits'
      ]
    }
  ];

  const filteredEmotions = emotions.filter(
    (emotion) =>
      searchQuery === '' || emotion.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
        How Do I Feel?
      </h1>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search emotions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-md border border-gray-300 py-3 pl-10 pr-4 text-lg focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          />
        </div>
      </div>

      {!selectedEmotion ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {filteredEmotions.map((emotion) => (
            <button
              key={emotion.id}
              onClick={() => setSelectedEmotion(emotion)}
              className="flex flex-col items-center rounded-lg border border-gray-200 p-6 text-center transition-colors hover:border-emerald-500 hover:bg-emerald-50 dark:border-gray-800 dark:hover:border-emerald-700 dark:hover:bg-emerald-900/20"
            >
              <span className="mb-2 text-4xl">{emotion.icon}</span>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                {emotion.name}
              </h3>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 dark:text-white">
              <span className="mr-2 text-3xl">{selectedEmotion.icon}</span>
              {selectedEmotion.name}
            </h2>
            <Button variant="outline" onClick={() => setSelectedEmotion(null)}>
              Back to All Emotions
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Quranic Guidance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {selectedEmotion.quranVerses.map((verse) => (
                    <div
                      key={verse.id}
                      className="border-b border-gray-200 pb-4 last:border-0 dark:border-gray-800"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className="rounded-md bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                          Surah {verse.surah}:{verse.ayah}
                        </span>
                        <button className="rounded-full p-1 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
                          <Volume2 size={16} />
                        </button>
                      </div>
                      <p className="mb-2 text-right font-arabic text-xl leading-loose text-gray-900 dark:text-white">
                        {verse.text}
                      </p>
                      <p className="text-gray-700 dark:text-gray-300">{verse.translation}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Prophetic Wisdom</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {selectedEmotion.hadiths.map((hadith) => (
                    <div
                      key={hadith.id}
                      className="border-b border-gray-200 pb-4 last:border-0 dark:border-gray-800"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className="rounded-md bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                          {hadith.reference}
                        </span>
                        <button className="rounded-full p-1 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
                          <Volume2 size={16} />
                        </button>
                      </div>
                      <p className="mb-2 text-right font-arabic text-xl leading-loose text-gray-900 dark:text-white">
                        {hadith.text}
                      </p>
                      <p className="text-gray-700 dark:text-gray-300">{hadith.translation}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Islamic Advice & Action Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {selectedEmotion.advice.map((advice, index) => (
                  <li
                    key={index}
                    className="rounded-md border border-gray-200 p-3 dark:border-gray-800"
                  >
                    <p className="text-gray-700 dark:text-gray-300">{advice}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default EmotionsPage;