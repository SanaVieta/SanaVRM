"use client";

import Link from "next/link";
import { useState } from "react";
import {
  DataState,
  Filters,
  PageHeader,
  Pager,
  Panel,
  Summary,
  Table,
  TableBody,
  TableHeader,
  Truncate,
} from "@/components/crm/shared";
import { Input } from "@/components/ui/input";
import { useCollection } from "@/lib/crm-api";
import {
  type CustomerRecord,
  customerName,
  formatDate,
  formatMoney,
} from "@/lib/crm-types";
import { crmCustomerDetailHref } from "@/lib/shopify-admin-links";

const filters = ["All", "With orders", "No orders"];

export default function CustomersPage() {
  const { rows, loading, error, refresh } =
    useCollection<CustomerRecord>("/api/customer");
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(5);
  const hasOrders = (customer: CustomerRecord) =>
    Number(customer.lifetimeValue ?? 0) > 0;
  const matches = rows.filter(
    (customer) =>
      (filter === "All" ||
        (filter === "With orders"
          ? hasOrders(customer)
          : !hasOrders(customer))) &&
      [
        customerName(customer),
        customer.email,
        customer.phone,
        customer.shopifyCustomerId,
        (customer.tags ?? []).join(" "),
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const current = Math.min(page, Math.max(1, Math.ceil(matches.length / size)));
  return (
    <>
      <PageHeader
        title="Customers"
        description="Read-only mirror of your Shopify customers. Edit customer details in Shopify Admin."
      />
      <DataState loading={loading} error={error} retry={refresh} />
      {!loading && !error && (
        <>
          <Summary
            items={[
              { label: "Customers", value: rows.length },
              {
                label: "With orders",
                value: rows.filter(hasOrders).length,
              },
              {
                label: "Tagged",
                value: rows.filter((row) => row.tags?.length).length,
              },
              {
                label: "Lifetime value",
                value: formatMoney(
                  rows.reduce(
                    (sum, row) => sum + Number(row.lifetimeValue ?? 0),
                    0,
                  ),
                ),
              },
            ]}
          />
          <Panel label="Customer list">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#DFE6D6] p-5">
              <Filters
                values={filters.map((label) => ({
                  label,
                  count:
                    label === "All"
                      ? rows.length
                      : label === "With orders"
                        ? rows.filter(hasOrders).length
                        : rows.filter((row) => !hasOrders(row)).length,
                }))}
                selected={filter}
                onSelect={(value) => {
                  setFilter(value);
                  setPage(1);
                }}
              />
              <label
                htmlFor="customer-search"
                className="w-full max-w-[340px] text-[13px] font-semibold"
              >
                Search customers
                <Input
                  id="customer-search"
                  type="search"
                  className="mt-1 h-11"
                  placeholder="Name, email, phone or Shopify ID"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(1);
                  }}
                />
              </label>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader
                  headers={[
                    "Customer",
                    "Email",
                    "Phone",
                    "Tags",
                    "Lifetime value",
                    "Customer since",
                  ]}
                />
                <TableBody
                  rows={matches.slice((current - 1) * size, current * size)}
                  getKey={(customer) => customer.id}
                >
                  {(customer) => (
                    <tr className="border-t border-[#E8EEE0] hover:bg-[#F3F8EC]">
                      <td className="max-w-[240px] px-4 py-3 font-semibold text-[#124A0A]">
                        <Link
                          href={crmCustomerDetailHref(customer.id)}
                          className="block text-[#1B6510] underline"
                        >
                          <Truncate>{customerName(customer)}</Truncate>
                        </Link>
                      </td>
                      <td className="max-w-[260px] px-4 py-3">
                        <Truncate>{customer.email || "—"}</Truncate>
                      </td>
                      <td className="max-w-[160px] px-4 py-3">
                        <Truncate>{customer.phone || "—"}</Truncate>
                      </td>
                      <td className="max-w-[200px] px-4 py-3">
                        <Truncate>
                          {customer.tags?.length
                            ? customer.tags.join(", ")
                            : "—"}
                        </Truncate>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {formatMoney(customer.lifetimeValue)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {formatDate(customer.createdAt)}
                      </td>
                    </tr>
                  )}
                </TableBody>
              </Table>
            </div>
            {matches.length === 0 && (
              <p className="p-10 text-center text-[#4F5E4B]">
                {rows.length
                  ? "No customers match this search."
                  : "No customers yet. Customers appear here after Shopify syncs them."}
              </p>
            )}
            <Pager
              page={current}
              setPage={setPage}
              size={size}
              setSize={(value) => {
                setSize(value);
                setPage(1);
              }}
              count={matches.length}
              noun="customers"
            />
          </Panel>
        </>
      )}
    </>
  );
}
