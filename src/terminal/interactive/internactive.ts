import { renderRoot } from "../../ui/root.tsx";
import { createStdinBridge } from "../stdin/stdin-bridge.ts";

export async function enterInteractiveMode() {
  const bridge = createStdinBridge();
  try {
    const app = renderRoot(bridge.stdin);
    await app.waitUntilExit();
  } finally {
    bridge.stop();
  }

  // Ink's stdin handling keeps the Deno event loop alive after unmount, so
  // the process must exit explicitly.
  process.exit(0);
}
