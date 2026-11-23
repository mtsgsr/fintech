import { describe, expect, it } from "vitest";
import {
  formatDisplayDate,
  formatISODate,
  formatShortChartDate,
  getDaysAgoISO,
  getMonthRange,
} from "../date";

describe("date utilities", () => {
  it("formats local dates as YYYY-MM-DD", () => {
    expect(formatISODate(new Date(2026, 0, 5))).toBe("2026-01-05");
    expect(formatISODate(new Date(2026, 10, 22))).toBe("2026-11-22");
  });

  it("computes days ago relative to a reference date", () => {
    const ref = new Date(2026, 2, 10); // Mar 10, 2026
    expect(getDaysAgoISO(0, ref)).toBe("2026-03-10");
    expect(getDaysAgoISO(10, ref)).toBe("2026-02-28");
  });

  it("does not overflow on month-end dates like March 31", () => {
    const march31 = new Date(2026, 2, 31);
    const feb = getMonthRange(-1, march31);
    expect(feb).toEqual({
      start: "2026-02-01",
      end: "2026-02-28",
      label: "February",
    });
  });

  it("handles leap year February correctly", () => {
    const march31Leap = new Date(2024, 2, 31);
    const feb = getMonthRange(-1, march31Leap);
    expect(feb.start).toBe("2024-02-01");
    expect(feb.end).toBe("2024-02-29");
  });

  it("formats display and chart dates in English", () => {
    expect(formatDisplayDate("2026-11-22 14:30:00")).toBe("Nov 22, 2026");
    expect(formatShortChartDate("2026-11-22")).toBe("Nov 22");
  });
});
