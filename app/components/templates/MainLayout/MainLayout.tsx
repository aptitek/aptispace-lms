import React, { type ReactNode } from "react";
import { TopBar } from "~/components/organisms/TopBar";
import type { AuthSession } from "~/lib/auth.server";

export interface MainLayoutProps {
  session?: AuthSession | null;
  children?: ReactNode;
  className?: string;
  "data-testid"?: string;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  session,
  children,
  className = "",
  "data-testid": dataTestId = "main-layout",
}) => {
  return (
    <div
      data-testid={dataTestId}
      className={`min-h-screen flex flex-col bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] transition-colors duration-200 ${className}`.trim()}
    >
      <TopBar session={session} />
      <main id="main-content" className="flex-1 flex flex-col">
        {children}
      </main>
    </div>
  );
};
