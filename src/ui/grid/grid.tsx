import { Box, Text } from "ink";
import { useEngine } from "../../context/engine/engine.tsx";
import { UNMEASURED } from "./messages.ts";
import { Empty } from "../empty/empty.tsx";
export function Grid() {
  const { snapshot, boxRef } = useEngine();

  let content = <Empty>{UNMEASURED}</Empty>;

  if (snapshot !== null) {
    content = <Text wrap="truncate">{snapshot}</Text>;
  }

  return (
    <Box
      ref={boxRef}
      flexGrow={1}
      overflow="hidden"
    >
      {content}
    </Box>
  );
}
