import type { Pattern } from "@cell-auto/game-of-life-engine";

export interface Props {
  pattern: Pattern | null;
  generation: number | null;
}
