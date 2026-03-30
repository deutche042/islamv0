/**
 * Quran Database Loader - نظام تحميل قاعدة بيانات القرآن الجديدة
 * يحمّل البيانات من quran-database.json
 * يحتوي على جميع السور والآيات مع الترجمات والروايات الصوتية
 */

// المتغيرات العامة
let QURAN_DATABASE = null;
let QURAN_DB_LOADED = false;
let QURAN_DB_LOADING = false;

// فهرس سريع للبحث
let SURAH_INDEX = {};
let AYAH_INDEX = {};
let PAGE_INDEX = {};
let JUZ_INDEX = {};

/**
 * تحميل قاعدة البيانات
 */
async function loadQuranDatabase() {
    if (QURAN_DB_LOADED) return QURAN_DATABASE;
    if (QURAN_DB_LOADING) {
        return new Promise((resolve) => {
            const checkInterval = setInterval(() => {
                if (QURAN_DB_LOADED) {
                    clearInterval(checkInterval);
                    resolve(QURAN_DATABASE);
                }
            }, 100);
        });
    }
    
    QURAN_DB_LOADING = true;
    console.log('[QuranDB] Loading database...');
    
    try {
        const response = await fetch('/data/quran-database.json');
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        
        QURAN_DATABASE = await response.json();
        
        buildIndexes();
        
        QURAN_DB_LOADED = true;
        QURAN_DB_LOADING = false;
        
        console.log(`[QuranDB] Loaded ${QURAN_DATABASE.length} surahs`);
        
        cacheDatabaseLocally(QURAN_DATABASE);
        
        return QURAN_DATABASE;
    } catch (e) {
        console.error('[QuranDB] Failed to load:', e);
        QURAN_DB_LOADING = false;
        
        const cached = await loadCachedDatabase();
        if (cached) {
            QURAN_DATABASE = cached;
            buildIndexes();
            QURAN_DB_LOADED = true;
            return QURAN_DATABASE;
        }
        
        return null;
    }
}

/**
 * بناء فهارس للبحث السريع
 */
function buildIndexes() {
    if (!QURAN_DATABASE) return;
    
    SURAH_INDEX = {};
    QURAN_DATABASE.forEach(surah => {
        SURAH_INDEX[surah.number] = surah;
    });
    
    AYAH_INDEX = {};
    PAGE_INDEX = {};
    JUZ_INDEX = {};
    
    let globalAyahNumber = 0;
    
    QURAN_DATABASE.forEach(surah => {
        if (!surah.verses) return;
        
        surah.verses.forEach(verse => {
            globalAyahNumber++;
            
            const key = `${surah.number}:${verse.number}`;
            AYAH_INDEX[key] = {
                ...verse,
                surahNumber: surah.number,
                surahName: surah.name,
                globalNumber: globalAyahNumber
            };
            
            if (!PAGE_INDEX[verse.page]) {
                PAGE_INDEX[verse.page] = [];
            }
            PAGE_INDEX[verse.page].push({
                surah: surah.number,
                ayah: verse.number,
                text: verse.text.ar,
                surahName: surah.name.ar
            });
            
            if (!JUZ_INDEX[verse.juz]) {
                JUZ_INDEX[verse.juz] = [];
            }
            JUZ_INDEX[verse.juz].push({
                surah: surah.number,
                ayah: verse.number,
                text: verse.text.ar,
                page: verse.page,
                surahName: surah.name.ar
            });
        });
    });
    
    console.log(`[QuranDB] Indexes built: ${Object.keys(AYAH_INDEX).length} verses, ${Object.keys(PAGE_INDEX).length} pages, ${Object.keys(JUZ_INDEX).length} juz`);
}

/**
 * الحصول على سورة كاملة
 */
function getSurah(surahNumber) {
    if (!QURAN_DB_LOADED) {
        console.warn('[QuranDB] Database not loaded yet');
        return null;
    }
    return SURAH_INDEX[surahNumber] || null;
}

/**
 * الحصول على آية محددة
 */
function getAyah(surahNumber, ayahNumber) {
    if (!QURAN_DB_LOADED) return null;
    const key = `${surahNumber}:${ayahNumber}`;
    return AYAH_INDEX[key] || null;
}

