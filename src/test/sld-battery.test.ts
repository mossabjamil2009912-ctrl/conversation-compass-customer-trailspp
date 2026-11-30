import { describe, expect, it } from "vitest";
import { batteryElectrical } from "@/lib/sld-data";
import { itemsFromLines, type QuoteLine } from "@/lib/report-items";

const battery: QuoteLine = { key: "BAT_HITHIUM_16K_HV", name: "بطارية هيثيوم", category: "batteries", qty: 4,
  specs: ["فولتية البطارية: 51.2 فولت", "عمق التفريغ: 95 %", "القدرة على التفريغ: 0.5C", "تيار الشحن والتفريغ القياسي للنظام: 157 أمبير؛ الحد الأقصى: 200 أمبير"] };
const controller: QuoteLine = { key: "ctrl_hithium_hv16", name: "كنترول", qty: 1 };
describe("SLD battery catalog electrical values", () => {
  it("uses module voltage and actual single-series bank voltage", () => {
    const q = batteryElectrical(itemsFromLines([battery, controller]), true);
    expect(q.nominal).toBe(51.2);
    expect(q.bankV).toBe(204.8);
  });
  it("does not multiply LV parallel battery voltage by quantity", () => {
    expect(batteryElectrical(itemsFromLines([battery]), false).bankV).toBe(51.2);
  });
  it("keeps ambiguous HV voltage unknown", () => {
    expect(batteryElectrical(itemsFromLines([battery]), true).bankV).toBeUndefined();
    expect(batteryElectrical(itemsFromLines([battery, { ...controller, qty: 2 }]), true).bankV).toBeUndefined();
  });
  it("uses actual catalog DoD rather than sizing DoD", () => {
    expect(batteryElectrical(itemsFromLines([battery]), true).dod).toBe(95);
    expect(batteryElectrical(itemsFromLines([{ ...battery, specs: [] }]), true).dod).toBeUndefined();
  });
  it("keeps standard and maximum currents distinct", () => {
    const q = batteryElectrical(itemsFromLines([battery]), true);
    expect(q.chargeA).toBe(157);
    expect(q.dischargeA).toBe(157);
    expect(q.maxA).toBe(200);
  });
  it("reads independent continuous charge/discharge currents", () => {
    const q = batteryElectrical(itemsFromLines([{ ...battery, specs: ["تيار الشحن / التفريغ المستمر : 188 / 200 أمبير"] }]), false);
    expect(q.chargeA).toBe(188);
    expect(q.dischargeA).toBe(200);
  });
  it("reads the discharge C-rate without guessing from hours", () => {
    expect(batteryElectrical(itemsFromLines([battery]), true).rate).toBe(0.5);
    expect(batteryElectrical(itemsFromLines([{ ...battery, specs: ["القدرة على التفريغ : ساعة واحدة"] }]), true).rate).toBeUndefined();
  });
});