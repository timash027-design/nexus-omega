/**
 * PhysicalHapticFeedbackController
 * Encapsulates the Web Vibration API for critical alert warnings and mobile system feedback,
 * providing rich haptic sequences with safe fallbacks for desktop previewers.
 */

export class PhysicalHapticFeedbackController {
  private static instance: PhysicalHapticFeedbackController;
  private isVibrationSupported: boolean = false;
  private onTriggerCallback: ((type: string, pattern: number[]) => void) | null = null;

  private constructor() {
    this.isVibrationSupported = typeof navigator !== "undefined" && typeof navigator.vibrate === "function";
  }

  public static getInstance(): PhysicalHapticFeedbackController {
    if (!PhysicalHapticFeedbackController.instance) {
      PhysicalHapticFeedbackController.instance = new PhysicalHapticFeedbackController();
    }
    return PhysicalHapticFeedbackController.instance;
  }

  /**
   * Set callback to pipe haptic trigger events to dashboard components
   */
  public registerChangeListener(callback: (type: string, pattern: number[]) => void) {
    this.onTriggerCallback = callback;
  }

  public checkSupport(): boolean {
    return this.isVibrationSupported;
  }

  /**
   * Execute physical vibration pattern with fallbacks
   */
  public vibrate(pattern: number[], label: string = "HAPTIC_EVENT") {
    if (this.isVibrationSupported) {
      try {
        navigator.vibrate(pattern);
      } catch (err) {
        console.warn("Vibration rejected by host sandbox policy:", err);
      }
    }
    
    // Always trigger visual callback for situational awareness
    if (this.onTriggerCallback) {
      this.onTriggerCallback(label, pattern);
    }
  }

  // --- Predefined Haptic Sequences ---

  /** Gentle success/confirmation feedback */
  public triggerSuccessPulse() {
    this.vibrate([60], "CONFIRMATION_PULSE");
  }

  /** Normal boundary adjustment warnings */
  public triggerWarningPulse() {
    this.vibrate([100, 80, 120], "LOAD_WARNING_ALERT");
  }

  /** Critical safety, container block, error anomaly, peak load warnings */
  public triggerCriticalAlertPulse() {
    this.vibrate([250, 100, 250, 100, 350], "CRITICAL_ANOMALY_BREAKOUT");
  }

  /** Unstable anomalous state flicker */
  public triggerAnomalyPulse() {
    this.vibrate([80, 40, 80, 40, 80, 40, 120], "SYSTEM_UNSTABLE_FLICKER");
  }
}

export const getHapticFeedbackController = () => PhysicalHapticFeedbackController.getInstance();
