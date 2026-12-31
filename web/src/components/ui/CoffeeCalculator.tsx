"use client";

import { useRef, useState } from "react";

type BrewPresetKey =
  | "phin-don"
  | "phin-lon"
  | "cold-brew-dam"
  | "cold-brew-nhe"
  | "v60"
  | "espresso";

interface BrewPreset {
  key: BrewPresetKey;
  label: string;
  defaultDose: number;
  defaultRatio: number;
  minRatio: number;
  maxRatio: number;
  stepRatio: number;
  bloomFactor: number;
  temp: string;
  grind: string;
  time: string;
  note: string;
}

const BREW_PRESETS: BrewPreset[] = [
  {
    key: "phin-don",
    label: "Phin nhỏ (1 ly)",
    defaultDose: 25,
    defaultRatio: 4,
    minRatio: 3,
    maxRatio: 5.5,
    stepRatio: 0.5,
    bloomFactor: 1.2,
    temp: "92–96 °C",
    grind: "Vừa – vừa thô (cỡ đường cát to)",
    time: "Thử ủ 45 giây trước khi đặt nắp gài",
    note: "Tính cả nước ủ trong tổng nước. Nếu thêm nắp gài giữa hai lần rót, trừ bì lại trước khi cân riêng lượng nước còn lại.",
  },
  {
    key: "phin-lon",
    label: "Phin lớn (quán / bình)",
    defaultDose: 100,
    defaultRatio: 4,
    minRatio: 3,
    maxRatio: 5,
    stepRatio: 0.5,
    bloomFactor: 1.5,
    temp: "92–95 °C",
    grind: "Vừa thô đồng đều (ít bột mịn)",
    time: "Ủ 2 phút · nhỏ giọt 12–18 phút",
    note: "Rót nước làm 2 nhịp sau khi ủ nở để giữ nhiệt khối bột ổn định.",
  },
  {
    key: "cold-brew-dam",
    label: "Cold Brew cô đặc",
    defaultDose: 50,
    defaultRatio: 8,
    minRatio: 5,
    maxRatio: 9,
    stepRatio: 0.5,
    bloomFactor: 0,
    temp: "Ngăn mát ≤ 4 °C",
    grind: "Thô đều (tránh bùn mịn gây chát)",
    time: "Thử 14 giờ trong tủ lạnh",
    note: "Sau lọc, thử 60 g cốt với 30 g nước lạnh. Cân riêng lượng nước pha loãng.",
  },
  {
    key: "cold-brew-nhe",
    label: "Cold Brew uống thẳng",
    defaultDose: 50,
    defaultRatio: 11,
    minRatio: 10,
    maxRatio: 15,
    stepRatio: 0.5,
    bloomFactor: 0,
    temp: "Ngăn mát ≤ 4 °C",
    grind: "Thô vừa – thô",
    time: "Thử 14 giờ trong tủ lạnh",
    note: "Lọc bã, giữ lạnh và nếm trước khi thêm đá.",
  },
  {
    key: "v60",
    label: "Pour-over (V60 / Filter)",
    defaultDose: 15,
    defaultRatio: 16,
    minRatio: 14,
    maxRatio: 18,
    stepRatio: 0.5,
    bloomFactor: 2.5,
    temp: "90–94 °C",
    grind: "Vừa (cỡ muối ăn mịn)",
    time: "Ủ 45s · tổng 2:30–3:15 phút",
    note: "Dùng nước lọc cân bằng khoáng nhẹ (độ kiềm thấp) để mở hương sáng.",
  },
  {
    key: "espresso",
    label: "Espresso / Turbo",
    defaultDose: 18,
    defaultRatio: 2.2,
    minRatio: 1.5,
    maxRatio: 3.5,
    stepRatio: 0.1,
    bloomFactor: 0,
    temp: "91–93 °C",
    grind: "Mịn (điều chỉnh theo thời gian chảy)",
    time: "Ví dụ 25–32 giây với espresso thường",
    note: "Với Espresso, tỷ lệ 1:x tính theo khối lượng nước cốt thu được (yield).",
  },
];

