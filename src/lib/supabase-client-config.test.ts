import { describe, expect, it } from "vitest";

import { isSupabaseBrowserConfigured } from "./supabase-client-config";

describe("Supabase browser configuration", () => {
  it("requires both the project URL and publishable key", () => {
    expect(isSupabaseBrowserConfigured(undefined, "publishable-key")).toBe(false);
    expect(isSupabaseBrowserConfigured("https://example.supabase.co", undefined)).toBe(false);
    expect(isSupabaseBrowserConfigured(" ", "publishable-key")).toBe(false);
    expect(isSupabaseBrowserConfigured("https://example.supabase.co", "publishable-key")).toBe(
      true,
    );
  });
});
