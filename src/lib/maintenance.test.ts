import { describe, expect, it } from "vitest";
import { isMaintenanceOn, isPassThrough } from "./maintenance";

describe("isMaintenanceOn", () => {
  it("is on only for the value true", () => {
    expect(isMaintenanceOn("true")).toBe(true);
    expect(isMaintenanceOn(" TRUE ")).toBe(true);
    expect(isMaintenanceOn(undefined)).toBe(false);
    expect(isMaintenanceOn("")).toBe(false);
    expect(isMaintenanceOn("false")).toBe(false);
    expect(isMaintenanceOn("1")).toBe(false);
  });
});

describe("isPassThrough", () => {
  it("lets the coming-soon page and its assets through", () => {
    expect(isPassThrough("/coming-soon")).toBe(true);
    expect(isPassThrough("/_next/static/chunks/a.js")).toBe(true);
    expect(isPassThrough("/images/logo-mark.png")).toBe(true);
    expect(isPassThrough("/favicon.ico")).toBe(true);
  });

  it("closes every page and the contact API", () => {
    expect(isPassThrough("/")).toBe(false);
    expect(isPassThrough("/privacy")).toBe(false);
    expect(isPassThrough("/api/contact")).toBe(false);
  });
});
