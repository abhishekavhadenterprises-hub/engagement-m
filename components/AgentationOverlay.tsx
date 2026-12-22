"use client";

import { Agentation } from "agentation";

/**
 * Dev-only Agentation annotation toolbar wired to the local MCP server.
 * Excluded completely in production builds via the NODE_ENV guard.
 */
export function AgentationOverlay() {
  if (process.env.NODE_ENV !== "development") {
    return null;
  }

  return <Agentation endpoint="http://localhost:4747" />;
}
