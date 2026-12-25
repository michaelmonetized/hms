import { STORAGE_KEY, type HMSState } from "./store";

export const LOCAL_SAVE_DELAY_MS = 300;

type StorageLike = Pick<Storage, "setItem">;

/**
 * Debounced local persister
 * Coalesces rapid workspace writes and skips identical payloads.
 */
export function createLocalPersister(
  storage: StorageLike,
  delayMs = LOCAL_SAVE_DELAY_MS,
): {
  schedule: (state: HMSState) => void;
  flush: () => void;
  writes: () => number;
} {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let pending: HMSState | null = null;
  let lastRaw = "";
  let writeCount = 0;

  const write = (state: HMSState) => {
    const raw = JSON.stringify(state);
    if (raw === lastRaw) return;
    lastRaw = raw;
    storage.setItem(STORAGE_KEY, raw);
    writeCount += 1;
  };

  return {
    schedule(state) {
      pending = state;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        if (!pending) return;
        const next = pending;
        pending = null;
        write(next);
      }, delayMs);
    },
    flush() {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      if (!pending) return;
      const next = pending;
      pending = null;
      write(next);
    },
    writes() {
      return writeCount;
    },
  };
}
