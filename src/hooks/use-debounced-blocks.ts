import { useEffect, useRef, useState } from "react";
import type { Block } from "@/lib/content";

export function useDebouncedBlocks(
  entityId: string,
  initial: Block[],
  persist: (blocks: Block[]) => void,
): [Block[], (blocks: Block[]) => void] {
  const [held, setHeld] = useState({ id: entityId, blocks: initial });
  const skip = useRef(true);
  const persistRef = useRef(persist);
  persistRef.current = persist;

  if (held.id !== entityId) {
    setHeld({ id: entityId, blocks: initial });
    skip.current = true;
  }

  const blocks = held.id === entityId ? held.blocks : initial;

  useEffect(() => {
    if (skip.current) {
      skip.current = false;
      return;
    }
    const timer = window.setTimeout(() => persistRef.current(blocks), 600);
    return () => window.clearTimeout(timer);
  }, [blocks]);

  return [blocks, (next) => setHeld({ id: entityId, blocks: next })];
}