/**
 * الحصول على آيات صفحة
 */
function getPageAyahsFromDB(pageNumber) {
    if (!QURAN_DB_LOADED) return [];
    return PAGE_INDEX[pageNumber] || [];
}

/**
 * الحصول على آيات جزء
 */
function getJuzAyahsFromDB(juzNumber) {
    if (!QURAN_DB_LOADED) return [];
    return JUZ_INDEX[juzNumber] || [];
}

/**
 * البحث في الآيات
 */
function searchInQuran(query, options = {}) {
    if (!QURAN_DB_LOADED || !query) return [];
    
    const results = [];
    const limit = options.limit || 50;
    const searchInArabic = options.arabic !== false;
    const searchInEnglish = options.english || false;
    
    query = query.toLowerCase().trim();
    
    for (const surah of QURAN_DATABASE) {
        if (!surah.verses) continue;
        
        for (const verse of surah.verses) {
            let found = false;
            
            if (searchInArabic && verse.text.ar.includes(query)) {
                found = true;
            } else if (searchInEnglish && verse.text.en && verse.text.en.toLowerCase().includes(query)) {
                found = true;
            }
            
            if (found) {
                results.push({
                    surah: surah.number,
                    surahName: surah.name.ar,
                    ayah: verse.number,
                    text: verse.text.ar,
                    translation: verse.text.en,
                    page: verse.page,
                    juz: verse.juz
                });
                
                if (results.length >= limit) {
                    return results;
                }
            }
        }
    }
    
    return results;
}

/**
 * الحصول على قائمة السور
 */
function getSurahList() {
    if (!QURAN_DB_LOADED) return [];
    
    return QURAN_DATABASE.map(surah => ({
        number: surah.number,
        name: surah.name.ar,
        englishName: surah.name.en,
        transliteration: surah.name.transliteration,
        versesCount: surah.verses_count,
        revelationPlace: surah.revelation_place.ar,
        wordsCount: surah.words__count,
        lettersCount: surah.letters__count
    }));
}

/**
 * الحصول على القراء المتاحين
 */
function getAvailableReciters() {
    if (!QURAN_DB_LOADED || !QURAN_DATABASE[0] || !QURAN_DATABASE[0].audio) {
        return [];
    }
    
    return QURAN_DATABASE[0].audio.map(audio => ({
        id: audio.id,
        name: audio.reciter.ar,
        englishName: audio.reciter.en,
        rewaya: audio.rewaya.ar,
        server: audio.server
    }));
}

/**
 * الحصول على رابط صوتي
 */
function getAudioUrl(surahNumber, reciterId) {
    if (!QURAN_DB_LOADED) return null;
    
    const surah = SURAH_INDEX[surahNumber];
    if (!surah || !surah.audio) return null;
    
    const audio = surah.audio.find(a => a.id === reciterId);
    if (!audio) return null;
    
    return audio.link;
}

/**
 * الحصول على رابط صوتي لآية محددة
 */
function getAyahAudioUrl(surahNumber, ayahNumber, reciterServer) {
    const surahStr = String(surahNumber).padStart(3, '0');
    const ayahStr = String(ayahNumber).padStart(3, '0');
    return `${reciterServer}/${surahStr}${ayahStr}.mp3`;
}

/**
 * إحصائيات قاعدة البيانات
 */
function getDatabaseStats() {
    if (!QURAN_DB_LOADED) return null;
    
    let totalVerses = 0;
    let totalWords = 0;
    let totalLetters = 0;
    
    QURAN_DATABASE.forEach(surah => {
        totalVerses += surah.verses_count || 0;
        totalWords += surah.words__count || 0;
        totalLetters += surah.letters__count || 0;
    });
    
    return {
        surahs: QURAN_DATABASE.length,
        verses: totalVerses,
        words: totalWords,
        letters: totalLetters,
        pages: Object.keys(PAGE_INDEX).length,
        juz: Object.keys(JUZ_INDEX).length,
        reciters: QURAN_DATABASE[0]?.audio?.length || 0
    };
}

