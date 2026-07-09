import type { ReactNode } from "react";
import { Logo } from "./Logo";
import { HealthBadge } from "./HealthBadge";

export function AuthLayout({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="auth-page">
      <HealthBadge />
      <div className="auth-card">
        <div className="auth-card__header">
          <Logo />
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        {children}
      </div>
    </div>
  );
}
