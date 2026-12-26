import Link from "next/link";
import { PageHeader, Panel } from "@/components/crm/shared";

export default async function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <Link
        href="/customers"
        className="mb-5 inline-block font-semibold text-[#1B6510] hover:underline"
      >
        ← Back to customers
      </Link>
      <PageHeader
        title="Customer"
        description="Customer detail is not built yet. This route is reserved for a future CRM customer view."
      />
      <Panel label="Customer placeholder">
        <p className="p-5 text-sm text-[#4F5E4B]">
          Customer ID: <span className="break-all font-mono">{id}</span>
        </p>
      </Panel>
    </>
  );
}
