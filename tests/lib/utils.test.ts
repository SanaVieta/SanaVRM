import { describe, expect, it } from "vitest";
import { formatE164 } from "@/lib/utils";

describe("formatE164", () => {
  it("returns null for empty values", () => {
    expect(formatE164(null)).toBeNull();
    expect(formatE164(undefined)).toBeNull();
    expect(formatE164("   ")).toBeNull();
  });

  it("prefixes US 10-digit numbers with +1", () => {
    expect(formatE164("4155552671")).toBe("+14155552671");
    expect(formatE164("1112223456")).toBe("+11112223456");
  });

  it("strips formatting and keeps an existing country code", () => {
    expect(formatE164("+1 (646) 555-5555")).toBe("+16465555555");
    expect(formatE164("(415) 555-2671")).toBe("+14155552671");
  });

  it("accepts 11-digit US numbers without a plus", () => {
    expect(formatE164("16465555555")).toBe("+16465555555");
  });

  it("preserves explicit international values", () => {
    expect(formatE164("+972501234567")).toBe("+972501234567");
  });

  it("returns null when there are too few or too many digits", () => {
    expect(formatE164("1234567")).toBeNull();
    expect(formatE164("+12345678901234567")).toBeNull();
  });
});
