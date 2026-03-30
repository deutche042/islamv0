/**
 * Compass Handler - Device Orientation with iOS 13+ and Android support
 * Handles compass heading with calibration and manual offset
 */

class CompassHandler {
  constructor() {
    this.isActive = false;
    this.currentHeading = 0;
    this.calibrationOffset = 0;
    this.magneticDeclination = 0;
    this.listeners = new Set();
    this.lastHeading = null;
    this.smoothingWindow = [];
    this.smoothingSize = 5;
    this.platform = this.detectPlatform();
    this.hasMagnetometer = true;
  }

  detectPlatform() {
    const ua = navigator.userAgent;
    if (/iPad|iPhone|iPod/.test(ua)) return "ios";
    if (/Android/.test(ua)) return "android";
    return "desktop";
  }

  /**
   * Check if device supports orientation
   */
  isSupported() {
    return "DeviceOrientationEvent" in window;
  }

  /**
   * Request permission for iOS 13+
   */
  async requestPermission() {
    if (this.platform === "ios") {
      if (typeof DeviceOrientationEvent.requestPermission === "function") {
        try {
          const permission = await DeviceOrientationEvent.requestPermission();
          return permission === "granted";
        } catch (e) {
          console.error("iOS permission error:", e);
          return false;
        }
      }
    }
    return true;
  }

  /**
   * Start listening to compass
   */
  start() {
    if (this.isActive) return;

    this.isActive = true;
    this.smoothingWindow = [];

    window.addEventListener(
      "deviceorientation",
      this.handleOrientation.bind(this),
      true,
    );
  }

  /**
   * Stop listening to compass
   */
  stop() {
    this.isActive = false;
    window.removeEventListener(
      "deviceorientation",
      this.handleOrientation.bind(this),
      true,
    );
  }

  /**
   * Handle orientation event
   */
  handleOrientation(event) {
    if (!this.isActive) return;

    let heading = this.getHeading(event);

    if (heading === null) {
      this.hasMagnetometer = false;
      return;
    }

    heading = (heading + 360) % 360;
    heading =
      (heading + this.magneticDeclination + this.calibrationOffset + 360) % 360;

    heading = this.smoothHeading(heading);

    this.currentHeading = heading;
    this.notifyListeners(heading);
  }

  /**
   * Extract heading from orientation event
   */
  getHeading(event) {
    if (event.webkitCompassHeading !== undefined) {
      return event.webkitCompassHeading;
    }

    if (event.alpha !== null) {
      return (360 - event.alpha) % 360;
    }

    return null;
  }

  /**
   * Smooth heading using moving average
   */
  smoothHeading(heading) {
    this.smoothingWindow.push(heading);

    if (this.smoothingWindow.length > this.smoothingSize) {
      this.smoothingWindow.shift();
    }

    if (this.smoothingWindow.length < 3) {
      return heading;
    }

    let sum = 0;
    for (let i = 0; i < this.smoothingWindow.length; i++) {
      const diff = this.smoothingWindow[i] - this.smoothingWindow[0];
      if (diff > 180) sum += this.smoothingWindow[i] - 360;
      else if (diff < -180) sum += this.smoothingWindow[i] + 360;
      else sum += this.smoothingWindow[i];
    }

    return (sum / this.smoothingWindow.length + 360) % 360;
  }

  /**
   * Set calibration offset (from manual calibration)
   */
  setCalibration(offset) {
    this.calibrationOffset = offset;
  }

  /**
   * Set magnetic declination
   */
  setDeclination(declination) {
    this.magneticDeclination = declination;
  }

  /**
   * Perform 8-figure calibration (for Android)
   */
  async calibrate() {
    return new Promise((resolve) => {
      let samples = [];
      const collectSamples = (event) => {
        if (event.alpha !== null) {
          samples.push(event.alpha);
        }
      };

      window.addEventListener("deviceorientation", collectSamples, true);

      setTimeout(() => {
        window.removeEventListener("deviceorientation", collectSamples, true);

        if (samples.length > 10) {
          const avg = samples.reduce((a, b) => a + b, 0) / samples.length;
          this.calibrationOffset = (360 - avg) % 360;
          resolve(this.calibrationOffset);
        } else {
          resolve(0);
        }
      }, 3000);
    });
  }

  /**
   * Add listener for heading changes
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
  notifyListeners(heading) {
    this.listeners.forEach((cb) => cb(heading));
  }

  /**
   * Get current heading
   */
  getCurrentHeading() {
    return Math.round(this.currentHeading * 10) / 10;
  }

  /**
   * Check if device has magnetometer
   */
  hasMagnet() {
    return this.hasMagnetometer;
  }

  /**
   * Get calibration status
   */
  getStatus() {
    return {
      isActive: this.isActive,
      heading: this.getCurrentHeading(),
      calibration: this.calibrationOffset,
      declination: this.magneticDeclination,
      platform: this.platform,
      hasMagnetometer: this.hasMagnetometer,
    };
  }
}

const compass = new CompassHandler();

export default compass;
export { CompassHandler };
