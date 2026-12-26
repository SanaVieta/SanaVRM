import { describe, expect, it } from "vitest";
import { getAuthUserDisplay } from "@/lib/auth-user-display";

describe("getAuthUserDisplay", () => {
  it("reads Google avatar and name from user_metadata", () => {
    const profile = getAuthUserDisplay({
      id: "1",
      aud: "authenticated",
      created_at: "",
      app_metadata: {},
      user_metadata: {
        full_name: "Alex Rivera",
        avatar_url: "https://lh3.googleusercontent.com/a/example",
      },
    });

    expect(profile.displayName).toBe("Alex Rivera");
    expect(profile.avatarUrl).toBe(
      "https://lh3.googleusercontent.com/a/example",
    );
    expect(profile.initials).toBe("AR");
  });

  it("falls back to picture, email, and initials when name is missing", () => {
    const profile = getAuthUserDisplay({
      id: "1",
      aud: "authenticated",
      created_at: "",
      app_metadata: {},
      user_metadata: {
        picture: "https://lh3.googleusercontent.com/a/pic",
      },
      email: "staff@sanavieta.com",
    });

    expect(profile.displayName).toBe("staff");
    expect(profile.avatarUrl).toBe("https://lh3.googleusercontent.com/a/pic");
    expect(profile.initials).toBe("S");
  });
});
