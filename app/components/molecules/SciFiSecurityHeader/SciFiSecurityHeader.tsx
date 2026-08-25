import React from "react";
import { useTranslation } from "react-i18next";
import { SciFiAccessBadge } from "~/components/atoms/SciFiAccessBadge";

export interface SciFiSecurityHeaderProps {
  terminalId?: string;
  gatewayStatus?: string;
  nodeInfo?: string;
  isOnline?: boolean;
  className?: string;
  "data-testid"?: string;
}

export const SciFiSecurityHeader: React.FC<SciFiSecurityHeaderProps> = ({
  terminalId,
  gatewayStatus,
  nodeInfo,
  isOnline = true,
  className = "",
  "data-testid": testId = "scifi-security-header",
}) => {
  const { t } = useTranslation("auth");

  const resolvedTerminal =
    terminalId || t("githubCard.terminalHeader", "TERMINAL // APTI-SEC-99");
  const resolvedStatus =
    gatewayStatus ||
    (isOnline
      ? t("githubCard.gatewayOnline", "GATEWAY ONLINE")
      : t("githubCard.statusStandby", "STANDBY"));
  const resolvedNode =
    nodeInfo || t("githubCard.systemStatus", "EDGE NODE // WINTERCG-D1");

  return (
    <div
      data-testid={testId}
      className={`w-full flex items-center justify-between border-b border-[var(--solarized-base01)]/30 dark:border-[var(--solarized-base01)]/40 pb-2.5 ${className}`.trim()}
    >
      <div className="flex flex-col">
        <span
          data-testid="terminal-id"
          className="font-mono text-[10px] sm:text-xs font-bold tracking-wider text-[var(--solarized-cyan)]"
        >
          {resolvedTerminal}
        </span>
        <span
          data-testid="node-info"
          className="font-mono text-[8px] sm:text-[9px] tracking-tight text-[var(--solarized-base00)] dark:text-[var(--solarized-base0)]"
        >
          {resolvedNode}
        </span>
      </div>

      <SciFiAccessBadge
        variant={isOnline ? "green" : "yellow"}
        size="xs"
        showDot
        pulseDot={isOnline}
        data-testid="security-header-badge"
      >
        {resolvedStatus}
      </SciFiAccessBadge>
    </div>
  );
};
