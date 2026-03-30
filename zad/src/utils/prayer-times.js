/**
 * Prayer Times Calculation Utilities
 * حساب أوقات الصلاة
 */

/**
 * Calculate prayer times for a given location and date
 * @param {number} latitude - Location latitude
 * @param {number} longitude - Location longitude
 * @param {Date} date - Date for calculation
 * @param {Object} params - Calculation parameters
 * @returns {Object} Prayer times
 */
export function calculatePrayerTimes(latitude, longitude, date, params = {}) {
  const {
    method = 5, // Muslim World League
    asrMethod = 1, // Standard Shafi
    highLatitudeRule = 1, // Middle of the Night
  } = params;

  // Get Julian date
  const jd = getJulianDate(date);
  
  // Calculate sun position
  const sunPosition = calculateSunPosition(jd);
  
  // Calculate prayer times
  const times = {
    fajr: calculateFajr(latitude, sunPosition.declination, method),
    sunrise: calculateSunrise(latitude, sunPosition.declination),
    dhuhr: calculateDhuhr(longitude, sunPosition.equationOfTime),
    asr: calculateAsr(latitude, sunPosition.declination, asrMethod),
    maghrib: calculateMaghrib(latitude, sunPosition.declination),
    isha: calculateIsha(latitude, sunPosition.declination, method),
  };
  
  return times;
}

/**
 * Get Julian Date from Gregorian date
 */
function getJulianDate(date) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
  if (month <= 2) {
    year -= 1;
    month += 12;
  }
  
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  
  return Math.floor(365.25 * (year + 4716)) + 
         Math.floor(30.6001 * (month + 1)) + 
         day + B - 1524.5;
}

/**
 * Calculate sun position for a given Julian date
 */
function calculateSunPosition(jd) {
  const D = jd - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * D);
  const q = fixAngle(280.459 + 0.98564736 * D);
  const L = fixAngle(q + 1.915 * Math.sin(g * Math.PI / 180) + 
                     0.020 * Math.sin(2 * g * Math.PI / 180));
  
  const e = 23.439 - 0.00000036 * D;
  const RA = Math.atan2(Math.cos(e * Math.PI / 180) * Math.sin(L * Math.PI / 180), 
                        Math.cos(L * Math.PI / 180)) * 180 / Math.PI;
  
  const declination = Math.asin(Math.sin(e * Math.PI / 180) * 
                                Math.sin(L * Math.PI / 180)) * 180 / Math.PI;
  
  const eqOfTime = (q - RA) * 4; // in minutes
  
  return {
    declination,
    equationOfTime: eqOfTime,
  };
}

/**
 * Calculate Fajr time
 */
function calculateFajr(lat, declination, method) {
  const angle = getFajrAngle(method);
  const t = calculateTime(lat, declination, angle);
  
  if (t === null) return null;
  
  return 5 + t; // Fajr is before sunrise
}

/**
 * Calculate Sunrise time
 */
function calculateSunrise(lat, declination) {
  const t = calculateTime(lat, declination, 0.833);
  
  if (t === null) return null;
  
  return 6 + t;
}

/**
 * Calculate Dhuhr time
 */
function calculateDhuhr(longitude, eqOfTime) {
  return 12 - longitude / 15 - eqOfTime / 60;
}

/**
 * Calculate Asr time
 */
function calculateAsr(lat, declination, method) {
  const factor = method === 1 ? 1 : 2; // Shafi: 1, Hanafi: 2
  const t = calculateAsrTime(lat, declination, factor);
  
  if (t === null) return null;
  
  return 12 + t;
}

/**
 * Calculate Maghrib time
 */
function calculateMaghrib(lat, declination) {
  const t = calculateTime(lat, declination, 0.833);
  
  if (t === null) return null;
  
  return 18 - t;
}

/**
 * Calculate Isha time
 */
function calculateIsha(lat, declination, method) {
  const angle = getIshaAngle(method);
  const t = calculateTime(lat, declination, angle);
  
  if (t === null) return null;
  
  return 18 + t;
}

/**
 * Calculate time for a given angle
 */
function calculateTime(lat, declination, angle) {
  const latRad = lat * Math.PI / 180;
  const decRad = declination * Math.PI / 180;
  const angleRad = angle * Math.PI / 180;
  
  const cosHourAngle = (Math.sin(angleRad) - Math.sin(latRad) * Math.sin(decRad)) / 
                       (Math.cos(latRad) * Math.cos(decRad));
  
  if (cosHourAngle > 1 || cosHourAngle < -1) {
    return null; // Sun doesn't reach this angle
  }
  
  const hourAngle = Math.acos(cosHourAngle) * 180 / Math.PI;
  return hourAngle / 15;
}

/**
 * Calculate Asr time specifically
 */
function calculateAsrTime(lat, declination, factor) {
  const latRad = lat * Math.PI / 180;
  const decRad = declination * Math.PI / 180;
  
  const angle = Math.atan(1 / (factor + Math.tan(Math.abs(latRad - decRad))));
  return calculateTime(lat, declination, angle * 180 / Math.PI);
}

/**
 * Get Fajr angle based on calculation method
 */
function getFajrAngle(method) {
  const angles = {
    1: 18, // Muslim World League
    2: 15, // Egyptian General Authority of Survey
    3: 18, // University of Islamic Sciences, Karachi
    4: 18, // Umm al-Qura University, Makkah
    5: 18, // The Muslim World League (Standard)
    6: 20, // Institute of Geophysics, University of Tehran
    7: 19.5, // ISNA, North America
    8: 18, // Kuwait
    9: 18.2, // Qatar
    10: 18, // Singapore
    11: 18, // Diyanet, Turkey
    12: 18, // Russia
  };
  return angles[method] || 18;
}

