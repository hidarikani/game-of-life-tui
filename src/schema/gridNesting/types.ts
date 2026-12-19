import type { GridNestingSchema } from "./gridNesting.ts";
import type { InferIssue, InferOutput } from "valibot";

export type GridNesting = InferOutput<typeof GridNestingSchema>;
export type GridNestingIssue = InferIssue<typeof GridNestingSchema>;
