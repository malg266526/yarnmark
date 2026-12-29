export type PatternsEditionGroup<TPattern extends { editionYear: number }> = {
  year: number;
  patterns: TPattern[];
};

export const toChronologicalEditions = <TPattern extends { editionYear: number }>(
  groups: Map<number, TPattern[]>
): PatternsEditionGroup<TPattern>[] =>
  [...groups.entries()].sort(([yearA], [yearB]) => yearA - yearB).map(([year, patterns]) => ({ year, patterns }));

export const groupPatternsByEdition = <TPattern extends { editionYear: number }>(
  patterns: TPattern[]
): PatternsEditionGroup<TPattern>[] => {
  const groups = new Map<number, TPattern[]>();

  patterns.forEach((pattern) => {
    groups.set(pattern.editionYear, [...(groups.get(pattern.editionYear) ?? []), pattern]);
  });

  return toChronologicalEditions(groups);
};
