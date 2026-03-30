/**
 * Qibla Manager - Complete Qibla Solution
 * Combines Qibla calculation, Compass, Location, and Declination
 */

import {
  calculateQibla,
  calculateDistance,
  getDirectionName,
  isFacingQibla,
  getQiblaDetails,
} from "./qibla.js";
import compass from "./compass.js";
import locationHandler from "./location.js";
import {
  calculateDeclination,
  getAccuracyLevel,
  getCompassQuality,
} from "./geomag.js";

class QiblaManager {
  constructor() {
    this.isRunning = false;
    this.qiblaDirection = 0;
    this.distance = 0;
    this.currentHeading = 0;
    this.calibrationOffset = 0;
    this.listeners = new Set();
    this.lastFacingState = false;
  }

  /**
   * Initialize Qibla manager
   */
  async init() {
    const position = await locationHandler.getPosition();

    this.qiblaDirection = calculateQibla(position.lat, position.lng);
    this.distance = calculateDistance(position.lat, position.lng);

    const declination = calculateDeclination(position.lat, position.lng);
    compass.setDeclination(declination);

    this.notifyListeners("init", {
      qiblaDirection: this.qiblaDirection,
      distance: this.distance,
      position,
      declination,
    });

    return {
      qiblaDirection: this.qiblaDirection,
      distance: this.distance,
      position,
      declination,
    };
  }

  /**
   * Start compass
   */
  async start() {
    if (this.isRunning) return;

    const hasPermission = await compass.requestPermission();
    if (!hasPermission) {
      throw new Error("Compass permission denied");
    }

    compass.addListener(this.handleHeading.bind(this));
    compass.start();

    this.isRunning = true;
    this.notifyListeners("start", { success: true });
  }

  /**
   * Stop compass
   */
  stop() {
    if (!this.isRunning) return;

    compass.stop();
    this.isRunning = false;

    this.notifyListeners("stop", { success: true });
  }

  /**
   * Handle heading updates
   */
  handleHeading(heading) {
    this.currentHeading = heading;

    const facing = isFacingQibla(this.qiblaDirection, heading, 5);

    if (facing !== this.lastFacingState) {
      this.lastFacingState = facing;
      this.notifyListeners("facingChange", { facing });
    }

    this.notifyListeners("heading", {
      heading: this.currentHeading,
      qiblaDirection: this.qiblaDirection,
      facing,
    });
  }

  /**
   * Set calibration offset
   */
  setCalibration(offset) {
    this.calibrationOffset = offset;
    compass.setCalibration(offset);

    this.notifyListeners("calibration", { offset });
  }

  /**
   * Perform automatic calibration
   */
  async calibrate() {
    const offset = await compass.calibrate();
    this.calibrationOffset = offset;

    this.notifyListeners("calibration", { offset, automatic: true });

    return offset;
  }

  /**
   * Recalculate with new location
   */
  async recalculate() {
    const position = await locationHandler.getPosition();

    this.qiblaDirection = calculateQibla(position.lat, position.lng);
    this.distance = calculateDistance(position.lat, position.lng);

    const declination = calculateDeclination(position.lat, position.lng);
    compass.setDeclination(declination);

    this.notifyListeners("recalculate", {
      qiblaDirection: this.qiblaDirection,
      distance: this.distance,
      position,
      declination,
    });

    return {
      qiblaDirection: this.qiblaDirection,
      distance: this.distance,
      position,
      declination,
    };
  }

  /**
   * Get current status
   */
  getStatus() {
    return {
      isRunning: this.isRunning,
      qiblaDirection: this.qiblaDirection,
      distance: this.distance,
      currentHeading: this.currentHeading,
      calibrationOffset: this.calibrationOffset,
      facing: isFacingQibla(this.qiblaDirection, this.currentHeading, 5),
      position: locationHandler.getCachedLocation(),
    };
  }

  /**
   * Add listener
   */
  addListener(event, callback) {
    if (typeof callback === "function") {
      this.listeners.add({ event, callback });
    }
  }

  /**
   * Remove listener
   */
  removeListener(callback) {
    this.listeners.delete(callback);
  }

  /**
   * Notify listeners
   */
  notifyListeners(event, data) {
    this.listeners.forEach((listener) => {
      if (listener.event === event || listener.event === "*") {
        listener.callback(data);
      }
    });
  }

  /**
   * Set manual location
   */
  setManualLocation(lat, lng) {
    locationHandler.setManualLocation(lat, lng);

    this.qiblaDirection = calculateQibla(lat, lng);
    this.distance = calculateDistance(lat, lng);

    const declination = calculateDeclination(lat, lng);
    compass.setDeclination(declination);

    this.notifyListeners("locationChange", {
      qiblaDirection: this.qiblaDirection,
      distance: this.distance,
      lat,
      lng,
      declination,
    });
  }
}

const qiblaManager = new QiblaManager();

export default qiblaManager;
export { QiblaManager };
