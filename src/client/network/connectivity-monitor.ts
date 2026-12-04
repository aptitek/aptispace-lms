export type ConnectivityState = "online" | "offline" | "degraded";
type NetworkCallOutcome = "success" | "timeout";

const DEGRADED_TIMEOUT_THRESHOLD = 2;

export class ConnectivityMonitor {
  private state: ConnectivityState;
  private consecutiveTimeouts = 0;
  private readonly listeners = new Set<(state: ConnectivityState) => void>();

  constructor(initialOnline = true) {
    this.state = initialOnline ? "online" : "offline";
  }

  getState(): ConnectivityState {
    return this.state;
  }

  subscribe(listener: (state: ConnectivityState) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  handleBrowserOnline(): void {
    this.consecutiveTimeouts = 0;
    this.transitionTo("online");
  }

  handleBrowserOffline(): void {
    this.transitionTo("offline");
  }

  recordOutcome(outcome: NetworkCallOutcome): void {
    if (this.state === "offline") {
      if (outcome === "success") {
        this.consecutiveTimeouts = 0;
        this.transitionTo("online");
      }
      return;
    }

    if (outcome === "success") {
      this.consecutiveTimeouts = 0;
      this.transitionTo("online");
      return;
    }

    this.consecutiveTimeouts += 1;
    if (this.consecutiveTimeouts >= DEGRADED_TIMEOUT_THRESHOLD) {
      this.transitionTo("degraded");
    }
  }

  attachWindowEvents(target: EventTarget): () => void {
    const onOnline = () => this.handleBrowserOnline();
    const onOffline = () => this.handleBrowserOffline();
    target.addEventListener("online", onOnline);
    target.addEventListener("offline", onOffline);
    return () => {
      target.removeEventListener("online", onOnline);
      target.removeEventListener("offline", onOffline);
    };
  }

  private transitionTo(next: ConnectivityState): void {
    if (this.state === next) return;
    this.state = next;
    for (const listener of this.listeners) {
      listener(next);
    }
  }
}
