/**
 * Location Handler - GPS with offline support
 * Gets current location and caches for offline use
 */

const STORAGE_KEY = "zad_last_location";
const STORAGE_TIMESTAMP_KEY = "zad_location_timestamp";
const MAX_OFFLINE_AGE = 24 * 60 * 60 * 1000;

class LocationHandler {
  constructor() {
    this.currentPosition = null;
    this.watchId = null;
    this.isWatching = false;
    this.listeners = new Set();
    this.loadCachedLocation();
  }

  /**
   * Load cached location from localStorage
   */
  loadCachedLocation() {
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      const timestamp = localStorage.getItem(STORAGE_TIMESTAMP_KEY);

      if (cached && timestamp) {
        const age = Date.now() - parseInt(timestamp);
        if (age < MAX_OFFLINE_AGE) {
          this.currentPosition = JSON.parse(cached);
          return true;
        }
      }
    } catch (e) {
      console.warn("Failed to load cached location:", e);
    }
    return false;
  }

  /**
   * Cache location to localStorage
   */
  cacheLocation(position) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(position));
      localStorage.setItem(STORAGE_TIMESTAMP_KEY, Date.now().toString());
      this.currentPosition = position;
    } catch (e) {
      console.warn("Failed to cache location:", e);
    }
  }

  /**
   * Get current position (online or cached)
   * @param {object} options - Position options
   * @returns {Promise<object>} Position object
   */
  async getPosition(options = {}) {
    const defaultOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 300000,
    };
    const opts = { ...defaultOptions, ...options };

    if (!navigator.geolocation) {
      return this.getOfflinePosition();
    }

    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, opts);
      });

      const pos = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        accuracy: position.coords.accuracy,
        altitude: position.coords.altitude,
        heading: position.coords.heading,
        speed: position.coords.speed,
        timestamp: position.timestamp,
      };

      this.cacheLocation(pos);
      this.notifyListeners(pos);

      return pos;
    } catch (error) {
      console.warn("GPS error:", error.message);
      return this.getOfflinePosition();
    }
  }

  /**
   * Get offline position (last known or default)
   */
  getOfflinePosition() {
    if (this.currentPosition) {
      return {
        ...this.currentPosition,
        offline: true,
        message: "موقع محفوظ (غير متصل)",
      };
    }

    return {
      lat: 30.0444,
      lng: 31.2357,
      accuracy: null,
      offline: true,
      message: "موقع افتراضي (القاهرة)",
    };
  }

  /**
   * Start watching position
   */
  startWatching(callback = null) {
    if (this.isWatching) return;

    if (callback) {
      this.addListener(callback);
    }

    if (!navigator.geolocation) {
      return;
    }

    this.isWatching = true;

    this.watchId = navigator.geolocation.watchPosition(
      (position) => {
        const pos = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp,
        };

        this.cacheLocation(pos);
        this.notifyListeners(pos);
      },
      (error) => {
        console.warn("Watch error:", error.message);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      },
    );
  }

  /**
   * Stop watching position
   */
  stopWatching() {
    if (this.watchId !== null) {
      navigator.geolocation.clearWatch(this.watchId);
      this.watchId = null;
    }
    this.isWatching = false;
  }

  /**
   * Set manual location
   */
  setManualLocation(lat, lng) {
    const position = {
      lat: parseFloat(lat),
      lng: parseFloat(lng),
      accuracy: 0,
      manual: true,
      timestamp: Date.now(),
    };

    this.cacheLocation(position);
    this.notifyListeners(position);

    return position;
  }

  /**
   * Get cached location
   */
  getCachedLocation() {
    return this.currentPosition;
  }

  /**
   * Check if has location
   */
  hasLocation() {
    return this.currentPosition !== null;
  }

  /**
   * Add position listener
   */
  addListener(callback) {
    this.listeners.add(callback);
  }

  /**
   * Remove listener
   */
  removeListener(callback) {
    this.listeners.delete(callback);
  }

  /**
   * Notify all listeners
   */
  notifyListeners(position) {
    this.listeners.forEach((cb) => cb(position));
  }

  /**
   * Get location info
   */
  getStatus() {
    return {
      hasLocation: this.hasLocation(),
      isWatching: this.isWatching,
      currentPosition: this.currentPosition,
      offline: !navigator.onLine,
    };
  }
}

const locationHandler = new LocationHandler();

export default locationHandler;
export { LocationHandler };
