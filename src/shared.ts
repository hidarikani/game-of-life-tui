import type { TextChildren } from "./types.ts";
import type { GenericIssue } from "valibot";

import { getDotPath } from "valibot";

export function parseTextChildren(children: TextChildren) {
  return Array.isArray(children) ? children : [children];
}

export const parseIssues = (issues: GenericIssue[]): readonly string[] =>
  issues.map((issue) => {
    const path = getDotPath(issue);
    return path ? `${path}: ${issue.message}` : issue.message;
  });
