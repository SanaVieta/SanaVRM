import { handleSignOut, verifySession } from "@/app/actions/auth";
import { Shell } from "@/components/crm/shell";
import { getAuthUserDisplay } from "@/lib/auth-user-display";

export default async function CrmLayout({ children }: LayoutProps<"/">) {
  const user = await verifySession();
  return (
    <Shell user={getAuthUserDisplay(user)} signOut={handleSignOut}>
      {children}
    </Shell>
  );
}
