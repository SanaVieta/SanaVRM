import { ApiError } from "next/dist/server/api-utils";
import type { Repository } from "typeorm";
import type { Lead } from "@/lib/db/schemas/lead.schema";
import { Lead as LeadEntity } from "@/lib/db/schemas/lead.schema";
import {
  isBecomingConverted,
  linkLeadOnConversion,
} from "@/lib/services/lead-conversion";
import {
  deleteByIdOrThrow,
  findPaginated,
  getEntityRepository,
  type PaginatedResult,
  type PaginationParams,
  requireEntity,
  saveEntity,
} from "@/lib/services/service-utils";

const resourceName = "Lead";

export type CreateLeadInput = Omit<
  Lead,
  "id" | "createdAt" | "updatedAt" | "customer"
>;

export type UpdateLeadInput = Partial<CreateLeadInput>;

const uniqueViolationMessages: Record<string, string> = {
  customer_id: "Customer is already linked to another lead",
  email: "A lead with this email already exists",
};

function saveLead(repo: Repository<Lead>, entity: Lead): Promise<Lead> {
  return saveEntity(repo, entity, resourceName, uniqueViolationMessages);
}

function assertLeadLinkFields(input: {
  customerId?: string | null;
  linkedAt?: Date | null;
}): void {
  if ((input.customerId == null) !== (input.linkedAt == null)) {
    throw new ApiError(
      400,
      "customerId and linkedAt must be set or cleared together",
    );
  }
}

export async function listLeads(
  pagination?: PaginationParams,
): Promise<PaginatedResult<Lead>> {
  const repo = await getEntityRepository(LeadEntity);
  return findPaginated(repo, pagination);
}

export type LeadDetail = Lead & { shopifyCustomerId: string | null };

export async function getLeadById(id: string): Promise<LeadDetail> {
  const repo = await getEntityRepository(LeadEntity);
  const lead = await repo.findOne({
    where: { id },
    relations: { customer: true },
  });
  const entity = requireEntity(lead, resourceName);
  const { customer, ...rest } = entity;
  return {
    ...rest,
    shopifyCustomerId: customer?.shopifyCustomerId ?? null,
  };
}

export async function createLead(input: CreateLeadInput): Promise<Lead> {
  assertLeadLinkFields(input);
  const repo = await getEntityRepository(LeadEntity);
  const lead = repo.create(input);
  if (input.status === "converted" && !input.customerId) {
    const link = await linkLeadOnConversion(lead);
    repo.merge(lead, link);
    assertLeadLinkFields(lead);
  }
  return saveLead(repo, lead);
}

export async function updateLead(
  id: string,
  input: UpdateLeadInput,
): Promise<Lead> {
  const repo = await getEntityRepository(LeadEntity);
  const existing = requireEntity(
    await repo.findOne({ where: { id } }),
    resourceName,
  );

  const previousStatus = existing.status;
  const merged = { ...existing, ...input };
  assertLeadLinkFields({
    customerId: merged.customerId,
    linkedAt: merged.linkedAt,
  });

  repo.merge(existing, input);

  const nextStatus = input.status ?? previousStatus;
  if (isBecomingConverted(previousStatus, nextStatus) && !merged.customerId) {
    const link = await linkLeadOnConversion({ ...existing, ...merged });
    repo.merge(existing, link);
    assertLeadLinkFields(existing);
  }

  return saveLead(repo, existing);
}

export async function deleteLead(id: string): Promise<void> {
  const repo = await getEntityRepository(LeadEntity);
  await deleteByIdOrThrow(repo, id, resourceName);
}
