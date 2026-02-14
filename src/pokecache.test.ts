import { Cache } from "./pokecache.js";
import { describe, expect, test } from "vitest";

describe("Cache", () => {
  test("should reap old entries", async () => {
    const cache = new Cache(500);

    cache.add("key", "value");
    expect(cache.get("key")).toBe("value");

    await new Promise((resolve) => setTimeout(resolve, 600));

    expect(cache.get("key")).toBeUndefined();

    cache.stopReapLoop(); 
  });
});
