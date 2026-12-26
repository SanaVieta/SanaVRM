import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Lead } from "@/lib/db/schemas/lead.schema";
import {
  isBecomingConverted,
  linkLeadOnConversion,
} from "@/lib/services/lead-conversion";

const leadId = "3f2b8c1e-9a4d-4e5f-8b6a-1c2d3e4f5a6b";
const customerId = "7a1c9e2d-5b3f-4a8c-9d0e-2f3a4b5c6d7e";

const findCustomerByEmail = vi.hoisted(() => vi.fn());
const createCustomer = vi.hoisted(() => vi.fn());
const createShopifyCustomerFromLead = vi.hoisted(() => vi.fn());

vi.mock("@/lib/services/customer.services", () => ({
  findCustomerByEmail,
  createCustomer,
}));

vi.mock("@/lib/shopify/customers", () => ({
  createShopifyCustomerFromLead,
}));

function baseLead(overrides: Partial<Lead> = {}): Lead {
  return {
    id: leadId,
    email: "ada@example.com",
    firstName: "Ada",
    lastName: "Lovelace",
    status: "qualified",
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  } as Lead;
}

describe("isBecomingConverted", () => {
  it("is true only when status newly becomes converted", () => {
    expect(isBecomingConverted("qualified", "converted")).toBe(true);
    expect(isBecomingConverted("converted", "converted")).toBe(false);
    expect(isBecomingConverted("new", "qualified")).toBe(false);
  });
});

describe("linkLeadOnConversion", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("requires an email", async () => {
    await expect(
      linkLeadOnConversion(baseLead({ email: null })),
    ).rejects.toMatchObject({
      statusCode: 400,
      message: "Lead must have an email before conversion",
    });
  });

  it("returns the existing link when already linked", async () => {
    const linkedAt = new Date("2026-01-01T00:00:00.000Z");
    const result = await linkLeadOnConversion(
      baseLead({ customerId, linkedAt, linkSource: "manual" }),
    );
    expect(result).toMatchObject({
      customerId,
      linkedAt,
      linkSource: "manual",
    });
    expect(findCustomerByEmail).not.toHaveBeenCalled();
  });

  it("links to an existing customer by email without calling Shopify", async () => {
    findCustomerByEmail.mockResolvedValue({ id: customerId });
    const result = await linkLeadOnConversion(baseLead());
    expect(result.customerId).toBe(customerId);
    expect(result.linkSource).toBe("conversion");
    expect(createShopifyCustomerFromLead).not.toHaveBeenCalled();
    expect(createCustomer).not.toHaveBeenCalled();
  });

  it("creates in Shopify and mirrors locally when no customer exists", async () => {
    findCustomerByEmail.mockResolvedValue(null);
    createShopifyCustomerFromLead.mockResolvedValue("9007199254740993");
    createCustomer.mockResolvedValue({ id: customerId });
    const result = await linkLeadOnConversion(baseLead());
    expect(createShopifyCustomerFromLead).toHaveBeenCalled();
    expect(createCustomer).toHaveBeenCalledWith(
      expect.objectContaining({
        shopifyCustomerId: "9007199254740993",
        email: "ada@example.com",
      }),
    );
    expect(result).toMatchObject({
      customerId,
      linkSource: "conversion",
    });
  });
});
