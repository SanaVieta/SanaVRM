import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import SignOnPage from "@/app/sign-on/page";

vi.mock("next/font/google", () => ({
  Roboto: () => ({ className: "roboto" }),
}));
vi.mock("next/image", () => ({
  default: (props: { src: string; alt: string }) => createElement("img", props),
}));
vi.mock("@/app/actions/auth", () => ({
  handleGoogleSignOn: async () => {},
}));

async function renderPage(query: Record<string, string>) {
  const page = await SignOnPage({
    params: Promise.resolve({}),
    searchParams: Promise.resolve(query),
  });
  return renderToStaticMarkup(page);
}

describe("sign-on page", () => {
  it("offers Google sign-in with no error by default", async () => {
    const html = await renderPage({});
    expect(html).toContain("Sign in with Google");
    expect(html).not.toContain('role="alert"');
  });

  it("explains a rejected non-Workspace account", async () => {
    const html = await renderPage({ error: "workspace" });
    expect(html).toContain('role="alert"');
    expect(html).toContain("part of the SanaVieta Workspace");
  });

  it("ignores unknown error values", async () => {
    const html = await renderPage({ error: "<script>" });
    expect(html).not.toContain('role="alert"');
    expect(html).not.toContain("<script>");
  });
});
