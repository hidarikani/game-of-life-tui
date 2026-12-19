import type { TextChildren } from "./types.ts";

export function parseTextChildren(children: TextChildren) {
  return Array.isArray(children) ? children : [children];
}
