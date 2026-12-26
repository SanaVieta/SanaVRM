import { ApiError } from "next/dist/server/api-utils";
import type { Lead } from "@/lib/db/schemas/lead.schema";
import { shopifyAdminGraphql } from "@/lib/shopify/admin-graphql";
import { formatE164 } from "@/lib/utils";

const CUSTOMER_CREATE_MUTATION = `
  mutation customerCreate($input: CustomerInput!) {
    customerCreate(input: $input) {
      customer {
        legacyResourceId
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CUSTOMERS_BY_EMAIL_QUERY = `
  query customersByEmail($query: String!) {
    customers(first: 1, query: $query) {
      nodes {
        legacyResourceId
      }
    }
  }
`;

type CustomerCreateResult = {
  customerCreate: {
    customer: { legacyResourceId: string } | null;
    userErrors: { field: string[] | null; message: string }[];
  };
};

type CustomersByEmailResult = {
  customers: { nodes: { legacyResourceId: string }[] };
};

function leadCustomerInput(lead: Lead) {
  const phone = formatE164(lead.phone);
  return {
    email: lead.email ?? undefined,
    firstName: lead.firstName ?? undefined,
    lastName: lead.lastName ?? undefined,
    phone: phone ?? undefined,
  };
}

export async function findShopifyCustomerIdByEmail(
  email: string,
): Promise<string | null> {
  const data = await shopifyAdminGraphql<CustomersByEmailResult>(
    CUSTOMERS_BY_EMAIL_QUERY,
    { query: `email:${email}` },
    { requiredScopes: ["read_customers"] },
  );
  const id = data.customers.nodes[0]?.legacyResourceId;
  return id ?? null;
}

/** Creates a Shopify customer from lead fields, or returns an existing id on duplicate email. */
export async function createShopifyCustomerFromLead(
  lead: Lead,
): Promise<string> {
  const email = lead.email?.trim();
  if (!email) {
    throw new ApiError(400, "Lead must have an email before conversion");
  }

  const data = await shopifyAdminGraphql<CustomerCreateResult>(
    CUSTOMER_CREATE_MUTATION,
    { input: leadCustomerInput(lead) },
    { requiredScopes: ["write_customers"] },
  );
  const { customer, userErrors } = data.customerCreate;
  if (customer?.legacyResourceId) {
    return customer.legacyResourceId;
  }

  const duplicateEmail = userErrors.some((error) =>
    error.message.toLowerCase().includes("email"),
  );
  if (duplicateEmail) {
    const existingId = await findShopifyCustomerIdByEmail(email);
    if (existingId) return existingId;
  }

  const detail =
    userErrors.map((error) => error.message).join("; ") ||
    "Could not create Shopify customer";
  throw new ApiError(502, detail);
}
