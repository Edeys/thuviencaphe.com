"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";

type MethodKey = "phin" | "espresso" | "pour-over" | "cold-brew";
type TasteKey =
  | "sour-thin"
  | "sour-and-bitter"
  | "bitter-dry"
  | "weak-astringent"
  | "heavy-muddy"
  | "flat-muted";
type FlowKey = "fast" | "normal" | "slow";

interface DiagnosisOutput {
  zone: string;
  summary: string;
  steps: string[];
  checkAlso: string;
}

const METHODS: { key: MethodKey; label: string; baseline: string }[] = [
  { key: "phin", label: "Phin Việt Nam", baseline: "Gợi ý chuẩn: 25 g bột / 100 g nước · chảy 4–6 phút" },
  { key: "espresso", label: "Espresso", baseline: "Gợi ý chuẩn: 18 g bột / 36–40 g dịch · 25–32 giây" },
  { key: "pour-over", label: "Pour-over (V60)", baseline: "Gợi ý chuẩn: 15 g bột / 240 g nước · 2:30–3:15 phút" },
  { key: "cold-brew", label: "Cold Brew", baseline: "Gợi ý chuẩn: tỷ lệ 1:8 đến 1:11 · ủ mát 12–16 giờ" },
];

const TASTES: { key: TasteKey; label: string; hint: string }[] = [
  {
    key: "sour-thin",
    label: "Chua gắt, mặn nhẹ, mỏng nước",
    hint: "Vị chua sắc nổi lên sớm, hậu vị ngắn và thiếu độ ngọt nền.",
  },
  {
    key: "sour-and-bitter",
    label: "Vừa chua gắt vừa đắng chát khô",
    hint: "Hai cảm giác đối lập xuất hiện cùng lúc trong một ngụm.",
  },
  {
    key: "bitter-dry",
    label: "Đắng gắt, chát khô lưỡi",
    hint: "Hậu vị rát, khô miệng kéo dài và lấn át hương thơm.",
  },
  {
    key: "weak-astringent",
    label: "Loãng nước nhưng vẫn khô chát",
    hint: "Cảm giác nhạt độ đậm (TDS thấp) nhưng đọng vị chát ở cuống lưỡi.",
  },
  {
    key: "heavy-muddy",
    label: "Quá đậm đặc, nặng cổ, khó tách hương",
    hint: "Dịch quá sánh hoặc quá đặc, uống nhanh ngán dù không hẳn bị cháy.",
  },
  {
    key: "flat-muted",
    label: "Phẳng vị, nhạt hương dù chảy đúng nhịp",
    hint: "Không quá chua cũng không quá chát nhưng thiếu sức sống và độ ngọt.",
  },
];

const FLOWS: { key: FlowKey; label: string }[] = [
  { key: "fast", label: "Chảy nhanh hơn chuẩn" },
  { key: "normal", label: "Đúng nhịp tham khảo" },
  { key: "slow", label: "Chảy chậm / bị nghẹt" },
];

