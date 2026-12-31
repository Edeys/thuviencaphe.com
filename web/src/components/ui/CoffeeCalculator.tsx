"use client";

import { useState } from "react";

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
    bloomFactor: 1.5,
    temp: "92–96 °C",
    grind: "Vừa – vừa thô (cỡ đường cát to)",
    time: "Ủ 45–60s · nhỏ giọt 5–7 phút",
    note: "Phù hợp Robusta rang mộc hoặc Fine Robusta uống đen đá / sữa đá.",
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
    defaultDose: 100,
    defaultRatio: 7,
    minRatio: 5,
    maxRatio: 9,
    stepRatio: 0.5,
    bloomFactor: 0,
    temp: "Ngăn mát 4–6 °C",
    grind: "Thô đều (tránh bùn mịn gây chát)",
    time: "Ủ lạnh 12–16 giờ",
    note: "Dùng pha đá, sữa tươi hoặc cam/chanh theo tỷ lệ 1 cốt : 1 nước/đá.",
  },
  {
    key: "cold-brew-nhe",
    label: "Cold Brew uống thẳng",
    defaultDose: 50,
    defaultRatio: 12,
    minRatio: 10,
    maxRatio: 15,
    stepRatio: 0.5,
    bloomFactor: 0,
    temp: "Ngăn mát 4–6 °C",
    grind: "Thô vừa – thô",
    time: "Ủ lạnh 12–16 giờ",
    note: "Lọc qua giấy lọc sau khi ủ để tách cặn dầu mịn, hậu vị sạch ngọt.",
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
    time: "25–32s (chuẩn) · 15–20s (Turbo 6 bar)",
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
    note: "Phơi nguyên quả nên lượng nước phải thoát lớn nhất; cần rải mỏng và đảo đều để phòng OTA.",
  },
  honey: {
    label: "Honey (Giữ lớp nhầy)",
    defaultFreshPerGreen: 4.6,
    parchmentFactor: 1.24,
    dryingSqmPer100KgFresh: 6.5,
    note: "Đã xát vỏ và phần lớn thịt quả; cần rải thoáng trong 48 giờ đầu để lớp nhầy se mặt đều.",
  },
  washed: {
    label: "Washed (Ướt tách nhầy)",
    defaultFreshPerGreen: 4.7,
    parchmentFactor: 1.22,
    dryingSqmPer100KgFresh: 5.5,
    note: "Tốc độ khô nhanh và đồng đều nhất; kiểm tra ẩm độ thóc và hoạt độ nước (aw) trước khi cất kho.",
  },
};

