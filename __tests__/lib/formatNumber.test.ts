/**
 * Tests for formatNumber(): compact display of visitor counts.
 */

import { formatNumber } from "@/app/lib/formatNumber";

describe("formatNumber()", () => {
  it.each([
    [0, "0"],
    [-5, "0"],
    [1, "1"],
    [999, "999"],
    [1000, "1k"],
    [1234, "1.2k"],
    [999_949, "999.9k"],
    [1_000_000, "1m"],
    [2_500_000, "2.5m"],
  ])("formats %d as %s", (input, expected) => {
    expect(formatNumber(input)).toBe(expected);
  });
});
