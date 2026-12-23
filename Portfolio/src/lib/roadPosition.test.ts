import { expect, test } from "vitest";
import { roadPosition } from "./roadPosition";

const at = (scrollY: number) =>
  roadPosition({
    scrollY,
    viewport: 1000,
    pageHeight: 5200,
    sectionTops: [1000, 1500, 3000, 4500],
    stops: [100, 300, 500, 700],
  });

test("hidden on the first screen", () => expect(at(0).visible).toBe(false));
test("parked at Jobs when its link is clicked", () =>
  expect(at(1000)).toEqual({ x: 100, active: 0, visible: true }));
test("halfway between two links", () =>
  expect(at(1150)).toEqual({ x: 200, active: 0, visible: true }));
test("the link lights up on arrival", () =>
  expect(at(1300)).toEqual({ x: 300, active: 1, visible: true }));
test("parked for the length of a section", () => expect(at(2300).x).toBe(300));
test("reaches Contact at the end of the page", () =>
  expect(at(4200)).toEqual({ x: 700, active: 3, visible: true }));