/**
 * Get Isha angle based on calculation method
 */
function getIshaAngle(method) {
  const angles = {
    1: 17, // Muslim World League
    2: 17.5, // Egyptian General Authority of Survey
    3: 18, // University of Islamic Sciences, Karachi
    4: 90, // Umm al-Qura University, Makkah (90 min after Maghrib)
    5: 17, // The Muslim World League (Standard)
    6: 17.5, // Institute of Geophysics, University of Tehran
    7: 15, // ISNA, North America
    8: 17.5, // Kuwait
    9: 18, // Qatar
    10: 18, // Singapore
    11: 17, // Diyanet, Turkey
    12: 16, // Russia
  };
  return angles[method] || 17;
}

/**
 * Fix angle to be within 0-360 degrees
 */
function fixAngle(angle) {
  angle = angle % 360;
  if (angle < 0) angle += 360;
  return angle;
}

/**
 * Format time to 12-hour format with Arabic AM/PM
 */
export function formatTimeTo12HourDecimal(hours) {
  if (hours === null || hours === undefined || isNaN(hours)) {
    return '--:--';
  }
  
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  
  const displayHours = h % 12 || 12;
  const ampm = h >= 12 ? 'م' : 'ص';
  
  return `${displayHours}:${m.toString().padStart(2, '0')} ${ampm}`;
}

/**
 * Format time to 24-hour format
 */
export function formatTimeTo24Hour(hours) {
  if (hours === null || hours === undefined || isNaN(hours)) {
    return '--:--';
  }
  
  const h = Math.floor(hours) % 24;
  const m = Math.round((hours - h) * 60);
  
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
}

/**
 * Get next prayer time
 */
export function getNextPrayer(prayerTimes, currentTime = new Date()) {
  const currentMinutes = currentTime.getHours() * 60 + currentTime.getMinutes();
  
  const prayers = [
    { name: 'الفجر', nameEn: 'Fajr', time: prayerTimes.fajr },
    { name: 'الشروق', nameEn: 'Sunrise', time: prayerTimes.sunrise },
    { name: 'الظهر', nameEn: 'Dhuhr', time: prayerTimes.dhuhr },
    { name: 'العصر', nameEn: 'Asr', time: prayerTimes.asr },
    { name: 'المغرب', nameEn: 'Maghrib', time: prayerTimes.maghrib },
    { name: 'العشاء', nameEn: 'Isha', time: prayerTimes.isha },
  ];
  
  for (const prayer of prayers) {
    if (prayer.time === null) continue;
    
    const prayerMinutes = Math.floor(prayer.time) * 60 + 
                         Math.round((prayer.time - Math.floor(prayer.time)) * 60);
    
    if (prayerMinutes > currentMinutes) {
      return {
        ...prayer,
        minutesUntil: prayerMinutes - currentMinutes,
      };
    }
  }
  
  // If all prayers have passed, return Fajr for tomorrow
  return {
    ...prayers[0],
    minutesUntil: (24 * 60 - currentMinutes) + 
                  (Math.floor(prayers[0].time) * 60 + 
                   Math.round((prayers[0].time - Math.floor(prayers[0].time)) * 60)),
  };
}

/**
 * Calculate Qibla direction
 */
export function calculateQiblaDirection(latitude, longitude) {
  const makkahLat = 21.4225;
  const makkahLng = 39.8262;
  
  const latRad = latitude * Math.PI / 180;
  const lngRad = longitude * Math.PI / 180;
  const makkahLatRad = makkahLat * Math.PI / 180;
  const makkahLngRad = makkahLng * Math.PI / 180;
  
  const deltaLng = makkahLngRad - lngRad;
  
  const y = Math.sin(deltaLng) * Math.cos(makkahLatRad);
  const x = Math.cos(latRad) * Math.sin(makkahLatRad) -
            Math.sin(latRad) * Math.cos(makkahLatRad) * Math.cos(deltaLng);
  
  let qibla = Math.atan2(y, x) * 180 / Math.PI;
  
  if (qibla < 0) {
    qibla += 360;
  }
  
  return qibla;
}

/**
 * Default prayer time calculation methods
 */
export const CALCULATION_METHODS = {
  MWL: { id: 1, name: 'رابطة العالم الإسلامي', fajr: 18, isha: 17 },
  Egyptian: { id: 2, name: 'الهيئة المصرية العامة للمساحة', fajr: 19.5, isha: 17.5 },
  Karachi: { id: 3, name: 'جامعة العلوم الإسلامية كراتشي', fajr: 18, isha: 18 },
  Makkah: { id: 4, name: 'أم القرى', fajr: 18.5, isha: 90 },
  Standard: { id: 5, name: 'المعيار القياسي', fajr: 18, isha: 17 },
  Tehran: { id: 6, name: 'معهد الجيوفيزياء طهران', fajr: 17.7, isha: 14 },
  ISNA: { id: 7, name: 'الجمعية الإسلامية لأمريكا الشمالية', fajr: 15, isha: 15 },
  Kuwait: { id: 8, name: 'الكويت', fajr: 18, isha: 17.5 },
  Qatar: { id: 9, name: 'قطر', fajr: 18, isha: 18 },
  Singapore: { id: 10, name: 'سنغافورة', fajr: 20, isha: 18 },
  Diyanet: { id: 11, name: 'الرئاسة التركية للشؤون الدينية', fajr: 18, isha: 17 },
  Russia: { id: 12, name: 'روسيا', fajr: 16, isha: 16 },
};

/**
 * Asr calculation methods
 */
export const ASR_METHODS = {
  Shafi: { id: 1, name: 'الشافعي والمالكي والحنابلة' },
  Hanafi: { id: 2, name: 'أبو حنيفة' },
};
