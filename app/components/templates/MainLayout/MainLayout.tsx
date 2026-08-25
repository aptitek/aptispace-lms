import React, { type ReactNode } from "react";
import { css, cx } from "styled-system/css";
import { TopBar } from "~/components/organisms/TopBar";
import type { AuthSession } from "~/lib/auth.server";

export interface MainLayoutProps {
  session?: AuthSession | null;
  children?: ReactNode;
  className?: string;
  "data-testid"?: string;
}

const layoutContainerStyle = css({
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  backgroundColor: "solarized.bg",
  color: "solarized.text",
});

const mainContentStyle = css({
  flex: "1",
  display: "flex",
  flexDirection: "column",
});

export const MainLayout: React.FC<MainLayoutProps> = ({
  session,
  children,
  className,
  "data-testid": dataTestId = "main-layout",
}) => {
  return (
    <div
      data-testid={dataTestId}
      className={cx(layoutContainerStyle, className)}
    >
      <TopBar session={session} />
      <main id="main-content" className={mainContentStyle}>
        {children}
      </main>
    </div>
  );
};
