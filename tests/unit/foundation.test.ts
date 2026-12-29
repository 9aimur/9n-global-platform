import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { statuses, statusLabels } from "@/lib/application-status";
import { parsePublicEnv } from "@/lib/env";
import { isCurrent } from "@/lib/navigation";
import { portalRedirect } from "@/lib/portal-access";

describe("settings", () => {
  it("stays hidden from search engines unless live is set explicitly", () => {
    expect(parsePublicEnv({}).stage).toBe("preview");
    expect(parsePublicEnv({ stage: "live" }).stage).toBe("live");
  });
  it("refuses wrong values", () => {
    expect(() => parsePublicEnv({ stage: "production" })).toThrow();
    expect(() => parsePublicEnv({ siteUrl: "not a link" })).toThrow();
  });
  it("removes a final slash", () => expect(parsePublicEnv({ siteUrl: "https://a.example/" }).siteUrl).toBe("https://a.example"));
});

describe("portal access", () => {
  it.each([["/admin", "/admin/login"], ["/admin/candidates/1", "/admin/login"], ["/admin/login/extra", "/admin/login"], ["/candidate", "/candidate/login"], ["/candidate/documents", "/candidate/login"]])("closes %s", (from, to) => expect(portalRedirect(from)).toBe(to));
  it.each(["/", "/candidates", "/administration", "/admin/login", "/candidate/login"])("leaves %s open", (path) => expect(portalRedirect(path)).toBeNull());
  it("lets signed-in users through", () => expect(portalRedirect("/admin/jobs", true)).toBeNull());
});

it("marks the right menu item", () => {
  expect(isCurrent("/about", "/")).toBe(false);
  expect(isCurrent("/circulars/mason", "/circulars")).toBe(true);
  expect(isCurrent("/candidates", "/candidate")).toBe(false);
});

it("names every status", () => statuses.forEach((s) => expect(statusLabels[s]).toBeTruthy()));

it("uses only colours from the brand sheet", () => {
  const allowed = new Set(["0F3F96", "F07D1A", "2E6BD1", "BFD3F5", "FFFFFF", "F4F6FA", "E2E7F0", "0B1F44", "3B4658", "6A7487"]);
  const files = [...readdirSync("src", { recursive: true, encoding: "utf8" }).filter((f) => /\.(tsx?|css)$/.test(f)).map((f) => join("src", f)), "brand/tokens.css"];
  const used = files.flatMap((f) => [...readFileSync(f, "utf8").matchAll(/#([0-9a-f]{6})\b/gi)].map((m) => m[1]!.toUpperCase()));
  expect(used.length).toBeGreaterThan(9);
  expect(used.filter((c) => !allowed.has(c))).toEqual([]);
});
