export function getMessageOptionsPosition(
  rect: DOMRect,
  menuHeight = 160,
  menuWidth = 260,
) {
  const viewportHeight = window.innerHeight;
  const viewportWidth = window.innerWidth;

  const spaceBelow = viewportHeight - rect.bottom;
  const spaceAbove = rect.top;

  const showAbove = spaceBelow < menuHeight && spaceAbove > spaceBelow;

  const top = showAbove ? rect.top - menuHeight + 8 : rect.bottom + 8;

  const left = Math.min(rect.left, viewportWidth - menuWidth - 8);

  return { top, left };
}
