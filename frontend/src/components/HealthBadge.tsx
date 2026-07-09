import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../api/client";

type HealthState = "checking" | "healthy" | "unhealthy";

export function HealthBadge() {
  const [state, setState] = useState<HealthState>("checking");

  useEffect(() => {
    let cancelled = false;

    const check = async () => {
      try {
        const { data } = await axios.get(`${API_BASE_URL}/health/`, { timeout: 5000 });
        if (!cancelled) setState(data.status === "ok" ? "healthy" : "unhealthy");
      } catch {
        if (!cancelled) setState("unhealthy");
      }
    };

    check();
    const interval = setInterval(check, 15000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const label = { checking: "Checking backend…", healthy: "Backend healthy", unhealthy: "Backend unreachable" }[state];

  return (
    <div className={`health-badge health-badge--${state}`}>
      <span className="health-badge__dot" />
      {label}
    </div>
  );
}
