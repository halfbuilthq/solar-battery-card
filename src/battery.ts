import type { HomeAssistant } from "./types";

/** Unknown/out-of-range readings must not imply a healthy or empty battery. */
export function batteryChargeLevel(soc: number | undefined, warning = 20, critical = 10): "normal" | "warning" | "critical" | undefined {
  if (soc === undefined || !Number.isFinite(soc) || soc < 0 || soc > 100) return undefined;
  return soc < critical ? "critical" : soc < warning ? "warning" : "normal";
}

/** Absolute SOC, with reserve expressed on the same 0–100% scale. */
export function batteryEnergy(
  soc: number | undefined,
  capacityKwh: number,
  reserve: number
): { usableKwh: number; toFullKwh: number; aboveReserveKwh: number } | undefined {
  if (soc === undefined || !Number.isFinite(soc) || soc < 0 || soc > 100 ||
      !Number.isFinite(capacityKwh) || capacityKwh <= 0 ||
      !Number.isFinite(reserve) || reserve < 0 || reserve >= 100) return undefined;
  return {
    usableKwh: capacityKwh * ((100 - reserve) / 100),
    toFullKwh: capacityKwh * ((100 - soc) / 100),
    aboveReserveKwh: capacityKwh * (Math.max(soc - reserve, 0) / 100)
  };
}

export type BatteryForecast =
  | { kind: "full" | "reserve"; time: Date }
  | { kind: "at_reserve" };

export function estimateBattery(
  soc: number | undefined,
  powerKw: number | undefined,
  capacityKwh: number,
  reserve = 0,
  now = new Date()
): BatteryForecast | undefined {
  const energy = batteryEnergy(soc, capacityKwh, reserve);
  if (!energy || powerKw === undefined || !Number.isFinite(powerKw) || !Number.isFinite(now.getTime())) {
    return undefined;
  }
  if (powerKw <= 0.05 && energy.aboveReserveKwh === 0) return { kind: "at_reserve" };
  const kind = powerKw > 0.05 ? "full" : powerKw < -0.05 ? "reserve" : undefined;
  if (!kind) return undefined;
  const remainingKwh = kind === "full" ? energy.toFullKwh : energy.aboveReserveKwh;
  if (remainingKwh <= 0) return undefined;
  const time = new Date(now.getTime() + remainingKwh / Math.abs(powerKw) * 3_600_000);
  return Number.isFinite(time.getTime()) ? { kind, time } : undefined;
}

/** Respect HA's separate date, clock and timezone preferences, including browser defaults. */
export function formatForecastTime(
  time: Date,
  locale?: string,
  now = new Date(),
  timeZone?: string,
  compact = false,
  preferences?: HomeAssistant["locale"]
): string {
  const zone = preferences?.time_zone === "local" ? undefined : timeZone;
  const dateLocale = preferences?.date_format === "system" ? undefined : locale;
  const clockLocale = preferences?.time_format === "system" ? undefined : locale;
  const hourCycle = preferences?.time_format === "24" ? "h23"
    : preferences?.time_format === "12" ? "h12" : undefined;
  const clock = new Intl.DateTimeFormat(clockLocale, {
    timeZone: zone, hour: "numeric", minute: "2-digit", ...(hourCycle ? { hourCycle } : {})
  }).format(time);
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" });
  if (day.format(time) === day.format(now)) return clock;
  const year = new Intl.DateTimeFormat("en", { timeZone: zone, year: "numeric" });
  const includeYear = !compact || year.format(time) !== year.format(now);
  const order = preferences?.date_format;
  const explicitOrder = order === "DMY" || order === "MDY" || order === "YMD";
  const formatter = new Intl.DateTimeFormat(dateLocale, {
    timeZone: zone,
    ...(includeYear ? { year: "numeric" as const } : {}),
    month: compact || explicitOrder ? "2-digit" : "short",
    day: compact || explicitOrder ? "2-digit" : "numeric"
  });
  let date = formatter.format(time);
  if (explicitOrder) {
    const parts = formatter.formatToParts(time);
    const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
    const separator = parts.find(part => part.type === "literal")?.value ?? "/";
    const keys = order === "DMY" ? ["day", "month", "year"]
      : order === "MDY" ? ["month", "day", "year"] : ["year", "month", "day"];
    date = keys.filter(key => key !== "year" || includeYear).map(key => values[key]).join(separator);
  }
  return `${date}, ${clock}`;
}
