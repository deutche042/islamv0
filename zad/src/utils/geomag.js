/**
 * Magnetic Declination Calculator
 * Calculates the difference between magnetic north and true north
 * Uses World Magnetic Model (WMM) simplified algorithm
 */

const WMM_COEFFICIENTS = {
  g10: -29404.5,
  g11: -1450.0,
  h11: 4652.5,
  g12: -2446.0,
  h12: -295.0,
  g13: 124.0,
  h13: 82.5,
};

/**
 * Calculate magnetic declination for a given location and date
 * Simplified spherical harmonic model
 * @param {number} lat - Latitude in degrees
 * @param {number} lng - Longitude in degrees
 * @param {Date} date - Date for calculation (defaults to now)
 * @returns {number} Declination in degrees (positive = East, negative = West)
 */
export function calculateDeclination(lat, lng, date = new Date()) {
  const rLat = (lat * Math.PI) / 180;
  const rLng = (lng * Math.PI) / 180;

  const year = date.getFullYear();
  const dayOfYear = getDayOfYear(date);
  const decimalYear = year + (dayOfYear - 1) / 365;

  const t = decimalYear - 2020;

  const g10 = WMM_COEFFICIENTS.g10 + t * 6.0;
  const g11 = WMM_COEFFICIENTS.g11 + t * 3.0;
  const h11 = WMM_COEFFICIENTS.h11 + t * -7.0;
  const g12 = WMM_COEFFICIENTS.g12 + t * 1.0;
  const h12 = WMM_COEFFICIENTS.h12 + t * -5.0;

  const a = 6378137;
  const r = 6371000;
  const c = a / r;

  const P10 = Math.sin(rLat);
  const P11 = Math.cos(rLat);
  const P20 = 0.5 * (3 * Math.pow(Math.sin(rLat), 2) - 1);
  const P21 = 3 * Math.sin(rLat) * Math.cos(rLat);

  const rB =
    Math.pow(c, 2) *
    (g10 * P10 +
      g11 * P11 * Math.cos(rLng) +
      h11 * P11 * Math.sin(rLng) +
      g12 * P20 +
      (g12 * P21 * Math.cos(rLng)) / 2 +
      (h12 * P21 * Math.sin(rLng)) / 2);

  const B = (Math.atan2(rB, Math.sqrt(1 - rB * rB)) * 180) / Math.PI;

  const sinLat = Math.sin(rLat);
  const cosLat = Math.cos(rLat);
  const sinLng = Math.sin(rLng);
  const cosLng = Math.cos(rLng);

  const X = g11 * cosLng * cosLat + h11 * sinLng * cosLat - g10 * sinLat;
  const Y = -g11 * sinLng + h11 * cosLng;

  let declination = (Math.atan2(Y, X) * 180) / Math.PI;

  return Math.round(declination * 10) / 10;
}

/**
 * Apply declination correction to compass heading
 * @param {number} heading - Raw compass heading
 * @param {number} declination - Magnetic declination
 * @returns {number} Corrected heading (true north)
 */
export function applyDeclination(heading, declination) {
  let corrected = heading + declination;
  corrected = ((corrected + 180) % 360) - 180;
  return Math.round(corrected * 10) / 10;
}

/**
 * Get day of year
 */
function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

/**
 * Get accuracy level description
 * @param {number} accuracy - GPS accuracy in meters
 * @returns {object} Level info
 */
export function getAccuracyLevel(accuracy) {
  if (accuracy <= 10) {
    return { level: "excellent", label: "ممتازة", color: "#31A24C" };
  } else if (accuracy <= 25) {
    return { level: "good", label: "جيدة", color: "#0D4F3C" };
  } else if (accuracy <= 50) {
    return { level: "moderate", label: "متوسطة", color: "#C5A028" };
  } else if (accuracy <= 100) {
    return { level: "low", label: "منخفضة", color: "#E67E22" };
  } else {
    return { level: "poor", label: "ضعيفة", color: "#E41E3F" };
  }
}

/**
 * Get compass quality description based on sensor data
 * @param {number} alpha - Device orientation alpha
 * @param {number} beta - Device orientation beta
 * @param {number} gamma - Device orientation gamma
 * @returns {object} Quality info
 */
export function getCompassQuality(alpha, beta, gamma) {
  if (alpha === null || alpha === undefined) {
    return { quality: "unavailable", label: "غير متوفر", canUse: false };
  }

  const magneticIntensity = Math.sqrt(Math.pow(beta, 2) + Math.pow(gamma, 2));

  if (magneticIntensity > 20 && magneticIntensity < 70) {
    return { quality: "good", label: "جيدة", canUse: true };
  } else if (magneticIntensity > 10 && magneticIntensity < 80) {
    return { quality: "moderate", label: "متوسطة", canUse: true };
  } else {
    return { quality: "poor", label: "ضعيفة", canUse: false };
  }
}

export default {
  calculateDeclination,
  applyDeclination,
  getAccuracyLevel,
  getCompassQuality,
};
