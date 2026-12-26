"use client";

import Image from "next/image";
import { useState } from "react";
import type { AuthUserDisplay } from "@/lib/auth-user-display";

export function ShellUserAvatar({
  avatarUrl,
  initials,
  displayName,
}: Pick<AuthUserDisplay, "avatarUrl" | "initials" | "displayName">) {
  const [imageFailed, setImageFailed] = useState(false);
  const showPhoto = avatarUrl && !imageFailed;

  if (showPhoto) {
    return (
      <Image
        src={avatarUrl}
        alt=""
        width={36}
        height={36}
        className="h-9 w-9 shrink-0 rounded-full object-cover"
        onError={() => setImageFailed(true)}
      />
    );
  }

  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1B6510] text-sm font-semibold text-white"
      aria-hidden={displayName ? undefined : true}
      title={displayName}
    >
      {initials}
    </span>
  );
}
