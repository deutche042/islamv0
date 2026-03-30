/**
 * التقويم الهجري مع المناسبات الإسلامية
 * Hijri Calendar with Islamic Events
 */

// أسماء الشهور الهجرية
const hijriMonths = [
    'محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني',
    'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان',
    'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
];

// أسماء الأيام
const dayNames = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const dayNamesShort = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];

// المناسبات الإسلامية
const islamicEvents = {
    // محرم
    '1-1': { name: 'رأس السنة الهجرية', icon: '🎊', type: 'holiday', desc: 'بداية العام الهجري الجديد' },
    '10-1': { name: 'يوم عاشوراء', icon: '📿', type: 'fast', desc: 'يوم صيام مستحب، نجاة موسى عليه السلام من فرعون' },
    
    // صفر
    '1-2': { name: 'يوم التاسوعاء', icon: '📿', type: 'fast', desc: 'يوم صيام مستحب قبل عاشوراء' },
    
    // ربيع الأول
    '12-3': { name: 'المولد النبوي الشريف', icon: '🌙', type: 'holiday', desc: 'مولد سيدنا محمد ﷺ' },
    
    // ربيع الثاني
    // لا توجد مناسبات رئيسية
    
    // جمادى الأولى
    // لا توجد مناسبات رئيسية
    
    // جمادى الآخرة
    // لا توجد مناسبات رئيسية
    
    // رجب
    '1-7': { name: 'رجب - الشهر الحرام', icon: '🕌', type: 'sacred', desc: 'أحد الأشهر الحرم، شهر الإسراء والمعراج' },
    '27-7': { name: 'الإسراء والمعراج', icon: '✨', type: 'holiday', desc: 'رحلة الإسراء والمعراج للنبي ﷺ' },
    '15-7': { name: 'ليلة الرغائب', icon: '🤲', type: 'night', desc: 'ليلة مباركة للصلاة والدعاء' },
    
    // شعبان
    '1-8': { name: 'شعبان - شهر القرآن', icon: '📖', type: 'info', desc: 'شهر подготовки لرمضان' },
    '15-8': { name: 'ليلة النصف من شعبان', icon: '🌙', type: 'night', desc: 'ليلة مباركة، تُرفع الأعمال إلى الله' },
    
    // رمضان
    '1-9': { name: 'بداية شهر رمضان', icon: '🌙', type: 'fast', desc: 'شهر الصيام والقرآن والرحمة' },
    '17-9': { name: 'غزوة بدر الكبرى', icon: '⚔️', type: 'history', desc: 'أول معركة في الإسلام، 17 رمضان سنة 2 هـ' },
    '21-9': { name: 'ليلة القدر - على الأرجح', icon: '⭐', type: 'night', desc: 'ليلة خير من ألف شهر، تُقدر في الوتر من العشر الأواخر' },
    '23-9': { name: 'ليلة القدر - على الأرجح', icon: '⭐', type: 'night', desc: 'ليلة خير من ألف شهر، تُقدر في الوتر من العشر الأواخر' },
    '25-9': { name: 'ليلة القدر - على الأرجح', icon: '⭐', type: 'night', desc: 'ليلة خير من ألف شهر، تُقدر في الوتر من العشر الأواخر' },
    '27-9': { name: 'ليلة القدر - الأرجح', icon: '⭐', type: 'night', desc: 'ليلة خير من ألف شهر، الليلة الأرجح عند كثير من العلماء' },
    '29-9': { name: 'ليلة القدر - على الأرجح', icon: '⭐', type: 'night', desc: 'ليلة خير من ألف شهر، تُقدر في الوتر من العشر الأواخر' },
    
    // شوال
    '1-10': { name: 'عيد الفطر المبارك', icon: '🎉', type: 'eid', desc: 'عيد الفطر المبارك، يوم الفرح والسرور' },
    '2-10': { name: 'أيام التشريق - 2', icon: '🎉', type: 'eid', desc: 'أيام عيد الفطر' },
    '3-10': { name: 'أيام التشريق - 3', icon: '🎉', type: 'eid', desc: 'أيام عيد الفطر' },
    '6-10': { name: 'صيام ست من شوال', icon: '📿', type: 'fast', desc: 'من صام رمضان ثم أتبعه ستاً من شوال كان كصيام الدهر' },
    
    // ذو القعدة
    '1-11': { name: 'ذو القعدة - الشهر الحرام', icon: '🕌', type: 'sacred', desc: 'أحد الأشهر الحرم' },
    
    // ذو الحجة
    '1-12': { name: 'ذو الحجة - الشهر الحرام', icon: '🕌', type: 'sacred', desc: 'أحد الأشهر الحرم، شهر الحج' },
    '8-12': { name: 'يوم التروية', icon: '🕋', type: 'hajj', desc: 'اليوم الثامن من ذي الحجة، بداية مناسك الحج' },
    '9-12': { name: 'يوم عرفة', icon: '🕋', type: 'hajj', desc: 'أفضل أيام السنة، يوم الوقوف بعرفة' },
    '10-12': { name: 'عيد الأضحى المبارك', icon: '🐏', type: 'eid', desc: 'عيد الأضحى المبارك، يوم النحر' },
    '11-12': { name: 'أيام التشريق - 1', icon: '🐏', type: 'eid', desc: 'أيام التشريق، أيام الأكل والشكر' },
    '12-12': { name: 'أيام التشريق - 2', icon: '🐏', type: 'eid', desc: 'أيام التشريق' },
    '13-12': { name: 'أيام التشريق - 3', icon: '🐏', type: 'eid', desc: 'آخر أيام التشريق' },
};

