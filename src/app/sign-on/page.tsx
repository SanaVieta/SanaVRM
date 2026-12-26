import type { Metadata } from "next";
import Image from "next/image";
import { handleGoogleSignOn } from "@/app/actions/auth";
import { GoogleSignInButton } from "@/components/crm/google-sign-in-button";
export const metadata: Metadata = {
  title: "Sign in · SanaVieta CRM",
};

export default async function SignOnPage({
  searchParams,
}: PageProps<"/sign-on">) {
  const { error } = await searchParams;
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 px-5 py-8">
      <div className="flex items-center gap-0.5 text-[34px] font-bold tracking-[-.065em] text-[#1B6510]">
        <Image src="/icon.png" alt="" width={52} height={54} />
        <span>
          Sana<span className="text-[#6DA245]">Vrm</span>
        </span>
      </div>
      <div className="flex w-full max-w-104 flex-col gap-5 rounded-2xl border border-[#DFE6D6] bg-white px-8 py-9 text-center">
        <div className="flex flex-col gap-2">
          <h1 className="text-[28px] leading-tight font-bold">Sign in</h1>
          <p className="text-base text-[#4F5E4B]">
            Use your SanaVieta Google Workspace account.
          </p>
        </div>
        {error === "workspace" && (
          <p
            role="alert"
            className="rounded-[10px] border border-[#E5A8A2] bg-[#FDF1EF] px-4 py-3.5 text-left text-[15px] leading-snug text-[#8E1C12]"
          >
            That account isn't part of the SanaVieta Workspace. Choose your work
            account and try again.
          </p>
        )}
        <GoogleSignInButton signOn={handleGoogleSignOn} />
        <p className="text-sm text-[#4F5E4B]">
          Access is limited to SanaVieta staff. Can't sign in? Ask your
          Workspace admin.
        </p>
      </div>
    </main>
  );
}
