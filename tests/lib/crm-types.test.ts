import { describe, expect, it } from "vitest";
import { customerName } from "@/lib/crm-types";

describe("customerName", () => {
  it("joins first and last name", () => {
    expect(customerName({ firstName: "Ada", lastName: "Lovelace" })).toBe(
      "Ada Lovelace",
    );
  });

  it("returns the name that is present", () => {
    expect(customerName({ firstName: "Ada", lastName: null })).toBe("Ada");
    expect(customerName({ firstName: null, lastName: "Lovelace" })).toBe(
      "Lovelace",
    );
  });

  it("falls back when both names are missing", () => {
    expect(customerName({ firstName: null, lastName: null })).toBe(
      "Unnamed customer",
    );
  });
});
