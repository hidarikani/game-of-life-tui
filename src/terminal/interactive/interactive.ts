import { renderRoot } from "../../ui/root.tsx";

export async function enterInteractiveMode() {
  const app = renderRoot();
  await app.waitUntilExit();
}
