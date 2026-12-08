import { describe, expect, test } from "vitest";
import { isDevAuthAllowed, isLocalDevHostname } from "./dev-mode";

describe("dev-mode security guard", () => {
  test("never allows dev auth in production builds regardless of hostname", () => {
    expect(isDevAuthAllowed({ isDevBuild: false })).toBe(false);
    expect(
      isDevAuthAllowed({ isDevBuild: false, hostname: "localhost" }),
    ).toBe(false);
    expect(
      isDevAuthAllowed({ isDevBuild: false, hostname: "127.0.0.1" }),
    ).toBe(false);
  });

  test("allows dev auth only on local loopback hostnames during dev builds", () => {
    expect(isLocalDevHostname("localhost")).toBe(true);
    expect(isLocalDevHostname("127.0.0.1")).toBe(true);
    expect(isLocalDevHostname("::1")).toBe(true);
    expect(isLocalDevHostname("lms.localhost")).toBe(true);
    expect(isLocalDevHostname(".localhost")).toBe(false);
    expect(isLocalDevHostname("")).toBe(false);
    expect(isLocalDevHostname("lms.aptispace.io")).toBe(false);
    expect(isLocalDevHostname("evil-localhost.com")).toBe(false);

    expect(
      isDevAuthAllowed({ isDevBuild: true, hostname: "localhost" }),
    ).toBe(true);
    expect(
      isDevAuthAllowed({ isDevBuild: true, hostname: "lms.aptispace.io" }),
    ).toBe(false);
  });
});
