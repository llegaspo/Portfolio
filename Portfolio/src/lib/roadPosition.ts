export type RoadInput = {
  scrollY: number;
  viewport: number;
  pageHeight: number;
  /** Where each section starts, from the top of the page. */
  sectionTops: number[];
  /** The middle of each link, from the left edge. */
  stops: number[];
};

export type RoadState = {
  /** Where the middle of the small jeepney goes. */
  x: number;
  /** Which section is being read. */
  active: number;
  visible: boolean;
};

const clamp = (value: number) => Math.max(0, Math.min(1, value));

/**
 * The jeepney stays parked under a section's link while it's being read. It drives
 * on as the next section comes up, and that link lights up when it arrives.
 */
export function roadPosition({
  scrollY,
  viewport,
  pageHeight,
  sectionTops,
  stops,
}: RoadInput): RoadState {
  let active = 0;
  let x =
    -60 + (stops[0] + 60) * clamp((scrollY - viewport * 0.4) / (viewport * 0.3));

  for (let i = 1; i < sectionTops.length; i++) {
    const distance = sectionTops[i] - scrollY;
    // Where the drive ends. The last section may never reach the top of the screen.
    const end = Math.max(
      viewport * 0.2,
      viewport - (pageHeight - sectionTops[i]) + 2,
    );
    // Where it starts. Never before the previous section has reached the top.
    const previousHeight = sectionTops[i] - sectionTops[i - 1];
    const start = Math.max(
      end + 1,
      Math.min(Math.max(viewport * 0.55, end + viewport * 0.2), previousHeight),
    );
    const progress = clamp((start - distance) / (start - end));
    if (progress > 0) x = stops[i - 1] + (stops[i] - stops[i - 1]) * progress;
    if (progress === 1) active = i;
  }

  return { x, active, visible: scrollY > viewport * 0.45 };
}
