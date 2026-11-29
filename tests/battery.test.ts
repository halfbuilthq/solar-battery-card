import { describe, expect, it } from "vitest";
import { batteryEnergy, estimateBattery, formatForecastTime } from "../src/battery";

const now = new Date("2026-10-11T12:00:00Z");
function hours(soc: number, power: number, reserve = 10): number | undefined {
  const forecast = estimateBattery(soc, power, 5.12, reserve, now);
  return forecast && "time" in forecast ? (forecast.time.getTime() - now.getTime()) / 3_600_000 : undefined;
}

describe("absolute SOC battery model", () => {
  it("uses total capacity for charging and subtracts reserve only for discharging", () => {
    const energy = batteryEnergy(50, 5.12, 10)!;
    expect(energy.usableKwh).toBeCloseTo(4.608);
    expect(energy.toFullKwh).toBeCloseTo(2.56);
    expect(energy.aboveReserveKwh).toBeCloseTo(2.048);
    expect(hours(50, 1)).toBeCloseTo(2.56);
    expect(hours(50, -1)).toBeCloseTo(2.048);
    expect(hours(50, 1, 20)).toBe(hours(50, 1, 0));
    expect(hours(50, -1, 0)).toBeCloseTo(2.56);
    expect(hours(50, -1, 20)).toBeCloseTo(1.536);
  });
  it("handles full, reserve and below-reserve states", () => {
    expect(estimateBattery(100, 1, 5.12, 10, now)).toBeUndefined();
    expect(estimateBattery(10, -1, 5.12, 10, now)).toEqual({ kind: "at_reserve" });
    expect(estimateBattery(5, 0, 5.12, 10, now)).toEqual({ kind: "at_reserve" });
    expect(estimateBattery(5, 1, 5.12, 10, now)?.kind).toBe("full");
    expect(estimateBattery(100, -1, 5.12, 10, now)?.kind).toBe("reserve");
  });
  it.each([-0.05, 0, 0.05])("suppresses estimates at idle power %s", power => {
    expect(estimateBattery(50, power, 5.12, 10, now)).toBeUndefined();
  });
  it.each([undefined, NaN, Infinity, -1, 101])("rejects invalid SOC %s", soc => {
    expect(estimateBattery(soc, 1, 5.12, 10, now)).toBeUndefined();
  });
  it.each([undefined, NaN, Infinity, -Infinity])("rejects invalid power %s", power => {
    expect(estimateBattery(50, power, 5.12, 10, now)).toBeUndefined();
  });
  it.each([0, -1, NaN, Infinity])("rejects invalid total capacity %s", capacity => {
    expect(estimateBattery(50, 1, capacity, 10, now)).toBeUndefined();
  });
  it.each([-1, 100, NaN, Infinity])("rejects invalid reserve %s", reserve => {
    expect(estimateBattery(50, 1, 5.12, reserve, now)).toBeUndefined();
  });
  it("rejects invalid or overflowing dates", () => {
    expect(estimateBattery(50, 1, 5.12, 10, new Date(NaN))).toBeUndefined();
    expect(estimateBattery(50, 1, Number.MAX_VALUE, 10, now)).toBeUndefined();
  });
});

describe("forecast dates", () => {
  it("keeps compact captions short while preserving full date formatting for tooltips", () => {
    const now = new Date("2026-10-30T20:43:00Z");
    const later = new Date("2026-10-31T04:33:00Z");
    const compact = formatForecastTime(later, "de-DE", now, "Europe/Berlin", true);
    expect(compact).toMatch(/^31\.10\., 0?5:33$/);
    expect(formatForecastTime(later, "de-DE", now, "Europe/Berlin")).toContain("2026");
    expect(formatForecastTime(new Date("2026-10-30T21:00:00Z"), "de-DE", now, "Europe/Berlin", true)).toBe("22:00");
  });

  it("retains the year in compact captions across New Year and uses the HA timezone", () => {
    const now = new Date("2026-12-31T20:00:00Z");
    const nextYear = new Date("2027-01-01T04:00:00Z");
    expect(formatForecastTime(nextYear, "de-DE", now, "Europe/Berlin", true)).toContain("2027");
    const sameYear = new Date("2026-10-11T14:00:00Z");
    const evening = new Date("2026-10-11T12:00:00Z");
    expect(formatForecastTime(sameYear, "en-US", evening, "UTC", true)).toBe("2:00 PM");
    expect(formatForecastTime(sameYear, "en-US", evening, "Australia/Sydney", true)).toContain("10/12");
  });
  it("shows a date across midnight, including the year across New Year", () => {
    const now = new Date("2026-12-31T23:00:00Z");
    expect(formatForecastTime(new Date("2026-12-31T23:30:00Z"), "en-US", now, "UTC")).toBe("11:30 PM");
    expect(formatForecastTime(new Date("2027-01-01T01:00:00Z"), "en-US", now, "UTC")).toContain("Jan 1, 2027");
    expect(formatForecastTime(new Date("2027-01-01T01:00:00Z"), "de-DE", now, "UTC")).toContain("2027");
  });
  it("uses the Home Assistant timezone to decide whether the calendar day changed", () => {
    const now = new Date("2026-10-11T12:00:00Z");
    const later = new Date("2026-10-11T14:00:00Z");
    expect(formatForecastTime(later, "en-US", now, "UTC")).toBe("2:00 PM");
    expect(formatForecastTime(later, "en-US", now, "Australia/Sydney")).toContain("Oct 12, 2026");
  });
});

describe("Home Assistant regional preferences", () => {
  const now = new Date("2026-11-29T20:00:00Z");
  const later = new Date("2026-12-01T22:00:00Z");
  it.each([["DMY", "02/12", "02/12/2026"], ["MDY", "12/02", "12/02/2026"], ["YMD", "12/02", "2026/12/02"]] as const)("honours %s independently of the UI language", (date_format, compact, full) => {
    const preferences = { date_format, time_format: "24" };
    expect(formatForecastTime(later, "en-US", now, "Australia/Sydney", true, preferences)).toBe(`${compact}, 09:00`);
    expect(formatForecastTime(later, "en-US", now, "Australia/Sydney", false, preferences)).toBe(`${full}, 09:00`);
  });
  it("respects 12/24 hour clocks independently of date order", () => {
    const sameDay = new Date("2026-11-29T23:00:00Z");
    expect(formatForecastTime(sameDay, "en-US", now, "Australia/Sydney", true, { time_format: "24" })).toBe("10:00");
    expect(formatForecastTime(sameDay, "en-US", now, "Australia/Sydney", true, { time_format: "12" })).toBe("10:00 AM");
    expect(formatForecastTime(new Date("2026-11-30T13:00:00Z"), "en-US", now, "Australia/Sydney", true, { date_format: "DMY", time_format: "24" })).toBe("01/12, 00:00");
  });
  it("uses regional language formats when selected", () => {
    expect(formatForecastTime(later, "en-AU", now, "Australia/Sydney", true, { date_format: "language", time_format: "24" })).toBe("02/12, 09:00");
    expect(formatForecastTime(later, "en-US", now, "Australia/Sydney", true, { date_format: "language", time_format: "24" })).toBe("12/02, 09:00");
  });
  it("keeps the year when an explicit date order crosses New Year", () => {
    expect(formatForecastTime(new Date("2027-01-01T00:00:00Z"), "en-US", new Date("2026-12-31T00:00:00Z"), "UTC", true, { date_format: "DMY", time_format: "24" })).toBe("01/01/2027, 00:00");
  });
});
