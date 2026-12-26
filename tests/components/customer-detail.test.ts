import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  CustomerDetailView,
  loadCustomerDetail,
} from "@/components/crm/customer-detail";
import type { CustomerRecord, LeadRecord, OrderRecord } from "@/lib/crm-types";

const customer: CustomerRecord = {
  id: "c1",
  shopifyCustomerId: "7304118256641",
  email: "jordan.rivera@example.com",
  firstName: "Jordan",
  lastName: "Rivera",
  phone: null,
  tags: ["wholesale"],
  lifetimeValue: "612.4",
  createdAt: "2026-03-14T12:00:00Z",
  updatedAt: "2026-03-14T12:00:00Z",
  syncedAt: null,
};

function order(number: number, customerId = "c1"): OrderRecord {
  return {
    id: `o${number}`,
    shopifyOrderId: `900${number}`,
    customerId,
    customer: { firstName: null, lastName: null, email: null },
    totalPrice: "10",
    financialStatus: "paid",
    fulfillmentStatus: null,
    createdAt: `2026-04-${String(number).padStart(2, "0")}T12:00:00Z`,
  };
}

const lead = { id: "l1", customerId: "c1", status: "converted" } as LeadRecord;

function render(orders: OrderRecord[], linkedLead: LeadRecord | null = lead) {
  return renderToStaticMarkup(
    createElement(CustomerDetailView, {
      customer,
      orders,
      lead: linkedLead,
    }),
  );
}

afterEach(() => vi.unstubAllGlobals());

describe("loadCustomerDetail", () => {
  it("keeps only this customer's orders, newest first, and finds the linked lead", async () => {
    vi.stubGlobal("fetch", async (url: string) =>
      Response.json(
        url.startsWith("/api/order")
          ? { data: [order(1), order(2, "other"), order(3)], total: 3 }
          : url.startsWith("/api/lead")
            ? { data: [lead], total: 1 }
            : customer,
      ),
    );

    const detail = await loadCustomerDetail("c1");

    expect(detail.customer.id).toBe("c1");
    expect(detail.orders.map((row) => row.id)).toEqual(["o3", "o1"]);
    expect(detail.lead?.id).toBe("l1");
  });

  it("rejects with the API message when the customer is missing", async () => {
    vi.stubGlobal("fetch", async (url: string) =>
      url.startsWith("/api/customer")
        ? Response.json({ error: "Customer not found" }, { status: 404 })
        : Response.json({ data: [], total: 0 }),
    );

    await expect(loadCustomerDetail("nope")).rejects.toThrow(
      "Customer not found",
    );
  });
});

describe("CustomerDetailView", () => {
  it("shows the customer, summary, and linked lead", () => {
    const html = render([order(1)]);

    expect(html).toContain("Jordan Rivera");
    expect(html).toContain("$612.40");
    expect(html).toContain("wholesale");
    expect(html).toContain('href="/leads/l1"');
    expect(html).toContain("#9001");
    expect(html).toContain("Unfulfilled");
  });

  it("shows five orders on the first page with a pager", () => {
    const html = render([6, 5, 4, 3, 2, 1].map((number) => order(number)));

    expect(html).toContain("#9002");
    expect(html).not.toContain("#9001");
    expect(html).toContain("of 6 orders");
  });

  it("shows empty states without a pager or lead link", () => {
    const html = render([], null);

    expect(html).toContain("No linked orders.");
    expect(html).toContain("Not linked");
    expect(html).not.toContain("Rows per page");
    expect(html).not.toContain('href="/leads/');
  });
});
