"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  DataState,
  PageHeader,
  Pager,
  Panel,
  Pill,
  Summary,
  Table,
  TableBody,
  TableHeader,
  Truncate,
} from "@/components/crm/shared";
import { buttonVariants } from "@/components/ui/button";
import { callApi, readCollection } from "@/lib/crm-api";
import {
  type CustomerRecord,
  customerName,
  formatDate,
  formatMoney,
  type LeadRecord,
  type OrderRecord,
} from "@/lib/crm-types";
import { shopifyAdminCustomerUrl } from "@/lib/shopify-admin-links";

export async function loadCustomerDetail(id: string, signal?: AbortSignal) {
  const [customer, orders, leads] = await Promise.all([
    callApi<CustomerRecord>(`/api/customer/${id}`, { signal }),
    readCollection<OrderRecord>("/api/order", signal),
    readCollection<LeadRecord>("/api/lead", signal),
  ]);
  return {
    customer,
    orders: orders
      .filter((order) => order.customerId === id)
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)),
    lead: leads.find((lead) => lead.customerId === id) ?? null,
  };
}

type CustomerDetailData = Awaited<ReturnType<typeof loadCustomerDetail>>;

function PanelTitle({ children }: { children: string }) {
  return (
    <h2 className="border-b border-[#DFE6D6] px-5 py-4 text-lg font-bold text-[#124A0A]">
      {children}
    </h2>
  );
}

export function CustomerDetailView({
  customer,
  orders,
  lead,
}: CustomerDetailData) {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(5);
  // Orders can disappear on reload, so clamp instead of showing an empty page.
  const current = Math.min(page, Math.max(1, Math.ceil(orders.length / size)));
  const adminUrl = shopifyAdminCustomerUrl(customer.shopifyCustomerId);
  return (
    <>
      <PageHeader
        title={customerName(customer)}
        description={`Customer since ${formatDate(customer.createdAt)}`}
        actions={
          adminUrl ? (
            <a
              href={adminUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "lg" })}
            >
              Open in Shopify Admin ↗
            </a>
          ) : (
            <p className="text-sm text-[#4F5E4B]">
              Shopify Admin link unavailable (set SHOPIFY_SHOP_DOMAIN)
            </p>
          )
        }
      />
      <Summary
        items={[
          { label: "Orders", value: orders.length },
          {
            label: "Lifetime value",
            value: formatMoney(customer.lifetimeValue),
          },
          {
            label: "Last order",
            value: orders[0] ? formatDate(orders[0].createdAt) : "—",
          },
        ]}
      />
      <div className="flex flex-wrap items-start gap-5">
        <div className="min-w-0 flex-[1_1_440px]">
          <Panel label="Customer details">
            <PanelTitle>Customer details</PanelTitle>
            <dl className="grid gap-5 p-5 sm:grid-cols-2">
              {[
                ["Full name", customerName(customer)],
                ["Email", customer.email || "—"],
                ["Phone", customer.phone || "—"],
                ["Shopify customer ID", customer.shopifyCustomerId],
                [
                  "Last synced",
                  customer.syncedAt ? formatDate(customer.syncedAt) : "—",
                ],
              ].map(([label, value]) => (
                <div className="min-w-0" key={label}>
                  <dt className="text-xs font-semibold tracking-wide text-[#4F5E4B] uppercase">
                    {label}
                  </dt>
                  <dd className="mt-1 min-w-0">
                    <Truncate>{value}</Truncate>
                  </dd>
                </div>
              ))}
              <div className="min-w-0">
                <dt className="mb-1 text-xs font-semibold tracking-wide text-[#4F5E4B] uppercase">
                  Tags
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {customer.tags?.length
                    ? customer.tags.map((tag) => (
                        <Pill key={tag}>
                          <span className="truncate" title={tag}>
                            {tag}
                          </span>
                        </Pill>
                      ))
                    : "—"}
                </dd>
              </div>
            </dl>
          </Panel>
        </div>
        <div className="min-w-0 flex-[1_1_520px] space-y-5">
          <Panel label="Orders">
            <PanelTitle>Orders</PanelTitle>
            {orders.length ? (
              <>
                <div className="overflow-x-auto">
                  <Table className="min-w-[520px]">
                    <TableHeader
                      headers={[
                        "Order",
                        "Date",
                        "Payment",
                        "Fulfillment",
                        "Total",
                      ]}
                    />
                    <TableBody
                      rows={orders.slice((current - 1) * size, current * size)}
                      getKey={(order) => order.id}
                    >
                      {(order) => (
                        <tr className="border-t border-[#E8EEE0]">
                          <td className="px-4 py-3 font-semibold whitespace-nowrap text-[#124A0A]">
                            #{order.shopifyOrderId}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            {formatDate(order.createdAt)}
                          </td>
                          <td className="px-4 py-3">
                            <Pill
                              tone={
                                order.financialStatus === "paid"
                                  ? "good"
                                  : order.financialStatus === "pending"
                                    ? "warning"
                                    : "neutral"
                              }
                            >
                              {order.financialStatus ?? "—"}
                            </Pill>
                          </td>
                          <td className="px-4 py-3">
                            <Pill
                              tone={
                                order.fulfillmentStatus === "fulfilled"
                                  ? "good"
                                  : "neutral"
                              }
                            >
                              {order.fulfillmentStatus ?? "Unfulfilled"}
                            </Pill>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap tabular-nums">
                            {formatMoney(order.totalPrice)}
                          </td>
                        </tr>
                      )}
                    </TableBody>
                  </Table>
                </div>
                <Pager
                  page={current}
                  setPage={setPage}
                  size={size}
                  setSize={(value) => {
                    setSize(value);
                    setPage(1);
                  }}
                  count={orders.length}
                  noun="orders"
                />
              </>
            ) : (
              <p className="p-5 text-sm text-[#4F5E4B]">No linked orders.</p>
            )}
          </Panel>
          <Panel label="Linked lead">
            <PanelTitle>Linked lead</PanelTitle>
            <div className="flex flex-col items-start gap-3 p-5 text-sm">
              {lead ? (
                <>
                  <Pill tone={lead.status === "lost" ? "danger" : "good"}>
                    {lead.status}
                  </Pill>
                  <Link
                    href={`/leads/${lead.id}`}
                    className="font-semibold text-[#1B6510] hover:underline"
                  >
                    View lead in CRM
                  </Link>
                </>
              ) : (
                <>
                  <Pill>Not linked</Pill>
                  <p className="text-[#4F5E4B]">
                    This customer didn&apos;t come from a CRM lead.
                  </p>
                </>
              )}
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}

export function CustomerDetail({ id }: { id: string }) {
  const [detail, setDetail] = useState<CustomerDetailData | null>(null);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);
  const refresh = useCallback(() => setRevision((value) => value + 1), []);
  useEffect(() => {
    void revision;
    const controller = new AbortController();
    setDetail(null);
    setError("");
    void (async () => {
      try {
        setDetail(await loadCustomerDetail(id, controller.signal));
      } catch (cause: unknown) {
        if (controller.signal.aborted) return;
        console.error("Could not load customer detail", cause);
        setError("Could not load customer details. Try again.");
      }
    })();
    return () => controller.abort();
  }, [id, revision]);

  return (
    <>
      <Link
        href="/customers"
        className="mb-5 inline-block font-semibold text-[#1B6510] hover:underline"
      >
        ‹ All customers
      </Link>
      <DataState loading={!detail && !error} error={error} retry={refresh} />
      {detail && <CustomerDetailView {...detail} />}
    </>
  );
}