// أنواع المناسبات وألوانها
const eventTypes = {
    holiday: { color: '#C5A028', bg: 'rgba(197,160,40,0.15)', name: 'مناسبة' },
    eid: { color: '#31A24C', bg: 'rgba(49,162,76,0.15)', name: 'عيد' },
    fast: { color: '#0D4F3C', bg: 'rgba(13,79,60,0.1)', name: 'صيام' },
    night: { color: '#6B4BA8', bg: 'rgba(107,75,168,0.15)', name: 'ليلة مباركة' },
    sacred: { color: '#1A7A5A', bg: 'rgba(26,122,90,0.1)', name: 'شهر حرام' },
    hajj: { color: '#E8C84A', bg: 'rgba(232,200,74,0.15)', name: 'حج' },
    history: { color: '#8B6914', bg: 'rgba(139,105,20,0.15)', name: 'تاريخية' },
    info: { color: '#65676B', bg: 'rgba(101,103,107,0.1)', name: 'معلومات' }
};

/**
 * تحويل التاريخ الميلادي إلى هجري
 * @param {Date} date - التاريخ الميلادي
 * @returns {Object} التاريخ الهجري {year, month, day}
 */
function gregorianToHijri(date) {
    const jd = gregorianToJD(date.getFullYear(), date.getMonth() + 1, date.getDate());
    return jdToHijri(jd);
}

/**
 * تحويل التاريخ الهجري إلى ميلادي
 * @param {number} year - السنة الهجرية
 * @param {number} month - الشهر الهجري
 * @param {number} day - اليوم
 * @returns {Date} التاريخ الميلادي
 */
function hijriToGregorian(year, month, day) {
    const jd = hijriToJD(year, month, day);
    return jdToGregorian(jd);
}

// دوال مساعدة للتحويل
function gregorianToJD(year, month, day) {
    if (month <= 2) {
        year -= 1;
        month += 12;
    }
    const A = Math.floor(year / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
}

function jdToGregorian(jd) {
    const Z = Math.floor(jd + 0.5);
    const A = Math.floor((Z - 1867216.25) / 36524.25);
    const B = Z + 1 + A - Math.floor(A / 4);
    const C = B + 1524;
    const D = Math.floor((C - 122.1) / 365.25);
    const E = Math.floor(365.25 * D);
    const F = Math.floor((C - E) / 30.6001);
    
    const day = C - E - Math.floor(30.6001 * F);
    const month = F - (F > 13 ? 13 : 1);
    const year = D - (month > 2 ? 4716 : 4715);
    
    return new Date(year, month - 1, day);
}

function hijriToJD(year, month, day) {
    return day + Math.ceil(29.5 * (month - 1)) + (year - 1) * 354 + Math.floor((3 + 11 * year) / 30) + 1948439.5 - 1;
}

function jdToHijri(jd) {
    const l = Math.floor(jd - 1948439.5) + 10632;
    const n = Math.floor((l - 1) / 10631);
    const l2 = l - 10631 * n + 354;
    const j = Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) + Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
    const l3 = l2 - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    const month = Math.floor((24 * l3) / 709);
    const day = l3 - Math.floor((709 * month) / 24);
    const year = 30 * n + j - 30;
    
    return { year, month, day };
}

/**
 * الحصول على طول الشهر الهجري
 * @param {number} year - السنة الهجرية
 * @param {number} month - الشهر الهجري
 * @returns {number} عدد أيام الشهر (29 أو 30)
 */
function getHijriMonthLength(year, month) {
    // حساب تقريبي - في الواقع يُحدد برؤية الهلال
    const monthLengths = [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29];
    // تعديل للسنة الكبيسة
    const isLeap = (year * 11 + 14) % 30 < 11;
    if (month === 12 && isLeap) return 30;
    return monthLengths[month - 1];
}

/**
 * الحصول على المناسبة ليوم معين
 * @param {number} day - اليوم
 * @param {number} month - الشهر
 * @returns {Object|null} المناسبة أو null
 */
