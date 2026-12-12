// The theme plane lives in the opening sky; native scrolling carries it out of view.
// Return the lower edge of the painted banner plus roof clearance in world units.
export function layoutSkyAnnouncements({ width, scale, heroBottom, wide }) {
  const flight = document.querySelector('.sky-flight');
  if (!flight) return heroBottom;
  const place = (el, x, y, w, h) => Object.assign(el.style, {
    left: `${x}px`, top: `${y}px`, width: `${w}px`, height: h ? `${h}px` : 'auto',
  });
  if (wide) {
    const top = Math.max(135, Math.min(195 * scale, innerHeight * .22), (heroBottom - 525) * scale * .44);
    place(flight, 840 * scale, top, 540 * scale, 151 * scale);
    // Reserve the painted banner and a sliver of sky above the school roof.
    return (top + 24) / scale + 540 * .18;
  }
  const top = heroBottom * scale + 12;
  const fw = Math.min(475, width * .9);
  place(flight, (width - fw) / 2, top, fw, fw * .28);
  // Align the roof with the bottom of the painted banner, excluding transparent space.
  return (top + fw * .18 + 23) / scale;
}
