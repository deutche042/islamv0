/**
 * Qibla Compass Utility
 * حساب اتجاه القبلة باستخدام البوصلة
 */

/**
 * Calculate Qibla direction from any location
 * @param {number} lat - Current latitude
 * @param {number} lng - Current longitude
 * @returns {number} - Qibla direction in degrees
 */
export function calculateQiblaDirection(lat, lng) {
    const makkahLat = 21.4225;
    const makkahLng = 39.8262;
    
    const latRad = lat * Math.PI / 180;
    const lngRad = lng * Math.PI / 180;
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
 * Calculate distance to Makkah
 * @param {number} lat1 - Current latitude
 * @param {number} lng1 - Current longitude
 * @returns {number} - Distance in kilometers
 */
export function calculateDistanceToMakkah(lat1, lng1) {
    const makkahLat = 21.4225;
    const makkahLng = 39.8262;
    
    const R = 6371; // Earth's radius in km
    const dLat = (makkahLat - lat1) * Math.PI / 180;
    const dLng = (makkahLng - lng1) * Math.PI / 180;
    
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(makkahLat * Math.PI / 180) *
              Math.sin(dLng / 2) * Math.sin(dLng / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    
    return Math.round(R * c);
}

/**
 * Initialize device orientation for compass
 * @param {function} callback - Callback for orientation updates
 */
export function initDeviceOrientation(callback) {
    if (typeof DeviceOrientationEvent !== 'undefined') {
        window.addEventListener('deviceorientation', (event) => {
            if (event.alpha !== null) {
                callback(event.alpha);
            }
        });
        return true;
    }
    return false;
}

/**
 * Request iOS 13+ permission for device orientation
 */
export async function requestIOSOrientationPermission() {
    if (typeof DeviceOrientationEvent !== 'undefined' && 
        typeof DeviceOrientationEvent.requestPermission === 'function') {
        try {
            const permission = await DeviceOrientationEvent.requestPermission();
            return permission === 'granted';
        } catch (e) {
            console.error('Orientation permission error:', e);
            return false;
        }
    }
    return true; // Non-iOS 13+ devices don't need permission
}

/**
 * Get compass direction name
 * @param {number} degrees - Compass degrees
 * @returns {string} - Direction name in Arabic
 */
export function getCompassDirectionName(degrees) {
    const directions = {
        0: 'الشمال',
        45: 'الشمال الشرقي',
        90: 'الشرق',
        135: 'الجنوب الشرقي',
        180: 'الجنوب',
        225: 'الجنوب الغربي',
        270: 'الغرب',
        315: 'الشمال الغربي'
    };
    
    const closest = Object.keys(directions).reduce((prev, curr) => {
        return Math.abs(curr - degrees) < Math.abs(prev - degrees) ? curr : prev;
    });
    
    return directions[closest];
}
