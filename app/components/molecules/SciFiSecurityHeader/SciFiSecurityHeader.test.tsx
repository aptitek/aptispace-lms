import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import { SciFiSecurityHeader } from "./SciFiSecurityHeader";

describe("SciFiSecurityHeader", () => {
  it("renders with default props and online status", () => {
    render(<SciFiSecurityHeader />);
    expect(screen.getByTestId("scifi-security-header")).toBeInTheDocument();
    expect(screen.getByTestId("terminal-id")).toBeInTheDocument();
    expect(screen.getByTestId("node-info")).toBeInTheDocument();
    expect(screen.getByTestId("security-header-badge")).toBeInTheDocument();
  });

  it("renders custom terminal id and node info", () => {
    render(
      <SciFiSecurityHeader
        terminalId="TERMINAL // CUSTOM-01"
        nodeInfo="CUSTOM-NODE // TEST"
        gatewayStatus="TEST ONLINE"
      />,
    );
    expect(screen.getByText("TERMINAL // CUSTOM-01")).toBeInTheDocument();
    expect(screen.getByText("CUSTOM-NODE // TEST")).toBeInTheDocument();
    expect(screen.getByText("TEST ONLINE")).toBeInTheDocument();
  });

  it("handles offline standby state", () => {
    render(<SciFiSecurityHeader isOnline={false} />);
    const badge = screen.getByTestId("security-header-badge");
    expect(badge).toHaveAttribute("data-tone", "gold");
    expect(badge).toHaveTextContent("STANDBY");
  });
});
