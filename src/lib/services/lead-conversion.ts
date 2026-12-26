import { ApiError } from "next/dist/server/api-utils";
import type { Lead } from "@/lib/db/schemas/lead.schema";
import {
  createCustomer,
  findCustomerByEmail,
} from "@/lib/services/customer.services";
import { createShopifyCustomerFromLead } from "@/lib/shopify/customers";

export type LeadConversionLinkFields = Pick<
  Lead,
  "customerId" | "linkedAt" | "linkSource"
>;

/**
 * When a lead becomes `converted`, ensure a Shopify customer exists and link the
 * lead to the mirrored `customers` row.
 */
export async function linkLeadOnConversion(
  lead: Lead,
): Promise<LeadConversionLinkFields> {
  if (lead.customerId) {
    return {
      customerId: lead.customerId,
      linkedAt: lead.linkedAt ?? new Date(),
      linkSource: lead.linkSource ?? "conversion",
    };
  }

  const email = lead.email?.trim();
  if (!email) {
    throw new ApiError(400, "Lead must have an email before conversion");
  }

  let customer = await findCustomerByEmail(email);
  if (!customer) {
    const shopifyCustomerId = await createShopifyCustomerFromLead(lead);
    customer = await createCustomer({
      shopifyCustomerId,
      email: lead.email,
      firstName: lead.firstName,
      lastName: lead.lastName,
      phone: lead.phone,
      syncedAt: new Date(),
    });
  }

  return {
    customerId: customer.id,
    linkedAt: new Date(),
    linkSource: "conversion",
  };
}

export function isBecomingConverted(
  previousStatus: Lead["status"],
  nextStatus: Lead["status"],
): boolean {
  return nextStatus === "converted" && previousStatus !== "converted";
}
