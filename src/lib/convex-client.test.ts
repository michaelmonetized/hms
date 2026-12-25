import { describe, expect, test } from "vite-plus/test";
import { convexClientCreations, getConvexClient } from "./convex-client";

describe("convex client", () => {
  test("reuses one client for repeated provider renders", () => {
    const before = convexClientCreations();
    const first = getConvexClient("https://example.convex.cloud");
    const second = getConvexClient("https://example.convex.cloud");
    const third = getConvexClient("https://example.convex.cloud");
    expect(second).toBe(first);
    expect(third).toBe(first);
    expect(convexClientCreations() - before).toBe(1);
  });
});