function diagnose(
  method: MethodKey,
  taste: TasteKey,
  flow: FlowKey
): DiagnosisOutput {
  if (taste === "sour-and-bitter") {
    const methodHint =
      method === "espresso"
        ? "Giảm cỡ xay mịn quá mức 1–2 nấc, đánh tơi bột đều trước khi nén phẳng và kiểm tra dòng chảy không bị phun lệch."
        : method === "phin"
          ? "Nới thô nhẹ cỡ xay để giảm bột mịn gây nghẹt cục bộ, lắc phẳng mặt bột và không nén nắp gài quá chặt."
          : "Rây bớt bột siêu mịn nếu cối xay tạo nhiều fines, rót nước nhẹ đều và tránh khuấy mạnh làm bùn bít giấy lọc.";
    return {
      zone: "Chiết xuất không đồng đều (Chảy lệch dòng — Channeling)",
      summary:
        "Một phần khối bột bị nước xuyên qua quá mạnh gây đắng chát (chiết quá mức), trong khi phần còn lại ít tiếp xúc nước gây chua gắt (chiết thiếu).",
      steps: [
        methodHint,
        "Kiểm tra ngày rang: hạt rang mới 1–2 ngày còn quá nhiều khí CO₂ dễ đẩy nước lệch dòng; nên để hạt nghỉ degas đủ ngày.",
        "Giữ cố định lượng bột/nước và chỉ đổi độ mịn + thao tác rải bột trước khi thử lại.",
      ],
      checkAlso:
        "Nếu hạt lẫn nhiều hạt chưa chín (Quaker) hoặc rang không đều tâm, vị chua chát lẫn lộn cũng có thể xuất hiện dù kỹ thuật pha ổn định.",
    };
  }

  if (taste === "sour-thin") {
    const step1 =
      method === "cold-brew"
        ? "Kéo dài thêm 2–3 giờ ủ (trong ngăn mát ≤ 4 °C) hoặc xay mịn hơn 1 nấc nhẹ."
        : flow === "fast"
          ? "Xay mịn hơn 1–2 nấc để kéo dài thời gian tiếp xúc nước về đúng nhịp chuẩn."
          : "Tăng nhẹ tỷ lệ nước (ví dụ từ 1:2 lên 1:2,3 với espresso, hoặc từ 1:4 lên 1:4,5 với phin) và kiểm tra nước pha đủ 92–95 °C.";
    return {
      zone: "Chiết xuất thiếu (Under-extraction)",
      summary:
        "Các axit tan nhanh đã ra sớm nhưng nhóm đường và chất tạo độ tròn vị chưa kịp hòa tan đầy đủ vào tách.",
      steps: [
        step1,
        method === "phin"
          ? "Tráng nóng phin kỹ trước khi cho bột và ủ nở (bloom) đủ 40–45 giây với lượng nước gấp ~1,2 lần bột."
          : "Đảm bảo toàn bộ bề mặt bột thấm ướt đều ngay từ giai đoạn ủ nở đầu tiên.",
        "Chỉ tăng một biến (cỡ xay hoặc tỷ lệ nước) rồi nếm đối chứng khi tách nguội về ~55–60 °C.",
      ],
      checkAlso:
        "Nếu đang dùng nước có độ kiềm cực thấp (như nước cất/RO chưa bù khoáng) với hạt rang quá sáng, cảm giác chua sắc sẽ nổi mạnh hơn bình thường.",
    };
  }

  if (taste === "bitter-dry") {
    const step1 =
      method === "cold-brew"
        ? "Xay thô hơn để giảm bột mịn, rút ngắn thời gian ngâm 2 giờ và lọc kỹ lại qua giấy lọc để bỏ cặn bùn."
        : flow === "slow"
          ? "Nới thô hơn 1–2 nấc để nước thoát thoáng hơn và đưa thời gian chảy về đúng khung chuẩn."
          : "Hạ nhiệt độ nước xuống 88–91 °C (nhất là với hạt rang vừa đậm đến đậm) hoặc giảm nhẹ tỷ lệ nước.";
    return {
      zone: "Chiết xuất quá mức (Over-extraction)",
      summary:
        "Nước đã kéo quá sâu nhóm hợp chất đắng và polyphenol gây cảm giác khô chát ở lưỡi và hậu vị rát.",
      steps: [
        step1,
        method === "phin"
          ? "Kiểm tra không đè nắp gài quá chặt và dừng hứng cốt ngay khi dòng chảy chuyển nhạt, tránh vắt kiệt giọt cuối."
          : "Rút ngắn nhẹ thời gian chiết hoặc giảm lượng khuấy/lắc trong quá trình pha.",
        "So sánh lại màu hạt: nếu hạt rang quá đậm có đốm cháy bề mặt, hạ nhiệt độ nước sẽ giúp giảm vị khét rõ nhất.",
      ],
      checkAlso:
        "Phân biệt vị đắng chát do chiết xuất quá mức với lỗi rang cháy mặt (scorching) hoặc nhân lỗi hạt mốc/sâu.",
    };
  }

  if (taste === "weak-astringent") {
    return {
      zone: "Đậm độ thấp (TDS thấp) nhưng hiệu suất chiết cao (EY% cao)",
      summary:
        "Tỷ lệ nước trên bột quá nhiều khiến ly bị nhạt mỏng, nhưng cỡ xay quá mịn hoặc ngâm quá lâu vẫn kéo ra chất chát khô.",
      steps: [
        "Tăng lượng bột (hoặc giảm lượng nước pha) để thu hẹp tỷ lệ pha về khung đậm hơn.",
        "Đồng thời nới thô hơn 1 nấc (hoặc giảm thời gian ngâm với Cold Brew) để tránh chiết sâu phần chát khô.",
        "Cân lại cả lượng bột vào và lượng dịch thu được để khóa công thức chuẩn cho lần pha sau.",
      ],
      checkAlso:
        "Đây là minh chứng rõ nhất cho việc độ đậm (TDS%) và mức chiết xuất (EY%) là hai đại lượng khác nhau.",
    };
  }

  if (taste === "heavy-muddy") {
    return {
      zone: "Nồng độ quá cao (TDS cao) hoặc quá nhiều cặn mịn",
      summary:
        "Tỷ lệ bột quá dày so với lượng nước (hoặc lọc kém nhiều bột mịn) làm tách nặng nề, che mất độ trong của hương vị.",
      steps: [
        "Thử thêm 10–25 g nước nóng (hoặc nước lạnh với Cold Brew) trực tiếp vào tách để kiểm tra xem vị có mở rộng hơn không.",
        "Lần pha sau tăng tỷ lệ nước rộng hơn một nấc (ví dụ phin từ 1:3,5 lên 1:4,5; Cold Brew từ 1:6 lên 1:8).",
        "Kiểm tra độ đồng đều cối xay; với phin hoặc lọc lưới kim loại, cân nhắc lọc lại qua giấy nếu muốn tách trong hơn.",
      ],
      checkAlso:
        "Nếu pha cho cà phê sữa đá, cốt đậm hơn bình thường là có chủ đích để cân sữa và đá — chỉ cần nếm thử sau khi đã phối sữa đá.",
    };
  }

  return {
    zone: "Nghi vấn nước pha độ kiềm cao hoặc hạt đã giảm độ tươi",
    summary:
      "Khi thời gian chảy và tỷ lệ đều hợp lý nhưng tách vẫn phẳng, thiếu ngọt và mất hương, nguyên nhân thường nằm ngoài cỡ xay.",
    steps: [
      "Thử pha cùng loại hạt bằng một chai nước suối có độ kiềm (HCO₃⁻) và tổng khoáng vừa phải để so sánh trực tiếp với nước máy/nước lọc đang dùng.",
      "Kiểm tra ngày rang và cách bảo quản túi: hạt rang xay sẵn mở túi lâu ngày sẽ bay gần hết hương thơm dù chiết xuất đúng kỹ thuật.",
      "Kiểm tra vệ sinh dụng cụ (lưới phin, gioăng máy espresso, bình ủ Cold Brew) vì dầu cà phê cũ oxy hóa làm bệt toàn bộ mùi vị.",
    ],
    checkAlso:
      "Trong một số trường hợp, mẻ rang bị hầm nhiệt (baked) cũng tạo cảm giác phẳng vị, thiếu ngọt dù pha chuẩn xác.",
  };
}

