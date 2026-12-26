import { describe, expect, test, vi } from "vite-plus/test";
import { createLocalPersister } from "./persist";
import { addPage, emptyState } from "./store";

describe("local persister", () => {
  test("coalesces rapid workspace writes into one localStorage set", () => {
    vi.useFakeTimers();
    try {
      const sets: string[] = [];
      const persister = createLocalPersister({
        setItem: (_key, value) => {
          sets.push(value);
        },
      });
      let state = emptyState();
      for (let i = 0; i < 20; i++) {
        state = addPage(state, { title: `Page ${i}`, slug: `page-${i}` }).next;
        persister.schedule(state);
      }
      expect(sets).toHaveLength(0);
      vi.advanceTimersByTime(300);
      expect(sets).toHaveLength(1);
      expect(persister.writes()).toBe(1);
      persister.schedule(state);
      vi.advanceTimersByTime(300);
      expect(sets).toHaveLength(1);
    } finally {
      vi.useRealTimers();
    }
  });
});
