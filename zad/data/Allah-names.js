/**
 * أسماء الله الحسنى - 99 Names of Allah
 * Complete list with Arabic, English, meaning, and virtues
 */

const ALLAH_NAMES = [
    {
        number: 1,
        arabic: "الله",
        transliteration: "Allah",
        meaning: "The Greatest Name",
        english: "Allah - The One and Only God",
        virtue: "The greatest name of Allah, when called upon by it, He answers",
        reference: "Quran 20:8"
    },
    {
        number: 2,
        arabic: "الرَّحْمَنُ",
        transliteration: "Ar-Rahman",
        meaning: "The Most Gracious",
        english: "The Entirely Merciful",
        virtue: "Allah's mercy encompasses all things in this world",
        reference: "Quran 17:110"
    },
    {
        number: 3,
        arabic: "الرَّحِيمُ",
        transliteration: "Ar-Rahim",
        meaning: "The Most Merciful",
        english: "The Especially Merciful",
        virtue: "Allah's special mercy for the believers in the Hereafter",
        reference: "Quran 2:163"
    },
    {
        number: 4,
        arabic: "الْمَلِكُ",
        transliteration: "Al-Malik",
        meaning: "The King",
        english: "The Sovereign Lord",
        virtue: "Allah is the true Owner and Ruler of all creation",
        reference: "Quran 20:114"
    },
    {
        number: 5,
        arabic: "الْقُدُّوسُ",
        transliteration: "Al-Quddus",
        meaning: "The Most Holy",
        english: "The Pure and Perfect One",
        virtue: "Allah is free from all imperfections",
        reference: "Quran 59:23"
    },
    {
        number: 6,
        arabic: "السَّلاَمُ",
        transliteration: "As-Salam",
        meaning: "The Source of Peace",
        english: "The Giver of Peace and Security",
        virtue: "Allah is free from any defect and grants peace",
        reference: "Quran 59:23"
    },
    {
        number: 7,
        arabic: "الْمُؤْمِنُ",
        transliteration: "Al-Mu'min",
        meaning: "The Granter of Security",
        english: "The Inspirer of Faith and Security",
        virtue: "Allah grants safety and security to His creation",
        reference: "Quran 59:23"
    },
    {
        number: 8,
        arabic: "الْمُهَيْمِنُ",
        transliteration: "Al-Muhaymin",
        meaning: "The Guardian",
        english: "The Protector and Overseer",
        virtue: "Allah watches over and protects all creation",
        reference: "Quran 59:23"
    },
    {
        number: 9,
        arabic: "الْعَزِيزُ",
        transliteration: "Al-Aziz",
        meaning: "The Almighty",
        english: "The All-Mighty",
        virtue: "Allah has all power and might, none can overcome Him",
        reference: "Quran 59:23"
    },
    {
        number: 10,
        arabic: "الْجَبَّارُ",
        transliteration: "Al-Jabbar",
        meaning: "The Compeller",
        english: "The Restorer and Repairer",
        virtue: "Allah compels all things according to His will and repairs the broken",
        reference: "Quran 59:23"
    },
    {
        number: 11,
        arabic: "الْمُتَكَبِّرُ",
        transliteration: "Al-Mutakabbir",
        meaning: "The Supreme",
        english: "The Possessor of Greatness",
        virtue: "Allah is above all imperfections and greatness belongs to Him alone",
        reference: "Quran 59:23"
    },
    {
        number: 12,
        arabic: "الْخَالِقُ",
        transliteration: "Al-Khaliq",
        meaning: "The Creator",
        english: "The Creator of all things",
        virtue: "Allah creates everything with perfect wisdom",
        reference: "Quran 59:24"
    },
    {
        number: 13,
        arabic: "الْبَارِئُ",
        transliteration: "Al-Bari",
        meaning: "The Evolver",
        english: "The Maker of Order",
        virtue: "Allah creates without any defects or imperfections",
        reference: "Quran 59:24"
    },
    {
        number: 14,
        arabic: "الْمُصَوِّرُ",
        transliteration: "Al-Musawwir",
        meaning: "The Fashioner",
        english: "The Shaper of Beauty",
        virtue: "Allah gives each creation its unique form",
        reference: "Quran 59:24"
    },
    {
        number: 15,
        arabic: "الْغَفَّارُ",
        transliteration: "Al-Ghaffar",
        meaning: "The All-Forgiving",
        english: "The Repeatedly Forgiving",
        virtue: "Allah continuously forgives those who repent",
        reference: "Quran 39:5"
    },
    {
        number: 16,
        arabic: "الْقَهَّارُ",
        transliteration: "Al-Qahhar",
        meaning: "The Subduer",
        english: "The All-Compelling",
        virtue: "All creation is subdued before Allah's power",
        reference: "Quran 39:4"
    },
    {
        number: 17,
        arabic: "الْوَهَّابُ",
        transliteration: "Al-Wahhab",
        meaning: "The Bestower",
        english: "The Giver of All",
        virtue: "Allah gives freely without expecting anything in return",
        reference: "Quran 38:9"
    },
    {
        number: 18,
        arabic: "الرَّزَّاقُ",
        transliteration: "Ar-Razzaq",
        meaning: "The Provider",
        english: "The Sustainer",
        virtue: "Allah provides for all creation",
        reference: "Quran 51:58"
    },
    {
        number: 19,
        arabic: "الْفَتَّاحُ",
        transliteration: "Al-Fattah",
        meaning: "The Opener",
        english: "The Granter of Success",
        virtue: "Allah opens all closed doors and grants victory",
        reference: "Quran 34:26"
    },
    {
        number: 20,
        arabic: "الْعَلِيمُ",
        transliteration: "Al-Alim",
        meaning: "The All-Knowing",
        english: "The Omniscient",
        virtue: "Allah knows all things, seen and unseen",
        reference: "Quran 34:2"
    },
    {
        number: 21,
        arabic: "الْقَابِضُ",
        transliteration: "Al-Qabid",
        meaning: "The Constrictor",
        english: "The Withholder",
        virtue: "Allah constricts and expands as He wills",
        reference: "Quran 2:245"
    },
    {
        number: 22,
        arabic: "الْبَاسِطُ",
        transliteration: "Al-Basit",
        meaning: "The Expander",
        english: "The Extender",
        virtue: "Allah expands His mercy and provision",
        reference: "Quran 2:245"
    },
    {
        number: 23,
        arabic: "الْخَافِضُ",
        transliteration: "Al-Khafid",
        meaning: "The Abaser",
        english: "The Reducer",
        virtue: "Allah humbles the proud and tyrants",
        reference: "Quran 56:3"
    },
    {
        number: 24,
        arabic: "الرَّافِعُ",
        transliteration: "Ar-Rafi",
        meaning: "The Exalter",
        english: "The Exalter",
        virtue: "Allah raises the believers in status",
        reference: "Quran 58:11"
    },
    {
        number: 25,
        arabic: "الْمُعِزُّ",
        transliteration: "Al-Mu'izz",
        meaning: "The Giver of Honor",
        english: "The Bestower of Honor",
        virtue: "Allah grants honor and dignity to whom He wills",
        reference: "Quran 3:26"
    },
    {
        number: 26,
        arabic: "الْمُذِلُّ",
        transliteration: "Al-Mudhill",
        meaning: "The Giver of Dishonor",
        english: "The Humiliator",
        virtue: "Allah humbles those who disobey Him",
        reference: "Quran 3:26"
    },
    {
        number: 27,
        arabic: "السَّمِيعُ",
        transliteration: "As-Sami",
        meaning: "The All-Hearing",
        english: "The Hearer of All",
        virtue: "Allah hears all sounds and prayers",
        reference: "Quran 42:11"
    },
    {
        number: 28,
        arabic: "الْبَصِيرُ",
        transliteration: "Al-Basir",
        meaning: "The All-Seeing",
        english: "The Seer of All",
        virtue: "Allah sees all things, nothing is hidden from Him",
        reference: "Quran 42:11"
    },
    {
        number: 29,
        arabic: "الْحَكَمُ",
        transliteration: "Al-Hakam",
        meaning: "The Judge",
        english: "The Arbitrator",
        virtue: "Allah is the ultimate Judge between His creation",
        reference: "Quran 22:69"
    },
    {
        number: 30,
        arabic: "الْعَدْلُ",
        transliteration: "Al-Adl",
        meaning: "The Just",
        english: "The Utterly Just",
        virtue: "Allah is perfectly just in all His judgments",
        reference: "Quran 6:115"
    },
    {
        number: 31,
        arabic: "اللَّطِيفُ",
        transliteration: "Al-Latif",
        meaning: "The Subtle One",
        english: "The Most Kind and Subtle",
        virtue: "Allah is kind and gracious in ways beyond comprehension",
        reference: "Quran 22:63"
    },
    {
        number: 32,
        arabic: "الْخَبِيرُ",
        transliteration: "Al-Khabir",
        meaning: "The All-Aware",
        english: "The All-Acquainted",
        virtue: "Allah has perfect knowledge of all realities",
        reference: "Quran 6:18"
    },
    {
        number: 33,
        arabic: "الْحَلِيمُ",
        transliteration: "Al-Halim",
        meaning: "The Forbearing",
        english: "The Most Forbearing",
        virtue: "Allah delays punishment despite having power to hasten it",
        reference: "Quran 2:235"
    },
    {
        number: 34,
        arabic: "الْعَظِيمُ",
        transliteration: "Al-Azim",
        meaning: "The Magnificent",
        english: "The Supreme Great One",
        virtue: "Allah's greatness is beyond human comprehension",
        reference: "Quran 2:255"
    },
    {
        number: 35,
        arabic: "الْغَفُورُ",
        transliteration: "Al-Ghafur",
        meaning: "The Forgiving",
        english: "The All-Forgiving",
        virtue: "Allah forgives sins of those who repent",
        reference: "Quran 39:53"
    },
    {
        number: 36,
        arabic: "الشَّكُورُ",
        transliteration: "Ash-Shakur",
        meaning: "The Appreciative",
        english: "The Most Appreciative",
        virtue: "Allah rewards even the smallest good deed",
        reference: "Quran 35:30"
    },
    {
        number: 37,
        arabic: "الْعَلِيُّ",
        transliteration: "Al-Ali",
        meaning: "The Most High",
        english: "The Sublimely High",
        virtue: "Allah is above all creation in status and essence",
        reference: "Quran 42:4"
    },
    {
        number: 38,
        arabic: "الْكَبِيرُ",
        transliteration: "Al-Kabir",
        meaning: "The Most Great",
        english: "The Greatest",
        virtue: "Allah is greater than anything we can imagine",
        reference: "Quran 13:9"
    },
    {
        number: 39,
        arabic: "الْحَفِيظُ",
        transliteration: "Al-Hafiz",
        meaning: "The Preserver",
        english: "The Preserving Guardian",
        virtue: "Allah protects and preserves all creation",
        reference: "Quran 11:57"
    },
    {
        number: 40,
        arabic: "الْمُقِيتُ",
        transliteration: "Al-Muqit",
        meaning: "The Sustainer",
        english: "The Nourisher",
        virtue: "Allah provides sustenance to all creation",
        reference: "Quran 4:85"
    },
    {
        number: 41,
        arabic: "الْحَسِيبُ",
        transliteration: "Al-Hasib",
        meaning: "The Reckoner",
        english: "The Sufficient Accountant",
        virtue: "Allah is sufficient as a reckoner and will judge all",
        reference: "Quran 4:6"
    },
    {
        number: 42,
        arabic: "الْجَلِيلُ",
        transliteration: "Al-Jalil",
        meaning: "The Majestic",
        english: "The Most Majestic",
        virtue: "Allah is deserving of all honor and glory",
        reference: "Quran 55:27"
    },
    {
        number: 43,
        arabic: "الْكَرِيمُ",
        transliteration: "Al-Karim",
        meaning: "The Most Generous",
        english: "The Most Generous",
        virtue: "Allah's generosity knows no bounds",
        reference: "Quran 82:6"
    },
    {
        number: 44,
        arabic: "الرَّقِيبُ",
        transliteration: "Ar-Raqib",
        meaning: "The Watchful",
        english: "The Watchful Guardian",
        virtue: "Allah constantly watches over all creation",
        reference: "Quran 4:1"
    },
    {
        number: 45,
        arabic: "الْمُجِيبُ",
        transliteration: "Al-Mujib",
        meaning: "The Responsive",
        english: "The Answerer of Prayer",
        virtue: "Allah responds to those who call upon Him",
        reference: "Quran 11:61"
    },
    {
        number: 46,
        arabic: "الْوَاسِعُ",
        transliteration: "Al-Wasi",
        meaning: "The All-Encompassing",
        english: "The Boundless",
        virtue: "Allah's knowledge, mercy, and provision encompass all",
        reference: "Quran 2:268"
    },
    {
        number: 47,
        arabic: "الْحَكِيمُ",
        transliteration: "Al-Hakim",
        meaning: "The All-Wise",
        english: "The Most Wise",
        virtue: "Allah's wisdom is perfect in all His actions",
        reference: "Quran 31:27"
    },
    {
        number: 48,
        arabic: "الْوَدُودُ",
        transliteration: "Al-Wadud",
        meaning: "The Most Loving",
        english: "The Most Affectionate",
        virtue: "Allah loves His believing servants",
        reference: "Quran 11:90"
    },
    {
        number: 49,
        arabic: "الْمَجِيدُ",
        transliteration: "Al-Majid",
        meaning: "The Most Glorious",
        english: "The All-Glorious",
        virtue: "Allah is full of glory and majesty",
        reference: "Quran 11:73"
    },
    {
        number: 50,
        arabic: "الْبَاعِثُ",
        transliteration: "Al-Ba'ith",
        meaning: "The Resurrector",
        english: "The Raiser of the Dead",
        virtue: "Allah will resurrect all creation for judgment",
        reference: "Quran 22:7"
    },
    {
        number: 51,
        arabic: "الشَّهِيدُ",
        transliteration: "Ash-Shahid",
        meaning: "The Witness",
        english: "The All-Witnessing",
        virtue: "Allah witnesses all things and nothing escapes Him",
        reference: "Quran 41:53"
    },
    {
        number: 52,
        arabic: "الْحَقُّ",
        transliteration: "Al-Haqq",
        meaning: "The Truth",
        english: "The Eternal Truth",
        virtue: "Allah is the ultimate reality and truth",
        reference: "Quran 22:6"
    },
    {
        number: 53,
        arabic: "الْوَكِيلُ",
        transliteration: "Al-Wakil",
        meaning: "The Trustee",
        english: "The Disposer of Affairs",
        virtue: "Allah is the best disposer of all affairs",
        reference: "Quran 3:173"
    },
    {
        number: 54,
        arabic: "الْقَوِيُّ",
        transliteration: "Al-Qawiyy",
        meaning: "The All-Strong",
        english: "The Possessor of All Strength",
        virtue: "Allah's strength is perfect and unlimited",
        reference: "Quran 42:19"
    },
    {
        number: 55,
        arabic: "الْمَتِينُ",
        transliteration: "Al-Matin",
        meaning: "The Firm",
        english: "The Forceful",
        virtue: "Allah's power is firm and unshakeable",
        reference: "Quran 51:58"
    },
    {
        number: 56,
        arabic: "الْوَلِيُّ",
        transliteration: "Al-Wali",
        meaning: "The Protecting Friend",
        english: "The Guardian and Helper",
        virtue: "Allah is the protector and helper of the believers",
        reference: "Quran 42:28"
    },
    {
        number: 57,
        arabic: "الْحَمِيدُ",
        transliteration: "Al-Hamid",
        meaning: "The Praiseworthy",
        english: "The All-Praiseworthy",
        virtue: "Allah is deserving of all praise",
        reference: "Quran 31:12"
    },
    {
        number: 58,
        arabic: "الْمُحْصِي",
        transliteration: "Al-Muhsi",
        meaning: "The Counter",
        english: "The All-Enumerating",
        virtue: "Allah has counted and recorded all things",
        reference: "Quran 72:28"
    },
    {
        number: 59,
        arabic: "الْمُبْدِئُ",
        transliteration: "Al-Mubdi",
        meaning: "The Originator",
        english: "The Producer",
        virtue: "Allah originated all creation from nothing",
        reference: "Quran 10:34"
    },
    {
        number: 60,
        arabic: "الْمُعِيدُ",
        transliteration: "Al-Mu'id",
        meaning: "The Restorer",
        english: "The Restorer to Life",
        virtue: "Allah will restore all creation after death",
        reference: "Quran 10:34"
    },
    {
        number: 61,
        arabic: "الْمُحْيِي",
        transliteration: "Al-Muhyi",
        meaning: "The Giver of Life",
        english: "The Giver of Life",
        virtue: "Allah gives life to whom He wills",
        reference: "Quran 30:50"
    },
    {
        number: 62,
        arabic: "الْمُمِيتُ",
        transliteration: "Al-Mumit",
        meaning: "The Taker of Life",
        english: "The Causer of Death",
        virtue: "Allah causes death to whom He wills",
        reference: "Quran 3:156"
    },
    {
        number: 63,
        arabic: "الْحَيُّ",
        transliteration: "Al-Hayy",
        meaning: "The Ever-Living",
        english: "The Ever-Living",
        virtue: "Allah lives forever without beginning or end",
        reference: "Quran 2:255"
    },
    {
        number: 64,
        arabic: "الْقَيُّومُ",
        transliteration: "Al-Qayyum",
        meaning: "The Self-Subsisting",
        english: "The Self-Existing",
        virtue: "Allah depends on nothing while all depends on Him",
        reference: "Quran 2:255"
    },
    {
        number: 65,
        arabic: "الْوَاجِدُ",
        transliteration: "Al-Wajid",
        meaning: "The Finder",
        english: "The Perceiver",
        virtue: "Allah finds and knows all things",
        reference: "Quran 38:44"
    },
    {
        number: 66,
        arabic: "الْمَاجِدُ",
        transliteration: "Al-Majid",
        meaning: "The Noble",
        english: "The Illustrious",
        virtue: "Allah is noble and illustrious",
        reference: "Quran 85:15"
    },
    {
        number: 67,
        arabic: "الْوَاحِدُ",
        transliteration: "Al-Wahid",
        meaning: "The One",
        english: "The Unique One",
        virtue: "Allah is One without partner or equal",
        reference: "Quran 13:16"
    },
    {
        number: 68,
        arabic: "الصَّمَدُ",
        transliteration: "As-Samad",
        meaning: "The Eternal",
        english: "The Self-Sufficient Master",
        virtue: "All creation turns to Allah for their needs",
        reference: "Quran 112:2"
    },
    {
        number: 69,
        arabic: "الْقَادِرُ",
        transliteration: "Al-Qadir",
        meaning: "The Able",
        english: "The All-Powerful",
        virtue: "Allah has power over all things",
        reference: "Quran 6:65"
    },
    {
        number: 70,
        arabic: "الْمُقْتَدِرُ",
        transliteration: "Al-Muqtadir",
        meaning: "The Dominant",
        english: "The Creator of All Power",
        virtue: "Allah has absolute power and control",
        reference: "Quran 18:45"
    },
    {
        number: 71,
        arabic: "الْمُقَدِّمُ",
        transliteration: "Al-Muqaddim",
        meaning: "The Expediter",
        english: "The Promoter",
        virtue: "Allah advances whom He wills",
        reference: "Quran 17:34"
    },
    {
        number: 72,
        arabic: "الْمُؤَخِّرُ",
        transliteration: "Al-Mu'akhkhir",
        meaning: "The Delayer",
        english: "The Retarder",
        virtue: "Allah delays whom He wills",
        reference: "Quran 71:4"
    },
    {
        number: 73,
        arabic: "الأَوَّلُ",
        transliteration: "Al-Awwal",
        meaning: "The First",
        english: "The Eternal First",
        virtue: "Allah existed before all creation",
        reference: "Quran 57:3"
    },
    {
        number: 74,
        arabic: "الآخِرُ",
        transliteration: "Al-Akhir",
        meaning: "The Last",
        english: "The Eternal Last",
        virtue: "Allah remains after all creation perishes",
        reference: "Quran 57:3"
    },
    {
        number: 75,
        arabic: "الظَّاهِرُ",
        transliteration: "Az-Zahir",
        meaning: "The Manifest",
        english: "The Outer",
        virtue: "Allah's signs are manifest throughout creation",
        reference: "Quran 57:3"
    },
    {
        number: 76,
        arabic: "الْبَاطِنُ",
        transliteration: "Al-Batin",
        meaning: "The Hidden",
        english: "The Inner",
        virtue: "Allah is closer to us than our jugular vein",
        reference: "Quran 57:3"
    },
    {
        number: 77,
        arabic: "الْوَالِي",
        transliteration: "Al-Wali",
        meaning: "The Governor",
        english: "The Protecting Associate",
        virtue: "Allah is the governor and protector of all",
        reference: "Quran 13:11"
    },
    {
        number: 78,
        arabic: "الْمُتَعَالِي",
        transliteration: "Al-Muta'ali",
        meaning: "The Most Exalted",
        english: "The Supreme Exalted",
        virtue: "Allah is exalted above all creation",
        reference: "Quran 13:9"
    },
    {
        number: 79,
        arabic: "الْبَرُّ",
        transliteration: "Al-Barr",
        meaning: "The Source of Goodness",
        english: "The Most Kind and Righteous",
        virtue: "Allah is the source of all goodness",
        reference: "Quran 52:28"
    },
    {
        number: 80,
        arabic: "التَّوَّابُ",
        transliteration: "At-Tawwab",
        meaning: "The Acceptor of Repentance",
        english: "The Oft-Returning",
        virtue: "Allah continuously accepts repentance",
        reference: "Quran 2:128"
    },
    {
        number: 81,
        arabic: "الْمُنْتَقِمُ",
        transliteration: "Al-Muntaqim",
        meaning: "The Avenger",
        english: "The Retaliator",
        virtue: "Allah takes revenge on the oppressors",
        reference: "Quran 32:22"
    },
    {
        number: 82,
        arabic: "الْعَفُوُّ",
        transliteration: "Al-Afuw",
        meaning: "The Pardoner",
        english: "The Effacer of Sins",
        virtue: "Allah pardons and forgives sins completely",
        reference: "Quran 4:149"
    },
    {
        number: 83,
        arabic: "الرَّؤُوفُ",
        transliteration: "Ar-Ra'uf",
        meaning: "The Compassionate",
        english: "The Most Compassionate",
        virtue: "Allah is full of kindness and compassion",
        reference: "Quran 9:117"
    },
    {
        number: 84,
        arabic: "مَالِكُ الْمُلْكِ",
        transliteration: "Malik-ul-Mulk",
        meaning: "The Owner of Sovereignty",
        english: "The Master of All Sovereignty",
        virtue: "Allah owns all dominion and kingdom",
        reference: "Quran 3:26"
    },
    {
        number: 85,
        arabic: "ذُو الْجَلاَلِ وَالإِكْرَامِ",
        transliteration: "Dhul-Jalali wal-Ikram",
        meaning: "The Lord of Majesty and Generosity",
        english: "The Possessor of Majesty and Honor",
        virtue: "Allah possesses all majesty and honor",
        reference: "Quran 55:27"
    },
    {
        number: 86,
        arabic: "الْمُقْسِطُ",
        transliteration: "Al-Muqsit",
        meaning: "The Equitable",
        english: "The Just Judge",
        virtue: "Allah judges with perfect justice",
        reference: "Quran 3:18"
    },
    {
        number: 87,
        arabic: "الْجَامِعُ",
        transliteration: "Al-Jami",
        meaning: "The Gatherer",
        english: "The Unifier",
        virtue: "Allah will gather all creation on Judgment Day",
        reference: "Quran 3:9"
    },
    {
        number: 88,
        arabic: "الْغَنِيُّ",
        transliteration: "Al-Ghani",
        meaning: "The Self-Sufficient",
        english: "The Rich",
        virtue: "Allah is free from all needs",
        reference: "Quran 39:7"
    },
    {
        number: 89,
        arabic: "الْمُغْنِي",
        transliteration: "Al-Mughni",
        meaning: "The Enricher",
        english: "The Bestower of Riches",
        virtue: "Allah enriches whom He wills",
        reference: "Quran 9:28"
    },
    {
        number: 90,
        arabic: "الْمَانِعُ",
        transliteration: "Al-Mani",
        meaning: "The Preventer",
        english: "The Withholder of Harm",
        virtue: "Allah prevents harm from whom He wills",
        reference: "Quran 67:21"
    },
    {
        number: 91,
        arabic: "الضَّارُّ",
        transliteration: "Ad-Darr",
        meaning: "The Creator of Harm",
        english: "The Distresser",
        virtue: "Allah creates harm and benefit as He wills",
        reference: "Quran 6:17"
    },
    {
        number: 92,
        arabic: "النَّافِعُ",
        transliteration: "An-Nafi",
        meaning: "The Creator of Good",
        english: "The Propitious",
        virtue: "Allah creates benefit for whom He wills",
        reference: "Quran 30:37"
    },
    {
        number: 93,
        arabic: "النُّورُ",
        transliteration: "An-Nur",
        meaning: "The Light",
        english: "The Divine Light",
        virtue: "Allah is the light of the heavens and earth",
        reference: "Quran 24:35"
    },
    {
        number: 94,
        arabic: "الْهَادِي",
        transliteration: "Al-Hadi",
        meaning: "The Guide",
        english: "The Guide to the Right Path",
        virtue: "Allah guides whom He wills to the straight path",
        reference: "Quran 25:31"
    },
    {
        number: 95,
        arabic: "الْبَدِيعُ",
        transliteration: "Al-Badi",
        meaning: "The Incomparable",
        english: "The Originator",
        virtue: "Allah created the heavens and earth without precedent",
        reference: "Quran 2:117"
    },
    {
        number: 96,
        arabic: "الْبَاقِي",
        transliteration: "Al-Baqi",
        meaning: "The Everlasting",
        english: "The Ever-Enduring",
        virtue: "Allah remains forever without end",
        reference: "Quran 55:27"
    },
    {
        number: 97,
        arabic: "الْوَارِثُ",
        transliteration: "Al-Warith",
        meaning: "The Inheritor",
        english: "The Ultimate Heir",
        virtue: "Allah will inherit the earth and all upon it",
        reference: "Quran 15:23"
    },
    {
        number: 98,
        arabic: "الرَّشِيدُ",
        transliteration: "Ar-Rashid",
        meaning: "The Guide to the Right Path",
        english: "The Most Righteous",
        virtue: "Allah guides to the right path",
        reference: "Quran 2:256"
    },
    {
        number: 99,
        arabic: "الصَّبُورُ",
        transliteration: "As-Sabur",
        meaning: "The Patient",
        english: "The Most Patient",
        virtue: "Allah is patient despite having power to punish immediately",
        reference: "Quran 2:153"
    }
];

// Helper functions
function getAllahNames() {
    return ALLAH_NAMES;
}

function getNameByNumber(number) {
    return ALLAH_NAMES.find(name => name.number === number) || null;
}

function searchNames(query) {
    const lowerQuery = query.toLowerCase();
    return ALLAH_NAMES.filter(name => 
        name.arabic.includes(query) ||
        name.transliteration.toLowerCase().includes(lowerQuery) ||
        name.meaning.toLowerCase().includes(lowerQuery) ||
        name.english.toLowerCase().includes(lowerQuery)
    );
}

function getRandomName() {
    const randomIndex = Math.floor(Math.random() * ALLAH_NAMES.length);
    return ALLAH_NAMES[randomIndex];
}

function getNamesByVirtue(virtue) {
    return ALLAH_NAMES.filter(name => name.virtue.toLowerCase().includes(virtue.toLowerCase()));
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ALLAH_NAMES,
        getAllahNames,
        getNameByNumber,
        searchNames,
        getRandomName,
        getNamesByVirtue
    };
}
