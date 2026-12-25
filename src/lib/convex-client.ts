import { ConvexReactClient } from "convex/react";

let client: ConvexReactClient | null = null;
let clientUrl: string | null = null;
let created = 0;

/**
 * Shared Convex client
 * Reuses one websocket instead of constructing a new client on every provider render.
 */
export function getConvexClient(url: string): ConvexReactClient {
  if (!client || clientUrl !== url) {
    client = new ConvexReactClient(url);
    clientUrl = url;
    created += 1;
  }
  return client;
}

export function convexClientCreations(): number {
  return created;
}