export default function ExtractionCompass() {
  const [method, setMethod] = useState<MethodKey>("phin");
  const [taste, setTaste] = useState<TasteKey>("sour-thin");
  const [flow, setFlow] = useState<FlowKey>("fast");

  // Optional EY% Calculator state
  const [dose, setDose] = useState("18");
  const [yieldWeight, setYieldWeight] = useState("36");
  const [tds, setTds] = useState("10.0");

  const diagnosis = useMemo(
    () => diagnose(method, taste, flow),
    [method, taste, flow]
  );

  const eyStats = useMemo(() => {
    const d = Number.parseFloat(dose);
    const y = Number.parseFloat(yieldWeight);
    const t = Number.parseFloat(tds);
    if (!Number.isFinite(d) || !Number.isFinite(y) || !Number.isFinite(t) || d <= 0 || y <= 0 || t <= 0) {
      return null;
    }
    const ey = (y * t) / d;
    const ratio = y / d;
    let band = "Vùng tham chiếu phổ biến (18–22%)";
    if (ey < 18) band = "Thiên về vùng chiết xuất thấp (< 18%)";
    else if (ey > 22) band = "Thiên về vùng chiết xuất cao (> 22%)";
    return { ey, ratio, band };
  }, [dose, yieldWeight, tds]);

  const activeMethod = METHODS.find((m) => m.key === method) ?? METHODS[0];

  function resetAll() {
    setMethod("phin");
    setTaste("sour-thin");
    setFlow("fast");
    setDose("18");
    setYieldWeight("36");
    setTds("10.0");
  }

  return (
    <div className="space-y-10">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Diagnostic Inputs */}
        <div className="space-y-6 lg:col-span-7">
          <div className="flex items-start justify-between gap-3 border-b pb-3" style={{ borderColor: "var(--line)" }}>
            <h2 className="font-display text-[19px] font-semibold text-[var(--fg)]">
              1. Chọn phương pháp và biểu hiện trong tách
            </h2>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap pt-1 text-[13px] font-medium text-[var(--muted)] hover:text-[var(--fg)]"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Đặt lại
            </button>
          </div>

          <fieldset className="space-y-2.5">
            <legend className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              Dụng cụ pha đang dùng
            </legend>
            <div className="flex flex-wrap gap-2">
              {METHODS.map((m) => (
                <label
                  key={m.key}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-[14px] font-medium transition-colors"
                  style={
                    method === m.key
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
                  <input
                    type="radio"
                    name="diag-method"
                    value={m.key}
                    checked={method === m.key}
                    onChange={() => setMethod(m.key)}
                    className="sr-only"
                  />
                  <span>{m.label}</span>
                </label>
              ))}
            </div>
            <p className="text-[13.5px] text-[var(--muted)]">{activeMethod.baseline}</p>
          </fieldset>

          <fieldset className="space-y-2.5">
            <legend className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              Tốc độ dòng chảy / thời gian chiết thực tế
            </legend>
            <div className="flex flex-wrap gap-2">
              {FLOWS.map((f) => (
                <label
                  key={f.key}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13.5px] font-medium transition-colors"
                  style={
                    flow === f.key
                      ? {
                          background: "var(--accent-bg)",
                          borderColor: "var(--accent)",
                          color: "var(--fg)",
                        }
                      : {
                          background: "var(--bg)",
                          borderColor: "var(--line)",
                          color: "var(--muted)",
                        }
                  }
                >
                  <input
                    type="radio"
                    name="diag-flow"
                    value={f.key}
                    checked={flow === f.key}
                    onChange={() => setFlow(f.key)}
                    className="tvcp-control size-3.5"
                  />
                  <span>{f.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="space-y-2.5">
            <legend className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              Vị nổi bật nhất khi nếm ở nhiệt độ ấm (~55–60 °C)
            </legend>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {TASTES.map((t) => {
                const selected = taste === t.key;
                return (
                  <label
                    key={t.key}
                    className="flex cursor-pointer items-start gap-2.5 rounded-xl border p-3.5 transition-colors"
                    style={
                      selected
                        ? {
                            background: "var(--accent-bg)",
                            borderColor: "var(--accent)",
                          }
                        : {
                            background: "var(--surface)",
                            borderColor: "var(--line)",
                          }
                    }
                  >
                    <input
                      type="radio"
                      name="diag-taste"
                      value={t.key}
                      checked={selected}
                      onChange={() => setTaste(t.key)}
                      className="tvcp-control mt-1 size-4 shrink-0"
                    />
                    <span>
                      <span className="block text-[14.5px] font-semibold text-[var(--fg)]">
                        {t.label}
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-[var(--muted)]">
                        {t.hint}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Right: Live Diagnostic Result */}
        <div className="lg:col-span-5">
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border p-6"
            style={{ background: "var(--surface)", borderColor: "var(--line)" }}
          >
            <p className="t-eyebrow">2. Giả thuyết ưu tiên kiểm tra</p>
            <h3 className="mt-1.5 font-display text-[20px] font-semibold leading-snug text-[var(--fg)]">
              {diagnosis.zone}
            </h3>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--muted)]">
              {diagnosis.summary}
            </p>

            <div
              className="mt-5 border-t pt-4"
              style={{ borderColor: "var(--line)" }}
            >
              <p
                className="font-heading text-[12px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: "var(--forest-ink)" }}
              >
                Thứ tự chỉnh thử (chỉ đổi 1 biến mỗi lần)
              </p>
              <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-[14.5px] leading-relaxed text-[var(--fg)]">
                {diagnosis.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>

            <div
              className="mt-5 border-t pt-4 text-[13.5px] leading-relaxed text-[var(--muted)]"
              style={{ borderColor: "var(--line)" }}
            >
              <strong className="text-[var(--fg)]">Kiểm tra loại trừ:</strong>{" "}
              {diagnosis.checkAlso}
            </div>
          </div>
        </div>
      </div>

      {/* Optional EY% Quick Calculator */}
      <div
        className="border-t pt-8"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="max-w-3xl">
          <p className="t-eyebrow">3. Tính nhanh hiệu suất chiết xuất (EY%) khi có khúc xạ kế</p>
          <h2 className="mt-1 font-display text-[20px] font-semibold text-[var(--fg)]">
            Quy đổi từ khối lượng bột, dịch thu được và TDS%
          </h2>
          <p className="mt-1.5 text-[14.5px] text-[var(--muted)]">
            Công thức: <code>EY% = (Dịch thu được × TDS%) ÷ Bột khô</code>. Để trống nếu bạn chỉ chẩn đoán bằng vị giác ở phần trên.
          </p>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-4">
          <label className="block space-y-1.5">
            <span className="text-[13.5px] font-medium text-[var(--fg)]">
              Bột cà phê (g)
            </span>
            <input
              type="number"
              inputMode="decimal"
              min="1"
              step="0.5"
              value={dose}
              onChange={(e) => setDose(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2.5 text-[15px] text-[var(--fg)]"
              style={{ background: "var(--bg)", borderColor: "var(--line)" }}
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-[13.5px] font-medium text-[var(--fg)]">
              Dịch thu được (g)
            </span>
            <input
              type="number"
              inputMode="decimal"
              min="1"
              step="1"
              value={yieldWeight}
              onChange={(e) => setYieldWeight(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2.5 text-[15px] text-[var(--fg)]"
              style={{ background: "var(--bg)", borderColor: "var(--line)" }}
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-[13.5px] font-medium text-[var(--fg)]">
              TDS dịch cà phê (%)
            </span>
            <input
              type="number"
              inputMode="decimal"
              min="0.1"
              max="25"
              step="0.05"
              value={tds}
              onChange={(e) => setTds(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2.5 text-[15px] text-[var(--fg)]"
              style={{ background: "var(--bg)", borderColor: "var(--line)" }}
            />
          </label>
          <div
            className="flex flex-col justify-center rounded-xl border px-4 py-3"
            style={{ background: "var(--surface)", borderColor: "var(--line)" }}
          >
            <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              Hiệu suất chiết xuất (EY%)
            </span>
            {eyStats ? (
              <>
                <span className="mt-1 font-display text-[24px] font-bold tabular-nums text-[var(--accent)]">
                  {eyStats.ey.toFixed(2)}%
                </span>
                <span className="text-[12.5px] text-[var(--muted)]">
                  Tỷ lệ 1:{eyStats.ratio.toFixed(1)} · {eyStats.band}
                </span>
              </>
            ) : (
              <span className="mt-1 text-[14px] text-[var(--muted)]">
                Nhập đủ 3 số dương
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
