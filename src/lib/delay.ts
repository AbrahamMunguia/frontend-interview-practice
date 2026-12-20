export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Returns the item at `index`, wrapping around the end of the list. */
export function pickCyclic<TItem>(list: readonly TItem[], index: number): TItem {
  return list[index % list.length] as TItem;
}
