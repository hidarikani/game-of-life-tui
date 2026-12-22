import type { WorldSnapshot } from "../../../next/types.ts";
import type { Props } from "./types.ts";
import type { ReactNode } from "react";

import { useCallback, useMemo, useState } from "react";

import { usePatternLib } from "../../../context/pattern/pattern.tsx";
import { genErrPatternNotFound } from "../../../messages.ts";
import { PickPattern } from "../pick/pick/pickPattern.tsx";
import { PlacePattern } from "../place/place/placePattern.tsx";

export function PatternWizard({ onCancel, onSubmit }: Props) {
  const [key, setKey] = useState<string | null>(null);
  const [generationIndex, setGenerationIndex] = useState<number | null>(null);
  const patternLib = usePatternLib();

  const isSelectionComplete = key !== null && generationIndex !== null;

  const handleCancel = useCallback(() => {
    onCancel();
  }, [onCancel]);

  const handlePickSubmit = useCallback((key: string, generation: number) => {
    setKey(key);
    setGenerationIndex(generation);
  }, []);

  const handlePlaceSubmit = useCallback(
    (worldSnapshot: WorldSnapshot) => {
      onSubmit(worldSnapshot);
    },
    [onSubmit],
  );

  const patternPlacementFragment = useMemo(() => {
    if (!isSelectionComplete) {
      return null;
    }

    const pattern = patternLib.getPatternByKey(key);
    if (pattern === null) {
      throw new Error(genErrPatternNotFound(key));
    }

    const generation = pattern.generations[generationIndex];

    return (
      <PlacePattern
        grid={generation}
        onCancel={handleCancel}
        onSubmit={handlePlaceSubmit}
      />
    );
  }, [
    isSelectionComplete,
    patternLib,
    key,
    generationIndex,
    handleCancel,
    handlePlaceSubmit,
  ]);

  const visibleStep: ReactNode = isSelectionComplete ? (
    patternPlacementFragment
  ) : (
    <PickPattern onCancel={handleCancel} onSubmit={handlePickSubmit} />
  );

  return <>{visibleStep}</>;
}