/**
 * تخزين قاعدة البيانات محلياً في IndexedDB
 */
async function cacheDatabaseLocally(data) {
    try {
        if (!window.indexedDB) return;
        
        const DB_NAME = 'ZadMuslimQuranDB';
        const STORE_NAME = 'quranData';
        
        const request = indexedDB.open(DB_NAME, 1);
        
        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME);
            }
        };
        
        request.onsuccess = (event) => {
            const db = event.target.result;
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            store.put(data, 'fullDatabase');
            console.log('[QuranDB] Cached in IndexedDB');
        };
    } catch (e) {
        console.warn('[QuranDB] Could not cache:', e);
    }
}

/**
 * تحميل من IndexedDB
 */
async function loadCachedDatabase() {
    try {
        if (!window.indexedDB) return null;
        
        const DB_NAME = 'ZadMuslimQuranDB';
        const STORE_NAME = 'quranData';
        
        return new Promise((resolve) => {
            const request = indexedDB.open(DB_NAME, 1);
            
            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME);
                }
            };
            
            request.onsuccess = (event) => {
                try {
                    const db = event.target.result;
                    const tx = db.transaction(STORE_NAME, 'readonly');
                    const store = tx.objectStore(STORE_NAME);
                    const getRequest = store.get('fullDatabase');
                    
                    getRequest.onsuccess = () => {
                        if (getRequest.result) {
                            console.log('[QuranDB] Loaded from IndexedDB cache');
                        }
                        resolve(getRequest.result || null);
                    };
                    
                    getRequest.onerror = () => resolve(null);
                } catch (e) {
                    resolve(null);
                }
            };
            
            request.onerror = () => resolve(null);
        });
    } catch (e) {
        return null;
    }
}

/**
 * الحصول على معلومات السجدة
 */
function getSajdaInfo(surahNumber, ayahNumber) {
    const ayah = getAyah(surahNumber, ayahNumber);
    if (!ayah) return null;
    
    return ayah.sajda ? {
        isSajda: true,
        type: ayah.sajda === true ? 'تلاوة' : ayah.sajda
    } : null;
}

/**
 * الحصول على الآية التالية
 */
function getNextAyah(surahNumber, ayahNumber) {
    const currentSurah = getSurah(surahNumber);
    if (!currentSurah) return null;
    
    if (ayahNumber < currentSurah.verses_count) {
        return getAyah(surahNumber, ayahNumber + 1);
    }
    
    if (surahNumber < 114) {
        return getAyah(surahNumber + 1, 1);
    }
    
    return null;
}

/**
 * الحصول على الآية السابقة
 */
function getPreviousAyah(surahNumber, ayahNumber) {
    if (ayahNumber > 1) {
        return getAyah(surahNumber, ayahNumber - 1);
    }
    
    if (surahNumber > 1) {
        const prevSurah = getSurah(surahNumber - 1);
        if (prevSurah) {
            return getAyah(surahNumber - 1, prevSurah.verses_count);
        }
    }
    
    return null;
}

// تصدير الدوال
if (typeof window !== 'undefined') {
    window.loadQuranDatabase = loadQuranDatabase;
    window.getSurah = getSurah;
    window.getAyah = getAyah;
    window.getPageAyahsFromDB = getPageAyahsFromDB;
    window.getJuzAyahsFromDB = getJuzAyahsFromDB;
    window.searchInQuran = searchInQuran;
    window.getSurahList = getSurahList;
    window.getAvailableReciters = getAvailableReciters;
    window.getAudioUrl = getAudioUrl;
    window.getAyahAudioUrl = getAyahAudioUrl;
    window.getDatabaseStats = getDatabaseStats;
    window.getSajdaInfo = getSajdaInfo;
    window.getNextAyah = getNextAyah;
    window.getPreviousAyah = getPreviousAyah;
    
    Object.defineProperty(window, 'QURAN_DATABASE', {
        get: () => QURAN_DATABASE,
        enumerable: true
    });
    Object.defineProperty(window, 'QURAN_DB_LOADED', {
        get: () => QURAN_DB_LOADED,
        enumerable: true
    });
}

console.log('[QuranDB] Loader initialized');