function getEvent(day, month) {
    const key = `${day}-${month}`;
    return islamicEvents[key] || null;
}

/**
 * الحصول على مناسبات الشهر
 * @param {number} month - الشهر الهجري
 * @returns {Array} قائمة المناسبات
 */
function getMonthEvents(month) {
    const events = [];
    for (let day = 1; day <= 30; day++) {
        const event = getEvent(day, month);
        if (event) {
            events.push({ day, ...event });
        }
    }
    return events;
}

/**
 * الحصول على التقويم الهجري لشهر معين
 * @param {number} year - السنة الهجرية
 * @param {number} month - الشهر الهجري
 * @returns {Array} مصفوفة أيام الشهر
 */
function getHijriCalendar(year, month) {
    const daysInMonth = getHijriMonthLength(year, month);
    const calendar = [];
    
    // تحديد أول يوم في الشهر
    const firstDayJD = hijriToJD(year, month, 1);
    const firstDayGregorian = jdToGregorian(firstDayJD);
    let firstDayOfWeek = firstDayGregorian.getDay(); // 0 = الأحد
    
    // تعديل ليبدأ من السبت (نهاية الأسبوع العربي)
    firstDayOfWeek = (firstDayOfWeek + 1) % 7; // الآن 0 = السبت
    
    // إضافة الأيام الفارغة في البداية
    for (let i = 0; i < firstDayOfWeek; i++) {
        calendar.push({ empty: true });
    }
    
    // إضافة أيام الشهر
    for (let day = 1; day <= daysInMonth; day++) {
        const event = getEvent(day, month);
        calendar.push({
            day,
            event,
            isToday: isTodayHijri(year, month, day)
        });
    }
    
    return calendar;
}

/**
 * التحقق إذا كان اليوم هو اليوم الحالي
 */
function isTodayHijri(year, month, day) {
    const today = gregorianToHijri(new Date());
    return today.year === year && today.month === month && today.day === day;
}

/**
 * الحصول على التاريخ الهجري الحالي
 * @returns {Object} {year, month, day, monthName, dayName, event}
 */
function getCurrentHijriDate() {
    const today = gregorianToHijri(new Date());
    const event = getEvent(today.day, today.month);
    const gregorian = new Date();
    
    return {
        ...today,
        monthName: hijriMonths[today.month - 1],
        dayName: dayNames[gregorian.getDay()],
        event
    };
}

/**
 * الحصول على التاريخ الهجري منسق
 * @returns {string} التاريخ منسق بالعربية
 */
function getFormattedHijriDate() {
    const hijri = getCurrentHijriDate();
    return `${hijri.day} ${hijri.monthName} ${hijri.year} هـ`;
}

/**
 * الحصول على المناسبة القادمة
 * @returns {Object|null} المناسبة القادمة مع الأيام المتبقية
 */
function getUpcomingEvent() {
    const today = gregorianToHijri(new Date());
    let currentYear = today.year;
    let currentMonth = today.month;
    let currentDay = today.day;
    
    // البحث عن المناسبة القادمة
    for (let m = 0; m < 12; m++) {
        const searchMonth = ((currentMonth - 1 + m) % 12) + 1;
        const searchYear = currentYear + Math.floor((currentMonth - 1 + m) / 12);
        
        const events = getMonthEvents(searchMonth);
        for (const event of events) {
            const startDay = (m === 0) ? currentDay + 1 : 1;
            if (event.day >= startDay || m > 0) {
                // حساب الأيام المتبقية
                let daysRemaining = 0;
                if (m === 0) {
                    daysRemaining = event.day - currentDay;
                } else {
                    // حساب الأيام من الآن حتى المناسبة
                    daysRemaining = (m * 29.5) + (event.day - currentDay);
                }
                
                return {
                    ...event,
                    month: searchMonth,
                    year: searchYear,
                    monthName: hijriMonths[searchMonth - 1],
                    daysRemaining: Math.max(0, Math.round(daysRemaining))
                };
            }
        }
    }
    
    return null;
}

/**
 * تنسيق التاريخ الهجري للعرض
 * @param {number} day - اليوم
 * @param {number} month - الشهر
 * @param {number} year - السنة
 * @returns {string} التاريخ منسق
 */
function formatHijriDate(day, month, year) {
    return `${day} ${hijriMonths[month - 1]} ${year} هـ`;
}

/**
 * تصدير الدوال
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        hijriMonths,
        dayNames,
        dayNamesShort,
        islamicEvents,
        eventTypes,
        gregorianToHijri,
        hijriToGregorian,
        getHijriMonthLength,
        getEvent,
        getMonthEvents,
        getHijriCalendar,
        getCurrentHijriDate,
        getFormattedHijriDate,
        getUpcomingEvent,
        formatHijriDate
    };
}
