// Global Event Bus for NEXUS OMEGA v8.0 Autonomous Industrial Platform
// Handles Agent-to-Agent, Agent-to-UI, and Multi-user real-time communications.

type EventCallback = (payload: any) => void;

class RealTimeEventBus {
  private listeners: Map<string, Set<EventCallback>> = new Map();

  /**
   * Subscribe to a specific real-time channel
   */
  public subscribe(channel: string, callback: EventCallback): () => void {
    if (!this.listeners.has(channel)) {
      this.listeners.set(channel, new Set());
    }
    this.listeners.get(channel)!.add(callback);

    // Return unsubscribe function
    return () => {
      const channelListeners = this.listeners.get(channel);
      if (channelListeners) {
        channelListeners.delete(callback);
        if (channelListeners.size === 0) {
          this.listeners.delete(channel);
        }
      }
    };
  }

  /**
   * Publish a message to a specific channel
   */
  public publish(channel: string, payload: any): void {
    const channelListeners = this.listeners.get(channel);
    
    // Dispatch to local subscribers
    if (channelListeners) {
      channelListeners.forEach((callback) => {
        try {
          callback(payload);
        } catch (err) {
          console.error(`[EventBus] Error in callback for channel ${channel}:`, err);
        }
      });
    }

    // Forward to custom browser event for cross-component sync
    const event = new CustomEvent(`nexus-bus:${channel}`, { detail: payload });
    window.dispatchEvent(event);
  }

  /**
   * Broadcast a general message to all active listeners
   */
  public broadcast(payload: any): void {
    // Publish to a wild-card/global channel
    this.publish("global_broadcast", payload);

    // Also notify every channel's listener of this general broadcast package
    this.listeners.forEach((set, channel) => {
      set.forEach((callback) => {
        try {
          callback({ ...payload, _broadcastedOn: channel });
        } catch (e) {}
      });
    });
  }
}

export const EventBus = new RealTimeEventBus();
