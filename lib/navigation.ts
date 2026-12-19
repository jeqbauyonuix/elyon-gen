export type PageLayout = {
  sections: { id: string; top: number }[];
  width: number;
  height: number;
  header: number;
  scrollHeight: number;
};

export function activeSection(layout: PageLayout, y: number, hash: string) {
  const { sections, width, height, header, scrollHeight } = layout;
  const bottom = scrollHeight - height - 2;
  if (y >= bottom) {
    // Several anchors can share the last scroll position on tall screens.
    const target = sections.find(
      ({ top, id }) => top >= bottom + header && hash === `#${id}`,
    );
    return target?.id ?? (bottom > 0 ? "contact" : "home");
  }

  const marker = Math.max(header + 1, Math.min(width, height) * 0.35);
  return sections.findLast(({ top }) => top <= y + marker)?.id ?? "home";
}
