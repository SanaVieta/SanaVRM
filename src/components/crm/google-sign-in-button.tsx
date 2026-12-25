"use client";
import { Roboto } from "next/font/google";
import Image from "next/image";
import { useState } from "react";

const roboto = Roboto({ weight: "500", subsets: ["latin"] });

export function GoogleSignInButton() {
  const [pending, setPending] = useState(false);

  return (
    <button
      type="button"
      disabled={pending}
      aria-busy={pending}
      onClick={() => setPending(true)}
      className={`${roboto.className} flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-[10px] border border-[#747775] bg-white text-[15px] text-[#1F1F1F] hover:bg-[#F3F8EC] disabled:cursor-default disabled:hover:bg-white`}
    >
      <Image
        src="/google-sign-in.svg"
        alt=""
        width={20}
        height={20}
        aria-hidden
        className="shrink-0"
      />
      {pending ? "Redirecting to Google…" : "Sign in with Google"}
    </button>
  );
}
