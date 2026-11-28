import { describe, expect, it } from "vitest";
import { batteryChargeLevel } from "../src/battery";
import { getConfigForm, normalizeConfig, validateConfig } from "../src/config";
import { config } from "./fixtures";

describe("charge colours", () => {
  it.each([[0, "critical"], [9.99, "critical"], [10, "warning"], [19.99, "warning"], [20, "normal"], [100, "normal"]] as const)("classifies %s%% as %s", (soc, level) => {
    expect(batteryChargeLevel(soc)).toBe(level);
  });
  it("uses custom boundaries and rejects invalid sensor readings", () => {
    expect(batteryChargeLevel(30, 40, 30)).toBe("warning");
    expect(batteryChargeLevel(40, 40, 30)).toBe("normal");
    for (const value of [undefined, NaN, Infinity, -1, 101]) expect(batteryChargeLevel(value)).toBeUndefined();
  });

});

describe("appearance configuration", () => {
  it("normalizes cleared fields and preserves false/zero", () => {
    const normalized = normalizeConfig({ ...config, battery_soc_warning: null, battery_soc_critical: "", show_card_shadow: false, battery_color_by_soc_fill: null, battery_color_by_soc_percentage: "", battery_color_by_soc: null } as never);
    expect(normalized).toMatchObject({ battery_soc_warning: 20, battery_soc_critical: 10, show_card_shadow: false, battery_color_by_soc: false, battery_color_by_soc_fill: true, battery_color_by_soc_percentage: true });
    expect(() => validateConfig({ ...config, battery_soc_critical: 0 })).not.toThrow();
  });
  it.each([{ battery_soc_warning: 10 }, { battery_soc_critical: 21 }, { battery_soc_warning: Infinity }, { battery_soc_critical: -1 }, { battery_soc_warning: 101 }, { battery_soc_critical: "10" }, { battery_color_by_soc: "true" }, { show_card_shadow: "false" }, { battery_color_by_soc_fill: "true" }, { battery_color_by_soc_percentage: 0 }])("rejects invalid options %j", (options) => {
    expect(() => validateConfig({ ...config, ...options } as never)).toThrow();
  });
  it("localizes all controls and hides battery controls when the battery is hidden", () => {
    for (const locale of ["en", "de"]) {
      const form = getConfigForm(locale);
      for (const name of ["battery_color_by_soc", "battery_color_by_soc_fill", "battery_color_by_soc_percentage", "battery_soc_warning", "battery_soc_critical", "show_card_shadow"]) {
        expect(form.computeLabel({ name })).toBeTruthy(); expect(form.computeHelper({ name })).toBeTruthy();
      }
    }
    const schema = JSON.stringify(getConfigForm("en", { show_battery: false }).schema);
    expect(schema).not.toContain('battery_soc_warning'); expect(schema).not.toContain('battery_color_by_soc_fill'); expect(schema).not.toContain('battery_color_by_soc_percentage'); expect(schema).toContain('show_card_shadow');
  });
});
