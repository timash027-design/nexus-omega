import { useEffect } from "react";

export function StabilityHeartbeat({ healthScore }: { healthScore: number }) {
  useEffect(() => {
    if (healthScore < 60) {
      document.body.classList.add("chromatic-aberration");
    } else {
      document.body.classList.remove("chromatic-aberration");
    }
  }, [healthScore]);

  return null;
}
