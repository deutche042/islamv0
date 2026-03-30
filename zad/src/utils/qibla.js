/**
 * Accurate Qibla Direction Calculator
 * Uses the correct spherical geometry formula
 * Source: Islamic Society of North America (ISNA)
 */

const MAKKAH = {
  lat: 21.4225,
  lng: 39.8262,
  name: "مكة المكرمة",
};

/**
 * Calculate Qibla direction from any location
 * Uses the correct formula: atan2(sin(Δλ)·cos(φ₂), cos(φ₁)·sin(φ₂) - sin(φ₁)·cos(φ₂)·cos(Δλ))
 * @param {number} lat - Current latitude in degrees
 * @param {number} lng - Current longitude in degrees
 * @returns {number} Qibla direction in degrees (0-360, where 0=North)
 */
export function calculateQibla(lat, lng) {
  const φ1 = (lat * Math.PI) / 180;
  const φ2 = (MAKKAH.lat * Math.PI) / 180;
  const Δλ = ((MAKKAH.lng - lng) * Math.PI) / 180;

  const x = Math.sin(Δλ) * Math.cos(φ2);
  const y =
    Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);

  let bearing = (Math.atan2(x, y) * 180) / Math.PI;
  bearing = (bearing + 360) % 360;

  return Math.round(bearing * 10) / 10;
}

/**
 * Calculate distance to Makkah using Haversine formula
 * @param {number} lat - Current latitude
 * @param {number} lng - Current longitude
 * @returns {number} Distance in kilometers
 */
export function calculateDistance(lat, lng) {
  const R = 6371;
  const φ1 = (lat * Math.PI) / 180;
  const φ2 = (MAKKAH.lat * Math.PI) / 180;
  const Δφ = ((MAKKAH.lat - lat) * Math.PI) / 180;
  const Δλ = ((MAKKAH.lng - lng) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
}

/**
 * Get compass direction name in Arabic
 * @param {number} degrees - Direction in degrees
 * @returns {string} Direction name
 */
export function getDirectionName(degrees) {
  const directions = [
    { min: 337.5, max: 22.5, name: "الشمال" },
    { min: 22.5, max: 67.5, name: "الشمال الشرقي" },
    { min: 67.5, max: 112.5, name: "الشرق" },
    { min: 112.5, max: 157.5, name: "الجنوب الشرقي" },
    { min: 157.5, max: 202.5, name: "الجنوب" },
    { min: 202.5, max: 247.5, name: "الجنوب الغربي" },
    { min: 247.5, max: 292.5, name: "الغرب" },
    { min: 292.5, max: 337.5, name: "الشمال الغربي" },
  ];

  for (const dir of directions) {
    if (degrees >= dir.min || degrees < dir.max) {
      return dir.name;
    }
  }
  return "الشمال";
}

/**
 * Get Qibla direction with full details
 * @param {number} lat - Current latitude
 * @param {number} lng - Current longitude
 * @returns {object} Qibla details
 */
export function getQiblaDetails(lat, lng) {
  const qibla = calculateQibla(lat, lng);
  const distance = calculateDistance(lat, lng);
  const directionName = getDirectionName(qibla);

  return {
    qibla,
    distance,
    directionName,
    makkah: MAKKAH,
  };
}

/**
 * Check if user is facing Qibla
 * @param {number} qiblaDirection - Qibla direction in degrees
 * @param {number} currentHeading - Current compass heading
 * @param {number} tolerance - Tolerance in degrees (default: 5)
 * @returns {boolean}
 */
export function isFacingQibla(qiblaDirection, currentHeading, tolerance = 5) {
  let diff = Math.abs(qiblaDirection - currentHeading);
  if (diff > 180) diff = 360 - diff;
  return diff <= tolerance;
}

/**
 * Get Qibla direction in ordinal format
 * @param {number} degrees - Qibla degrees
 * @returns {string} Ordinal direction
 */
export function getOrdinalDirection(degrees) {
  const cardinal = (Math.round(degrees / 45) * 45) % 360;
  const ordinals = {
    0: "شمال",
    45: "شمال شرقي",
    90: "شرق",
    135: "جنوب شرقي",
    180: "جنوب",
    225: "جنوب غربي",
    270: "غرب",
    315: "شمال غربي",
  };
  return ordinals[cardinal] || "شمال";
}

export default {
  calculateQibla,
  calculateDistance,
  getDirectionName,
  getQiblaDetails,
  isFacingQibla,
  getOrdinalDirection,
  MAKKAH,
};