export default function CoffeeCalculator() {
  const [tab, setTab] = useState<"brew" | "farm">("brew");

  // Brew state
  const [presetKey, setPresetKey] = useState<BrewPresetKey>("phin-don");
  const preset =
    BREW_PRESETS.find((p) => p.key === presetKey) ?? BREW_PRESETS[0];
  const [dose, setDose] = useState<number>(preset.defaultDose);
  const [ratio, setRatio] = useState<number>(preset.defaultRatio);

  // Farm conversion state
  const [processType, setProcessType] = useState<ProcessType>("natural");
  const [freshKg, setFreshKg] = useState<number>(1000);
  const [freshPerGreen, setFreshPerGreen] = useState<number>(4.5);

  const selectPreset = (nextKey: BrewPresetKey) => {
    const next = BREW_PRESETS.find((p) => p.key === nextKey);
    if (!next) return;
    setPresetKey(nextKey);
    setDose(next.defaultDose);
    setRatio(next.defaultRatio);
  };

  const selectProcess = (nextProcess: ProcessType) => {
    setProcessType(nextProcess);
    setFreshPerGreen(PROCESS_CONFIG[nextProcess].defaultFreshPerGreen);
  };

  // Brew calculations
  const safeDose = Math.max(1, Number.isFinite(dose) ? dose : 0);
  const totalWaterOrYield = Math.round(safeDose * ratio);
  const bloomWater =
    preset.bloomFactor > 0 ? Math.round(safeDose * preset.bloomFactor) : 0;
  const remainingWater = Math.max(0, totalWaterOrYield - bloomWater);
  const estimatedLiquidYield =
    presetKey === "espresso"
      ? totalWaterOrYield
      : Math.max(0, Math.round(totalWaterOrYield - safeDose * 1.9));

  // Farm calculations
  const proc = PROCESS_CONFIG[processType];
  const safeFresh = Math.max(10, Number.isFinite(freshKg) ? freshKg : 0);
  const safeConv = Math.max(3.2, Math.min(7, freshPerGreen));
  const greenBeanKg = safeFresh / safeConv;
  const dryMaterialKg = greenBeanKg * proc.parchmentFactor;
  const grainProBags = Math.ceil(greenBeanKg / 60);
  const dryingAreaSqm = (safeFresh / 100) * proc.dryingSqmPer100KgFresh;

  return (
    <div>
      {/* Mode Switch Tabs — Hairline Editorial */}
      <div
        role="tablist"
        aria-label="Chọn loại công cụ tính"
        className="flex flex-wrap gap-2 border-b pb-5"
        style={{ borderColor: "var(--line)" }}
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "brew"}
          onClick={() => setTab("brew")}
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
          1. Tính tỷ lệ pha chế (Phin · Cold Brew · V60 · Espresso)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "farm"}
          onClick={() => setTab("farm")}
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
          2. Quy đổi Tươi → Nhân xanh (Nông hộ &amp; Xưởng)
        </button>
      </div>

      {tab === "brew" ? (
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          {/* Inputs */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="t-eyebrow">Bước 1 · Chọn phương pháp</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {BREW_PRESETS.map((item) => {
                  const active = item.key === presetKey;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => selectPreset(item.key)}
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
                    className="font-display text-[20px] font-semibold tabular-nums"
                    style={{ color: "var(--forest-ink)" }}
                  >
                    {safeDose} g
                  </span>
                </div>
                <div className="mt-2.5 flex items-center gap-3">
                  <input
                    id="brew-dose"
                    type="range"
                    min={presetKey === "phin-lon" || presetKey === "cold-brew-dam" ? 40 : 10}
                    max={presetKey === "phin-lon" || presetKey === "cold-brew-dam" ? 300 : 100}
                    step={1}
                    value={Math.min(
                      presetKey === "phin-lon" || presetKey === "cold-brew-dam" ? 300 : 100,
                      safeDose
                    )}
                    onChange={(e) => setDose(Number(e.target.value))}
                    className="w-full accent-[var(--cta)]"
                  />
                  <input
                    type="number"
                    min={5}
                    max={2000}
                    value={dose}
                    aria-label="Nhập số gram bột cà phê"
                    onChange={(e) => setDose(Number(e.target.value))}
                    className="w-24 rounded-lg border bg-[var(--card)] px-3 py-1.5 text-right font-mono text-[14px] text-[var(--fg)]"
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
                    Tỷ lệ pha (1 phần bột : {ratio} phần{" "}
                    {presetKey === "espresso" ? "nước cốt" : "nước"})
                  </label>
                  <span
                    className="font-display text-[20px] font-semibold tabular-nums"
                    style={{ color: "var(--accent)" }}
                  >
                    1 : {ratio}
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
                  <span>Đậm hơn (1:{preset.minRatio})</span>
                  <span>Nhẹ hơn (1:{preset.maxRatio})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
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
              Thông số đề xuất · {preset.label}
            </p>

            <div
              className="mt-5 grid grid-cols-2 gap-6 border-b pb-5"
              style={{ borderColor: "var(--line)" }}
            >
              <div>
                <p className="t-meta">Bột cà phê</p>
                <p className="mt-1 font-display text-[28px] font-semibold tabular-nums text-[var(--fg)]">
                  {safeDose} g
                </p>
              </div>
              <div>
                <p className="t-meta">
                  {presetKey === "espresso"
                    ? "Nước cốt thu (Yield)"
                    : "Tổng lượng nước"}
                </p>
                <p
                  className="mt-1 font-display text-[28px] font-semibold tabular-nums"
                  style={{ color: "var(--accent)" }}
                >
                  {totalWaterOrYield} g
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
                  <dd className="font-semibold tabular-nums text-[var(--fg)]">
                    ~{bloomWater} g (còn lại {remainingWater} g)
                  </dd>
                </div>
              )}
              <div
                className="flex justify-between gap-4 py-3"
                style={{ borderColor: "var(--line)" }}
              >
                <dt className="text-[var(--muted)]">
                  Nước cốt ước tính ra ly
                </dt>
                <dd className="font-semibold tabular-nums text-[var(--fg)]">
                  ~{estimatedLiquidYield} ml
                </dd>
              </div>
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
              <strong className="text-[var(--fg)]">Ghi chú:</strong> {preset.note}
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          {/* Farm Inputs */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="t-eyebrow">Bước 1 · Chọn phương pháp sơ chế</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(Object.keys(PROCESS_CONFIG) as ProcessType[]).map((key) => {
                  const active = key === processType;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => selectProcess(key)}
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
                    Khối lượng quả chín tươi đầu vào (kg)
                  </label>
                  <span
                    className="font-display text-[20px] font-semibold tabular-nums"
                    style={{ color: "var(--forest-ink)" }}
                  >
                    {safeFresh.toLocaleString("vi-VN")} kg
                  </span>
                </div>
                <div className="mt-2.5 flex items-center gap-3">
                  <input
                    id="fresh-kg"
                    type="range"
                    min={50}
                    max={5000}
                    step={50}
                    value={Math.min(5000, safeFresh)}
                    onChange={(e) => setFreshKg(Number(e.target.value))}
                    className="w-full accent-[var(--cta)]"
                  />
                  <input
                    type="number"
                    min={10}
                    max={100000}
                    value={freshKg}
                    aria-label="Nhập số kg quả cà phê tươi"
                    onChange={(e) => setFreshKg(Number(e.target.value))}
                    className="w-28 rounded-lg border bg-[var(--card)] px-3 py-1.5 text-right font-mono text-[14px] text-[var(--fg)]"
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
                    Tỷ lệ quy đổi thực tế (kg tươi / 1 kg nhân xanh)
                  </label>
                  <span
                    className="font-display text-[20px] font-semibold tabular-nums"
                    style={{ color: "var(--accent)" }}
                  >
                    {safeConv.toFixed(1)} : 1
                  </span>
                </div>
                <input
                  id="conv-ratio"
                  type="range"
                  min={3.8}
                  max={6.2}
                  step={0.1}
                  value={safeConv}
                  onChange={(e) => setFreshPerGreen(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[var(--cta)]"
                />
                <div className="t-meta mt-1 flex justify-between">
                  <span>Robusta nhân chắc (4.0–4.6)</span>
                  <span>Arabica / quả vỏ dày (5.0–6.0)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Farm Results */}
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
                  className="mt-1 font-display text-[28px] font-semibold tabular-nums"
                  style={{ color: "var(--accent)" }}
                >
                  {Math.round(greenBeanKg).toLocaleString("vi-VN")} kg
                </p>
              </div>
              <div>
                <p className="t-meta">
                  {processType === "natural"
                    ? "Quả khô nguyên vỏ (~12%)"
                    : "Cà phê thóc khô (~12%)"}
                </p>
                <p className="mt-1 font-display text-[28px] font-semibold tabular-nums text-[var(--fg)]">
                  {Math.round(dryMaterialKg).toLocaleString("vi-VN")} kg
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
                <dd className="font-semibold tabular-nums text-[var(--fg)]">
                  ~{grainProBags} bao
                </dd>
              </div>
              <div
                className="flex justify-between gap-4 py-3"
                style={{ borderColor: "var(--line)" }}
              >
                <dt className="text-[var(--muted)]">
                  Diện tích giàn phơi tham chiếu
                </dt>
                <dd className="font-semibold tabular-nums text-[var(--fg)]">
                  ~{Math.round(dryingAreaSqm).toLocaleString("vi-VN")} m²
                </dd>
              </div>
              <div
                className="flex justify-between gap-4 py-3"
                style={{ borderColor: "var(--line)" }}
              >
                <dt className="text-[var(--muted)]">Tỷ lệ thu hồi nhân</dt>
                <dd className="font-semibold tabular-nums text-[var(--fg)]">
                  {((1 / safeConv) * 100).toFixed(1)}% khối lượng tươi
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-[13.5px] leading-relaxed text-[var(--muted)]">
              <strong className="text-[var(--fg)]">Lưu ý thực địa:</strong>{" "}
              {proc.note} Tỷ lệ quy đổi thay đổi theo giống (TR4, Xanh lùn, Arabica), tỷ lệ quả chín thực tế và thời tiết vụ thu hoạch.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
