// app/(crm)/layout.tsx
import { verifySession } from "@/app/actions/auth";

export default async function CrmLayout({ children }: LayoutProps<"/">) {
  await verifySession();
  return children;
}