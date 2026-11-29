/**
 * Tests for the career journey timeline data.
 * No mocks needed - these are pure data integrity checks.
 */

import { timelineEntries } from "@/app/data/journey";

const VALID_ACCENTS = ["cyan", "amber", "rose"];
const VALID_KINDS = ["work", "education"];

describe("timelineEntries array", () => {
  it("is not empty", () => {
    expect(timelineEntries.length).toBeGreaterThan(0);
  });

  it("ends with the most recent entry, which is still ongoing", () => {
    expect(timelineEntries.at(-1)?.period).toMatch(/Present$/);
  });
});

describe("each timeline entry", () => {
  it.each(timelineEntries)("$title ($period) - has the required text fields", (entry) => {
    for (const field of [
      entry.title,
      entry.stage,
      entry.location,
      entry.period,
      entry.role,
      entry.narrative,
    ]) {
      expect(typeof field).toBe("string");
      expect(field.trim().length).toBeGreaterThan(0);
    }
  });

  it.each(timelineEntries)("$title ($period) - has a valid accent and kind", ({ accent, kind }) => {
    expect(VALID_ACCENTS).toContain(accent);
    expect(VALID_KINDS).toContain(kind);
  });

  it.each(timelineEntries)("$title ($period) - has a period of years", ({ period }) => {
    expect(period).toMatch(/^\d{4}(-(\d{4}|Present))?$/);
  });

  it.each(timelineEntries)("$title ($period) - has tags and highlights", ({ tags, highlights }) => {
    expect(tags.length).toBeGreaterThan(0);
    expect(highlights.length).toBeGreaterThan(0);
  });

  it.each(timelineEntries)("$title ($period) - does not mention Robot Framework", (entry) => {
    expect(JSON.stringify(entry)).not.toMatch(/robot framework/i);
  });
});
