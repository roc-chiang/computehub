"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Activity, ArrowUpRight, Calculator, Github } from "lucide-react";

import {
  GPU_PROFILES,
  getEntriesByGpuSlug,
  type GpuProfileSlug,
} from "@/lib/gpu-pricing-index";

const GPU_COUNTS = [1, 2, 4, 8] as const;

const USAGE_PRESETS = [
  { id: "dev", label: "Dev 8h/day · 22d", hoursPerDay: 8, daysPerMonth: 22 },
  { id: "prod", label: "24/7 Production", hoursPerDay: 24, daysPerMonth: 30 },
  { id: "burst", label: "Fine-tuning 48h burst", hoursPerDay: 24, daysPerMonth: 2 },
] as const;

const formatUsd = (amount: number, digits = 2) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amount);

export function GpuCostCalculator({
  defaultGpuSlug = "h100",
}: {
  defaultGpuSlug?: GpuProfileSlug;
}) {
  const [selectedGpu, setSelectedGpu] = useState<GpuProfileSlug>(defaultGpuSlug);
  const [gpuCount, setGpuCount] = useState<number>(1);
  const [hoursPerDay, setHoursPerDay] = useState<number>(8);
  const [daysPerMonth, setDaysPerMonth] = useState<number>(22);

  const selectedProfile = useMemo(
    () => GPU_PROFILES.find((p) => p.slug === selectedGpu) ?? GPU_PROFILES[0],
    [selectedGpu]
  );

  const totalGpuHours = gpuCount * hoursPerDay * daysPerMonth;

  const { rows, baselineEntry, baselineMonthly, lowestMonthly, maxSavings, maxSavingsPct } =
    useMemo(() => {
      const entries = getEntriesByGpuSlug(selectedGpu);
      const hyperscalerEntries = entries.filter((e) => e.category === "hyperscaler");
      const baseline =
        hyperscalerEntries.length > 0
          ? hyperscalerEntries[hyperscalerEntries.length - 1]
          : entries[entries.length - 1];

      const baseMonthly = baseline ? baseline.priceUsdPerGpuHour * totalGpuHours : 0;

      const computedRows = entries.map((entry) => {
        const clusterHourly = entry.priceUsdPerGpuHour * gpuCount;
        const monthlyTotal = entry.priceUsdPerGpuHour * totalGpuHours;
        const savingsVsBaseline = baseMonthly - monthlyTotal;
        const savingsPct = baseMonthly > 0 ? (savingsVsBaseline / baseMonthly) * 100 : 0;

        return {
          entry,
          clusterHourly,
          monthlyTotal,
          savingsVsBaseline,
          savingsPct,
        };
      });

      const cheapest = computedRows[0];
      return {
        rows: computedRows,
        baselineEntry: baseline,
        baselineMonthly: baseMonthly,
        lowestMonthly: cheapest?.monthlyTotal ?? 0,
        maxSavings: cheapest?.savingsVsBaseline ?? 0,
        maxSavingsPct: cheapest?.savingsPct ?? 0,
      };
    }, [selectedGpu, gpuCount, totalGpuHours]);

  const activePresetId = USAGE_PRESETS.find(
    (p) => p.hoursPerDay === hoursPerDay && p.daysPerMonth === daysPerMonth
  )?.id;

  return (
    <div className="border-y-2 border-[#202522] bg-[#faf7f0] font-[family-name:var(--font-index-sans)] text-[#202522]">
      {/* Calculator Header */}
      <div className="flex flex-col gap-3 border-b border-[#bbb5a8] px-5 py-6 md:flex-row md:items-end md:justify-between md:px-7">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5b2a68]">
            <Calculator className="h-3.5 w-3.5" /> Interactive Cost Estimator · Zero Login
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-index-display)] text-3xl leading-tight tracking-[-0.025em] md:text-4xl">
            GPU Cloud Monthly Cost Calculator
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-6 text-[#4f5650]">
            Model monthly compute spend across specialist GPU clouds and hyperscaler on-demand baselines. All rates come directly from the verified 2026 index.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {USAGE_PRESETS.map((preset) => {
            const isActive = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setHoursPerDay(preset.hoursPerDay);
                  setDaysPerMonth(preset.daysPerMonth);
                }}
                className={`min-h-9 border px-3 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isActive
                    ? "border-[#202522] bg-[#202522] text-[#f5f2e9]"
                    : "border-[#bbb5a8] bg-[#f5f2e9] text-[#202522] hover:border-[#202522] hover:bg-[#ece7dc]"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls Grid */}
      <div className="grid gap-6 border-b border-[#bbb5a8] bg-[#f5f2e9] px-5 py-6 md:px-7 lg:grid-cols-12">
        {/* GPU Family Selector */}
        <div className="lg:col-span-5">
          <label className="block text-[11px] font-semibold uppercase tracking-[0.13em] text-[#626861]">
            1. GPU Family
          </label>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {GPU_PROFILES.map((profile) => {
              const isSelected = profile.slug === selectedGpu;
              return (
                <button
                  key={profile.slug}
                  type="button"
                  onClick={() => setSelectedGpu(profile.slug)}
                  className={`flex flex-col items-start border px-3 py-2.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isSelected
                      ? "border-[#202522] bg-[#202522] text-[#f5f2e9]"
                      : "border-[#bbb5a8] bg-[#faf7f0] text-[#202522] hover:border-[#202522] hover:bg-[#ece7dc]"
                  }`}
                >
                  <span className="text-sm font-semibold leading-tight">{profile.shortName}</span>
                  <span
                    className={`mt-0.5 text-[11px] ${
                      isSelected ? "text-[#d5d0c4]" : "text-[#6a706a]"
                    }`}
                  >
                    {profile.vram.split(" ")[0]} GB
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* GPU Count */}
        <div className="lg:col-span-3">
          <label className="block text-[11px] font-semibold uppercase tracking-[0.13em] text-[#626861]">
            2. GPU Count
          </label>
          <div className="mt-2.5 grid grid-cols-4 gap-2">
            {GPU_COUNTS.map((count) => {
              const isSelected = gpuCount === count;
              return (
                <button
                  key={count}
                  type="button"
                  onClick={() => setGpuCount(count)}
                  className={`min-h-[54px] border text-center text-sm font-semibold tabular-nums transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isSelected
                      ? "border-[#202522] bg-[#202522] text-[#f5f2e9]"
                      : "border-[#bbb5a8] bg-[#faf7f0] text-[#202522] hover:border-[#202522] hover:bg-[#ece7dc]"
                  }`}
                >
                  {count}×
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-[#626861]">
            {selectedProfile.name} · {selectedProfile.architecture}
          </p>
        </div>

        {/* Usage Schedule Sliders */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="calc-hours-per-day"
                className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#626861]"
              >
                3. Hours / Day
              </label>
              <span className="text-sm font-semibold tabular-nums">{hoursPerDay} h</span>
            </div>
            <input
              id="calc-hours-per-day"
              type="range"
              min={1}
              max={24}
              value={hoursPerDay}
              onChange={(e) => setHoursPerDay(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer accent-[#202522]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#70766f] tabular-nums">
              <span>1h</span>
              <span>12h</span>
              <span>24h</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="calc-days-per-month"
                className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#626861]"
              >
                4. Days / Month
              </label>
              <span className="text-sm font-semibold tabular-nums">{daysPerMonth} d</span>
            </div>
            <input
              id="calc-days-per-month"
              type="range"
              min={1}
              max={31}
              value={daysPerMonth}
              onChange={(e) => setDaysPerMonth(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer accent-[#202522]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#70766f] tabular-nums">
              <span>1d</span>
              <span>15d</span>
              <span>31d</span>
            </div>
          </div>
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid border-b border-[#202522] bg-[#ece7dc] sm:grid-cols-3">
        <div className="border-b border-[#bbb5a8] px-5 py-4 sm:border-b-0 sm:border-r md:px-7">
          <div className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#626861]">
            Workload Volume
          </div>
          <div className="mt-1 text-lg font-semibold tabular-nums">
            {gpuCount}× {selectedProfile.shortName} · {totalGpuHours.toLocaleString()} GPU-hrs
          </div>
          <div className="mt-0.5 text-xs text-[#5c625e]">
            {hoursPerDay}h/day × {daysPerMonth} days/month
          </div>
        </div>

        <div className="border-b border-[#bbb5a8] px-5 py-4 sm:border-b-0 sm:border-r md:px-7">
          <div className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#626861]">
            Lowest Estimated Monthly
          </div>
          <div className="mt-1 text-lg font-semibold tabular-nums">
            {formatUsd(lowestMonthly, 0)}
            <span className="ml-1.5 text-xs font-normal text-[#5c625e]">/ month</span>
          </div>
          <div className="mt-0.5 text-xs text-[#5c625e]">
            {rows[0]?.entry.provider} ({formatUsd(rows[0]?.entry.priceUsdPerGpuHour ?? 0)}/GPU-hr)
          </div>
        </div>

        <div className="px-5 py-4 md:px-7">
          <div className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#626861]">
            Est. Monthly Savings vs{" "}
            {baselineEntry?.category === "hyperscaler" ? "Hyperscaler" : "Highest Rate"}
          </div>
          <div className="mt-1 text-lg font-semibold tabular-nums text-[#1f5c3a]">
            {maxSavings > 0 ? `${formatUsd(maxSavings, 0)} saved` : "$0"}
            {maxSavingsPct > 0 && (
              <span className="ml-2 text-xs font-semibold">({Math.round(maxSavingsPct)}% less)</span>
            )}
          </div>
          <div className="mt-0.5 text-xs text-[#5c625e]">
            Baseline: {baselineEntry?.provider} ({formatUsd(baselineMonthly, 0)}/mo)
          </div>
        </div>
      </div>

      {/* Sorted Provider Results Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[740px] border-collapse text-left">
          <caption className="sr-only">
            Estimated monthly GPU cloud costs for {gpuCount}x {selectedProfile.name}
          </caption>
          <thead>
            <tr className="border-b border-[#202522] bg-[#faf7f0] text-[11px] uppercase tracking-[0.11em] text-[#5c625e]">
              <th className="px-5 py-3 font-semibold md:px-7">Provider &amp; Tier</th>
              <th className="px-3 py-3 font-semibold">GPU / Product</th>
              <th className="px-3 py-3 text-right font-semibold">
                {gpuCount > 1 ? `${gpuCount}× Cluster / hr` : "USD / GPU-hr"}
              </th>
              <th className="px-3 py-3 text-right font-semibold">Est. Monthly</th>
              <th className="px-5 py-3 text-right font-semibold md:px-7">
                Savings vs Baseline
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ entry, clusterHourly, monthlyTotal, savingsVsBaseline, savingsPct }, idx) => {
              const isBaseline =
                baselineEntry &&
                entry.provider === baselineEntry.provider &&
                entry.product === baselineEntry.product &&
                entry.gpu === baselineEntry.gpu &&
                entry.vramGb === baselineEntry.vramGb;

              return (
                <tr
                  key={`${entry.provider}-${entry.gpu}-${entry.vramGb}-${entry.product}`}
                  className={`border-b border-[#bbb5a8] last:border-0 transition-colors hover:bg-[#efeae0] ${
                    idx === 0 ? "bg-[#f2efe5]" : ""
                  }`}
                >
                  <td className="px-5 py-3.5 md:px-7">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold">{entry.provider}</span>
                      <span
                        className={`inline-block border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${
                          entry.category === "hyperscaler"
                            ? "border-[#9a9385] bg-[#e5e0d4] text-[#4f5650]"
                            : "border-[#5b2a68]/30 bg-[#5b2a68]/10 text-[#5b2a68]"
                        }`}
                      >
                        {entry.category === "hyperscaler" ? "Hyperscaler ref" : "Specialist"}
                      </span>
                      {idx === 0 && (
                        <span className="inline-block bg-[#202522] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#f5f2e9]">
                          Lowest
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 text-xs text-[#6a706a]">{entry.billing}</div>
                  </td>

                  <td className="px-3 py-3.5">
                    <div className="text-sm font-medium">
                      {entry.gpu}{" "}
                      <span className="text-xs text-[#6a706a]">{entry.vramGb} GB</span>
                    </div>
                    <div className="mt-0.5 text-xs text-[#5c625e]">{entry.product}</div>
                  </td>

                  <td className="px-3 py-3.5 text-right tabular-nums">
                    <div className="text-sm font-semibold">{formatUsd(clusterHourly)}</div>
                    {gpuCount > 1 && (
                      <div className="mt-0.5 text-[11px] text-[#6a706a]">
                        {formatUsd(entry.priceUsdPerGpuHour)}/GPU
                      </div>
                    )}
                  </td>

                  <td className="px-3 py-3.5 text-right text-base font-semibold tabular-nums">
                    {formatUsd(monthlyTotal, 0)}
                  </td>

                  <td className="px-5 py-3.5 text-right tabular-nums md:px-7">
                    {isBaseline ? (
                      <span className="text-xs font-medium uppercase tracking-[0.08em] text-[#70766f]">
                        Baseline
                      </span>
                    ) : savingsVsBaseline > 0 ? (
                      <div>
                        <span className="text-sm font-semibold text-[#1f5c3a]">
                          Save {formatUsd(savingsVsBaseline, 0)}
                        </span>
                        <div className="text-[11px] text-[#1f5c3a]/85">
                          {Math.round(savingsPct)}% less
                        </div>
                      </div>
                    ) : (
                      <span className="text-xs text-[#6a706a]">
                        +{formatUsd(Math.abs(savingsVsBaseline), 0)}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Conversion CTAs */}
      <div className="flex flex-col gap-4 border-t border-[#202522] bg-[#ece7dc] px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-7">
        <p className="max-w-xl text-xs leading-5 text-[#4f5650]">
          ComputeHub is open-source multi-cloud GPU orchestration. Self-host it for free to automate cost tracking, SSH/Jupyter access, and deployment across providers, or check live availability now.
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="https://github.com/roc-chiang/computehub"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-2 border border-[#202522] bg-[#202522] px-4 text-xs font-semibold text-[#f5f2e9] transition-colors hover:bg-[#3f4541] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Github className="h-3.5 w-3.5" />
            Self-Host ComputeHub Free on GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link
            href="/gpu-prices"
            className="inline-flex min-h-10 items-center gap-2 border border-[#202522] bg-[#faf7f0] px-4 text-xs font-semibold text-[#202522] transition-colors hover:bg-[#e5e0d4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Activity className="h-3.5 w-3.5 text-[#5b2a68]" />
            Open Live GPU Availability Tracker
          </Link>
        </div>
      </div>
    </div>
  );
}
