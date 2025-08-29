import React, { useEffect } from 'react';
import ReactGA from 'react-ga';

const DuasPage = () => {
  useEffect(() => {
    ReactGA.pageview(window.location.pathname);
  }, []);

  const duasList = [
    {
      id: 1,
      arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
      translation: "Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
      reference: "Quran 2:201"
    },
    {
      id: 2,
      arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
      translation: "My Lord, expand for me my breast [with assurance] and ease for me my task.",
      reference: "Quran 20:25-26"
    },
    {
      id: 3,
      arabic: "رَبِّ زِدْنِي عِلْمًا",
      translation: "My Lord, increase me in knowledge.",
      reference: "Quran 20:114"
    },
    {
      id: 4,
      arabic: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ",
      translation: "Our Lord, let not our hearts deviate after You have guided us and grant us from Yourself mercy. Indeed, You are the Bestower.",
      reference: "Quran 3:8"
    },
    {
      id: 5,
      arabic: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ",
      translation: "My Lord, make me an establisher of prayer, and [many] from my descendants. Our Lord, and accept my supplication.",
      reference: "Quran 14:40"
    },
    {
      id: 6,
      arabic: "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
      translation: "Our Lord, forgive me and my parents and the believers the Day the account is established.",
      reference: "Quran 14:41"
    },
    {
      id: 7,
      arabic: "رَبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَعُوذُ بِكَ رَبِّ أَن يَحْضُرُونِ",
      translation: "My Lord, I seek refuge in You from the incitements of the devils, and I seek refuge in You, my Lord, lest they be present with me.",
      reference: "Quran 23:97-98"
    },
    {
      id: 8,
      arabic: "رَبَّنَا آمَنَّا فَاغْفِرْ لَنَا وَارْحَمْنَا وَأَنتَ خَيْرُ الرَّاحِمِينَ",
      translation: "Our Lord, we have believed, so forgive us and have mercy upon us, and You are the best of the merciful.",
      reference: "Quran 23:109"
    },
    {
      id: 9,
      arabic: "رَبِّ اغْفِرْ وَارْحَمْ وَأَنتَ خَيْرُ الرَّاحِمِينَ",
      translation: "My Lord, forgive and have mercy, and You are the best of the merciful.",
      reference: "Quran 23:118"
    },
    {
      id: 10,
      arabic: "رَبَّنَا اصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ ۖ إِنَّ عَذَابَهَا كَانَ غَرَامًا",
      translation: "Our Lord, avert from us the punishment of Hell. Indeed, its punishment is ever adhering.",
      reference: "Quran 25:65"
    },
    {
      id: 11,
      arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
      translation: "Our Lord, grant us from among our wives and offspring comfort to our eyes and make us an example for the righteous.",
      reference: "Quran 25:74"
    },
    {
      id: 12,
      arabic: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ",
      translation: "My Lord, enable me to be grateful for Your favor which You have bestowed upon me and upon my parents.",
      reference: "Quran 27:19"
    },
    {
      id: 13,
      arabic: "لَا إِلَهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
      translation: "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.",
      reference: "Quran 21:87"
    },
    {
      id: 14,
      arabic: "رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ",
      translation: "My Lord, do not leave me alone [with no heir], while You are the best of inheritors.",
      reference: "Quran 21:89"
    },
    {
      id: 15,
      arabic: "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
      translation: "Our Lord, pour upon us patience and plant firmly our feet and give us victory over the disbelieving people.",
      reference: "Quran 2:250"
    },
    {
      id: 16,
      arabic: "رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا",
      translation: "Our Lord, do not impose blame upon us if we have forgotten or erred.",
      reference: "Quran 2:286"
    },
    {
      id: 17,
      arabic: "حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
      translation: "Sufficient for me is Allah; there is no deity except Him. On Him I have relied, and He is the Lord of the Great Throne.",
      reference: "Quran 9:129"
    },
    {
      id: 18,
      arabic: "رَبِّ إِنِّي أَعُوذُ بِكَ أَنْ أَسْأَلَكَ مَا لَيْسَ لِي بِهِ عِلْمٌ",
      translation: "My Lord, I seek refuge in You from asking that of which I have no knowledge.",
      reference: "Quran 11:47"
    },
    {
      id: 19,
      arabic: "رَبِّ اجْعَلْ هَٰذَا الْبَلَدَ آمِنًا وَاجْنُبْنِي وَبَنِيَّ أَن نَّعْبُدَ الْأَصْنَامَ",
      translation: "My Lord, make this city secure and keep me and my sons away from worshipping idols.",
      reference: "Quran 14:35"
    },
    {
      id: 20,
      arabic: "رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ",
      translation: "Our Lord, accept [this] from us. Indeed, You are the Hearing, the Knowing.",
      reference: "Quran 2:127"
    },
    {
      id: 21,
      arabic: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ",
      translation: "My Lord, make me an establisher of prayer, and [many] from my descendants. Our Lord, and accept my supplication.",
      reference: "Quran 14:40"
    },
    {
      id: 22,
      arabic: "رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ",
      translation: "My Lord, grant me [a child] from among the righteous.",
      reference: "Quran 37:100"
    },
    {
      id: 23,
      arabic: "رَّبِّ زِدْنِي عِلْمًا",
      translation: "My Lord, increase me in knowledge.",
      reference: "Quran 20:114"
    },
    {
      id: 24,
      arabic: "رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
      translation: "Our Lord, forgive us our sins and the excess in our affairs and plant firmly our feet and give us victory over the disbelieving people.",
      reference: "Quran 3:147"
    },
    {
      id: 25,
      arabic: "رَبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ وَاجْعَل لِّي مِن لَّدُنكَ سُلْطَانًا نَّصِيرًا",
      translation: "My Lord, cause me to enter a sound entrance and to exit a sound exit and grant me from Yourself a supporting authority.",
      reference: "Quran 17:80"
    },
    {
      id: 26,
      arabic: "رَبَّنَا لَا تَجْعَلْنَا فِتْنَةً لِّلْقَوْمِ الظَّالِمِينَ وَنَجِّنَا بِرَحْمَتِكَ مِنَ الْقَوْمِ الْكَافِرِينَ",
      translation: "Our Lord, make us not [objects of] torment for the wrongdoing people and save us by Your mercy from the disbelieving people.",
      reference: "Quran 10:85-86"
    },
    {
      id: 27,
      arabic: "رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي",
      translation: "My Lord, indeed I have wronged myself, so forgive me.",
      reference: "Quran 28:16"
    },
    {
      id: 28,
      arabic: "رَبَّنَا آمَنَّا فَاكْتُبْنَا مَعَ الشَّاهِدِينَ",
      translation: "Our Lord, we have believed, so register us among the witnesses.",
      reference: "Quran 5:83"
    },
    {
      id: 29,
      arabic: "رَبَّنَا عَلَيْكَ تَوَكَّلْنَا وَإِلَيْكَ أَنَبْنَا وَإِلَيْكَ الْمَصِيرُ",
      translation: "Our Lord, upon You we have relied, and to You we have returned, and to You is the destination.",
      reference: "Quran 60:4"
    },
    {
      id: 30,
      arabic: "رَبِّ نَجِّنِي مِنَ الْقَوْمِ الظَّالِمِينَ",
      translation: "My Lord, save me from the wrongdoing people.",
      reference: "Quran 28:21"
    }
  ];

 
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        Duas & Azkar
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {duasList.map((dua) => (
          <div 
            key={dua.id} 
            className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
          >
            <p className="text-right text-xl mb-4 font-arabic">{dua.arabic}</p>
            <p className="text-gray-600 dark:text-gray-300 mb-2">{dua.translation}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{dua.reference}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DuasPage; 