type ProcessType = "natural" | "honey" | "washed";

const PROCESS_CONFIG: Record<
  ProcessType,
  {
    label: string;
    defaultFreshPerGreen: number;
    parchmentFactor: number;
    dryingSqmPer100KgFresh: number;
    note: string;
  }
> = {
  natural: {
    label: "Natural (Khô nguyên quả)",
    defaultFreshPerGreen: 4.5,
    parchmentFactor: 2.0,
    dryingSqmPer100KgFresh: 8.5,
    note: "Quả khô vẫn còn vỏ và thịt quả khô.",
  },
  honey: {
    label: "Honey (Giữ lớp nhầy)",
    defaultFreshPerGreen: 4.6,
    parchmentFactor: 1.24,
    dryingSqmPer100KgFresh: 6.5,
    note: "Khối lượng thóc còn phụ thuộc lượng nhầy được giữ lại.",
  },
  washed: {
    label: "Washed (Ướt tách nhầy)",
    defaultFreshPerGreen: 4.7,
    parchmentFactor: 1.22,
    dryingSqmPer100KgFresh: 5.5,
    note: "Thóc đã tách nhầy vẫn còn lớp trấu.",
  },
};

const fmt = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 }).format;

export default function CoffeeCalculator() {
  const [tab, setTab] = useState<"brew" | "farm">("brew");
  const brewTabRef = useRef<HTMLButtonElement>(null);
  const farmTabRef = useRef<HTMLButtonElement>(null);

  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (
      event.key === "ArrowRight" ||
      event.key === "ArrowLeft" ||
      event.key === "Home" ||
      event.key === "End"
    ) {
      event.preventDefault();
      const nextTab =
        event.key === "Home"
          ? "brew"
          : event.key === "End"
            ? "farm"
            : tab === "brew"
              ? "farm"
              : "brew";
      setTab(nextTab);
      (nextTab === "brew" ? brewTabRef : farmTabRef).current?.focus();
    }
  };

  // Brew state
  const [presetKey, setPresetKey] = useState<BrewPresetKey>("phin-don");
  const preset =
    BREW_PRESETS.find((p) => p.key === presetKey) ?? BREW_PRESETS[0];
  const [dose, setDose] = useState(String(preset.defaultDose));
  const [ratio, setRatio] = useState<number>(preset.defaultRatio);

  // Farm conversion state
  const [processType, setProcessType] = useState<ProcessType>("natural");
  const [freshKg, setFreshKg] = useState("1000");
  const [freshPerGreen, setFreshPerGreen] = useState<number>(4.5);

  const selectPreset = (nextKey: BrewPresetKey) => {
    const next = BREW_PRESETS.find((p) => p.key === nextKey);
    if (!next) return;
    setPresetKey(nextKey);
    setDose(String(next.defaultDose));
    setRatio(next.defaultRatio);
  };

  const selectProcess = (nextProcess: ProcessType) => {
    setProcessType(nextProcess);
    setFreshPerGreen(PROCESS_CONFIG[nextProcess].defaultFreshPerGreen);
  };

  // Espresso targets output mass. Other presets use input water mass.
  const grams = Number(dose);
  const doseValid = grams >= 5 && grams <= 2000 && Number.isInteger(grams * 10);
  const totalWaterOrYield = grams * ratio;
  const bloomWater = grams * preset.bloomFactor;
  const remainingWater = totalWaterOrYield - bloomWater;
  const espresso = presetKey === "espresso";
  const estimatedLiquidYield = Math.max(0, totalWaterOrYield - grams * 1.9);

  const proc = PROCESS_CONFIG[processType];
  const fresh = Number(freshKg);
  const freshValid = Number.isInteger(fresh) && fresh >= 10 && fresh <= 100000;
  const greenBeanKg = fresh / freshPerGreen;
  const dryMaterialKg = greenBeanKg * proc.parchmentFactor;
  const bags = Math.ceil(fresh * 10 / (60 * Math.round(freshPerGreen * 10)));
  const dryingAreaSqm = (fresh / 100) * proc.dryingSqmPer100KgFresh;

  return (
    <div>
      {/* Mode Switch Tabs — Hairline Editorial */}
      <div
        role="tablist"
        {...({ focusgroup: "tablist nomemory" } as Record<string, string>)}
        aria-label="Chọn loại công cụ tính"
        className="flex flex-wrap gap-2 border-b pb-5"
        style={{ borderColor: "var(--line)" }}
      >
        <button
          ref={brewTabRef}
          id="tab-brew"
          type="button"
          role="tab"
          tabIndex={tab === "brew" ? 0 : -1}
          aria-selected={tab === "brew"}
          {...(tab === "brew" ? ({ focusgroupstart: "" } as Record<string, string>) : {})}
          onClick={() => setTab("brew")}
          onKeyDown={onTabKeyDown}
          className="cursor-pointer rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors"
          style={
            tab === "brew"
              ? {
                  background: "var(--forest)",
                  borderColor: "var(--forest)",
                  color: "#ffffff",
                }
              : {
                  background: "var(--bg)",
                  borderColor: "var(--line)",
                  color: "var(--fg)",
                }
          }
        >
          1. Tỷ lệ pha
        </button>
        <button
          ref={farmTabRef}
          id="tab-farm"
          type="button"
          role="tab"
          tabIndex={tab === "farm" ? 0 : -1}
          aria-selected={tab === "farm"}
          {...(tab === "farm" ? ({ focusgroupstart: "" } as Record<string, string>) : {})}
          onClick={() => setTab("farm")}
          onKeyDown={onTabKeyDown}
          className="cursor-pointer rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors"
          style={
            tab === "farm"
              ? {
                  background: "var(--forest)",
                  borderColor: "var(--forest)",
                  color: "#ffffff",
                }
              : {
                  background: "var(--bg)",
                  borderColor: "var(--line)",
                  color: "var(--fg)",
                }
          }
        >
          2. Quả tươi → Nhân
        </button>
      </div>

      {tab === "brew" ? (
        <div
          role="tabpanel"
          aria-labelledby="tab-brew"
          className="mt-8 grid gap-10 lg:grid-cols-12"
        >
          {/* Inputs */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="t-eyebrow">Chọn cách pha</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {BREW_PRESETS.map((item) => {
                  const active = item.key === presetKey;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => selectPreset(item.key)}
                      aria-pressed={active}
                      className="cursor-pointer rounded-full border px-3.5 py-1.5 text-[13.5px] font-medium transition-colors"
                      style={
                        active
                          ? {
                              background: "var(--cta)",
                              borderColor: "var(--cta)",
                              color: "#ffffff",
                            }
                          : {
                              background: "var(--bg)",
                              borderColor: "var(--line)",
                              color: "var(--fg)",
                            }
                      }
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className="space-y-5 border-t pt-6"
              style={{ borderColor: "var(--line)" }}
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <label
                    htmlFor="brew-dose"
                    className="font-heading text-[14px] font-semibold text-[var(--fg)]"
                  >
                    Khối lượng bột cà phê (gram)
                  </label>
                  <span
                    className="shrink-0 whitespace-nowrap font-display text-[20px] font-semibold tabular-nums"
                    style={{ color: "var(--forest-ink)" }}
                  >
                    {doseValid ? fmt(grams) : "—"} g
                  </span>
                </div>
                <div className="mt-2.5 flex items-center gap-3">
                  <input
                    id="brew-dose"
                    type="range"
                    min={5}
                    max={Math.max(preset.defaultDose * 4, doseValid ? grams : 0)}
                    step={0.1}
                    value={doseValid ? grams : preset.defaultDose}
                    onChange={(e) => setDose(e.target.value)}
                    className="min-w-0 w-full accent-[var(--cta)]"
                  />
                  <input
                    type="number"
                    inputMode="decimal"
                    min={5}
                    max={2000}
                    step={0.1}
                    aria-invalid={!doseValid}
                    aria-describedby={!doseValid ? "brew-dose-error" : undefined}
                    value={dose}
                    aria-label="Nhập số gram bột cà phê"
                    onChange={(e) => setDose(e.target.value)}
                    className="tvcp-input w-24 shrink-0 rounded-lg border bg-[var(--card)] px-3 py-1.5 text-right font-mono text-[14px] text-[var(--fg)]"
                    style={{ borderColor: "var(--line)" }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <label
                    htmlFor="brew-ratio"
                    className="font-heading text-[14px] font-semibold text-[var(--fg)]"
                  >
                    Tỷ lệ giữa bột và{" "}
                    {espresso ? "cốt thu" : "nước rót"}
                  </label>
                  <span
                    className="shrink-0 whitespace-nowrap font-display text-[20px] font-semibold tabular-nums"
                    style={{ color: "var(--accent)" }}
                  >
                    1 : {fmt(ratio)}
                  </span>
                </div>
                <input
                  id="brew-ratio"
                  type="range"
                  min={preset.minRatio}
                  max={preset.maxRatio}
                  step={preset.stepRatio}
                  value={ratio}
                  onChange={(e) => setRatio(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[var(--cta)]"
                />
                <div className="t-meta mt-1 flex justify-between">
                  <span>Đậm hơn (1:{fmt(preset.minRatio)})</span>
                  <span>Nhẹ hơn (1:{fmt(preset.maxRatio)})</span>
                </div>
              </div>
            </div>
          </div>

          {!doseValid ? (
            <p
              id="brew-dose-error"
              role="alert"
              aria-live="polite"
              className="rounded-xl border border-[var(--accent)] bg-[var(--accent-bg)] p-5 text-[14.5px] font-medium text-[var(--fg)] lg:col-span-6"
            >
              Nhập từ 5 đến 2.000 g bột, tối đa một chữ số thập phân.
            </p>
          ) : (
            <div
              className="rounded-r-xl border-l-[3px] p-6 lg:col-span-6"
              style={{
                background: "var(--surface)",
                borderColor: "var(--forest-ink)",
              }}
            >
              <p
                className="font-heading text-[11.5px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: "var(--forest-ink)" }}
              >
                Ví dụ tính theo gam · {preset.label}
              </p>

              <div
                className="mt-5 grid grid-cols-2 gap-6 border-b pb-5"
                style={{ borderColor: "var(--line)" }}
              >
                <div>
                  <p className="t-meta">Bột cà phê</p>
                  <p className="mt-1 font-display text-[19px] break-words sm:text-[26px] font-semibold tabular-nums text-[var(--fg)]">
                    {doseValid ? fmt(grams) : "—"} g
                  </p>
                </div>
                <div>
                  <p className="t-meta">
                    {presetKey === "espresso"
                      ? "Cốt cần thu"
                      : "Nước rót vào"}
                  </p>
                  <p
                    className="mt-1 font-display text-[19px] break-words sm:text-[26px] font-semibold tabular-nums"
                    style={{ color: "var(--accent)" }}
                  >
                    {fmt(totalWaterOrYield)} g
                  </p>
                </div>
              </div>

              <dl
                className="divide-y text-[14.5px]"
                style={{ borderColor: "var(--line)" }}
              >
                {bloomWater > 0 && (
                  <div
                    className="flex justify-between gap-4 py-3"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <dt className="text-[var(--muted)]">Nước ủ nở (Bloom)</dt>
                    <dd className="text-right font-semibold tabular-nums text-[var(--fg)]">
                      {fmt(bloomWater)} g (còn {fmt(remainingWater)} g)
                    </dd>
                  </div>
                )}
                {!espresso && (
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[var(--muted)]">Cốt ước tính sau lọc</dt>
                    <dd className="font-semibold tabular-nums">≈ {fmt(estimatedLiquidYield)} g</dd>
                  </div>
                )}
                <div
                  className="flex justify-between gap-4 py-3"
                  style={{ borderColor: "var(--line)" }}
                >
                  <dt className="text-[var(--muted)]">Nhiệt độ nước</dt>
                  <dd className="font-semibold text-[var(--fg)]">{preset.temp}</dd>
                </div>
                <div
                  className="flex justify-between gap-4 py-3"
                  style={{ borderColor: "var(--line)" }}
                >
                  <dt className="text-[var(--muted)]">Cỡ xay tham chiếu</dt>
                  <dd className="text-right font-semibold text-[var(--fg)]">
                    {preset.grind}
                  </dd>
                </div>
                <div
                  className="flex justify-between gap-4 py-3"
                  style={{ borderColor: "var(--line)" }}
                >
                  <dt className="text-[var(--muted)]">Thời gian mục tiêu</dt>
                  <dd className="text-right font-semibold text-[var(--fg)]">
                    {preset.time}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-[13.5px] leading-relaxed text-[var(--muted)]">
                {preset.note}{" "}
                {!espresso && "Ước tính cốt bằng lượng nước rót trừ 1,9 g cho mỗi gam bột. Đây là giả định minh họa, lượng thực thu cần cân lại."}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div
          role="tabpanel"
          aria-labelledby="tab-farm"
          className="mt-8 grid gap-10 lg:grid-cols-12"
        >
          {/* Farm Inputs */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="t-eyebrow">Chọn cách sơ chế</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(Object.keys(PROCESS_CONFIG) as ProcessType[]).map((key) => {
                  const active = key === processType;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => selectProcess(key)}
                      aria-pressed={active}
                      className="cursor-pointer rounded-full border px-3.5 py-1.5 text-[13.5px] font-medium transition-colors"
                      style={
                        active
                          ? {
                              background: "var(--cta)",
                              borderColor: "var(--cta)",
                              color: "#ffffff",
                            }
                          : {
                              background: "var(--bg)",
                              borderColor: "var(--line)",
                              color: "var(--fg)",
                            }
                      }
                    >
                      {PROCESS_CONFIG[key].label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className="space-y-5 border-t pt-6"
              style={{ borderColor: "var(--line)" }}
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <label
                    htmlFor="fresh-kg"
                    className="font-heading text-[14px] font-semibold text-[var(--fg)]"
                  >
                    Quả tươi đầu vào (kg)
                  </label>
                  <span
                    className="shrink-0 whitespace-nowrap font-display text-[20px] font-semibold tabular-nums"
                    style={{ color: "var(--forest-ink)" }}
                  >
                    {freshValid ? fmt(fresh) : "—"} kg
                  </span>
                </div>
                <div className="mt-2.5 flex items-center gap-3">
                  <input
                    id="fresh-kg"
                    type="range"
                    min={10}
                    max={Math.max(5000, freshValid ? fresh : 0)}
                    step={1}
                    value={freshValid ? fresh : 1000}
                    onChange={(e) => setFreshKg(e.target.value)}
                    className="min-w-0 w-full accent-[var(--cta)]"
                  />
                  <input
                    type="number"
                    inputMode="numeric"
                    min={10}
                    max={100000}
                    value={freshKg}
                    aria-invalid={!freshValid}
                    aria-describedby={!freshValid ? "fresh-kg-error" : undefined}
                    aria-label="Nhập số kg quả cà phê tươi"
                    onChange={(e) => setFreshKg(e.target.value)}
                    className="tvcp-input w-28 shrink-0 rounded-lg border bg-[var(--card)] px-3 py-1.5 text-right font-mono text-[14px] text-[var(--fg)]"
                    style={{ borderColor: "var(--line)" }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <label
                    htmlFor="conv-ratio"
                    className="font-heading text-[14px] font-semibold text-[var(--fg)]"
                  >
                    Quả tươi cho 1 kg nhân (kg)
                  </label>
                  <span
                    className="shrink-0 whitespace-nowrap font-display text-[20px] font-semibold tabular-nums"
                    style={{ color: "var(--accent)" }}
                  >
                    {fmt(freshPerGreen)} : 1
                  </span>
                </div>
                <input
                  id="conv-ratio"
                  type="range"
                  min={3.8}
                  max={6.2}
                  step={0.1}
                  value={freshPerGreen}
                  onChange={(e) => setFreshPerGreen(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[var(--cta)]"
                />
                <div className="t-meta mt-1 flex justify-between">
                  <span>3,8 kg tươi</span>
                  <span>6,2 kg tươi</span>
                </div>
              </div>
            </div>
          </div>

          {!freshValid ? (
            <p
              id="fresh-kg-error"
              role="alert"
              aria-live="polite"
              className="rounded-xl border border-[var(--accent)] bg-[var(--accent-bg)] p-5 text-[14.5px] font-medium text-[var(--fg)] lg:col-span-6"
            >
              Nhập số kg nguyên từ 10 đến 100.000.
            </p>
          ) : (
            <div
              className="rounded-r-xl border-l-[3px] p-6 lg:col-span-6"
              style={{
                background: "var(--surface)",
                borderColor: "var(--forest-ink)",
              }}
            >
              <p
                className="font-heading text-[11.5px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: "var(--forest-ink)" }}
              >
                Ước tính đầu ra · {proc.label}
              </p>

              <div
                className="mt-5 grid grid-cols-2 gap-6 border-b pb-5"
                style={{ borderColor: "var(--line)" }}
              >
                <div>
                  <p className="t-meta">Nhân xanh thành phẩm (~12% ẩm)</p>
                  <p
                    className="mt-1 font-display text-[19px] break-words sm:text-[26px] font-semibold tabular-nums"
                    style={{ color: "var(--accent)" }}
                  >
                    {fmt(greenBeanKg)} kg
                  </p>
                </div>
                <div>
                  <p className="t-meta">
                    {processType === "natural"
                      ? "Quả khô nguyên vỏ (~12%)"
                      : "Cà phê thóc khô (~12%)"}
                  </p>
                  <p className="mt-1 font-display text-[19px] break-words sm:text-[26px] font-semibold tabular-nums text-[var(--fg)]">
                    {fmt(dryMaterialKg)} kg
                  </p>
                </div>
              </div>

              <dl
                className="divide-y text-[14.5px]"
                style={{ borderColor: "var(--line)" }}
              >
                <div
                  className="flex justify-between gap-4 py-3"
                  style={{ borderColor: "var(--line)" }}
                >
                  <dt className="text-[var(--muted)]">
                    Số bao kín cản ẩm (loại 60 kg nhân)
                  </dt>
                  <dd className="text-right font-semibold tabular-nums text-[var(--fg)]">
                    {bags} bao
                  </dd>
                </div>
                <div
                  className="flex justify-between gap-4 py-3"
                  style={{ borderColor: "var(--line)" }}
                >
                  <dt className="text-[var(--muted)]">
                    Diện tích giàn phơi tham chiếu
                  </dt>
                  <dd className="text-right font-semibold tabular-nums text-[var(--fg)]">
                    ≈ {fmt(dryingAreaSqm)} m²
                  </dd>
                </div>
                <div
                  className="flex justify-between gap-4 py-3"
                  style={{ borderColor: "var(--line)" }}
                >
                  <dt className="text-[var(--muted)]">Tỷ lệ thu hồi nhân</dt>
                  <dd className="text-right font-semibold tabular-nums text-[var(--fg)]">
                    {fmt(100 / freshPerGreen)}% khối lượng tươi
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-[13.5px] leading-relaxed text-[var(--muted)]">
                {proc.note} Ví dụ này giả định khối lượng khô bằng {fmt(proc.parchmentFactor)} lần
                khối lượng nhân và dùng {fmt(proc.dryingSqmPer100KgFresh)} m² giàn cho mỗi 100 kg quả tươi.
                Thay tỷ lệ tươi/nhân bằng số đã cân của lô tương tự. Số bao được làm tròn lên.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
