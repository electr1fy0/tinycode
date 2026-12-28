import { useAtomValue } from "@effect/atom-react";
import { resolveProvidersForCwd } from "@t3tools/client-runtime/providerSkills";
import type { ContextWindowSnapshot } from "@t3tools/client-runtime/state/context-window";
import type { EnvironmentId } from "@t3tools/contracts/baseSchemas";
import type { ProviderInstanceId } from "@t3tools/contracts/providerInstance";
import { remainingPercent, usageLimitDisplayPercent } from "@t3tools/shared/usageLimits";
import { formatResetsIn } from "@t3tools/shared/usageLimitsCopy";
import { Link } from "@tanstack/react-router";
import { useGT, useMessages } from "gt-react";
import { ArrowUpRightIcon } from "~/lib/icons";
import { useClientSettings } from "../../hooks/useSettings";
import { useNowMinute } from "../../hooks/useNowMinute";
import { useFormattingLocale } from "../../i18n/I18nProvider";
import { formatContextWindowTokens } from "../../lib/contextWindow";
import { EMPTY_SERVER_PROVIDERS, serverEnvironment } from "../../state/server";
import { cn } from "../../lib/utils";
import { Popover, PopoverPopup, PopoverTrigger } from "../ui/popover";
import { readUsagePagePreferences, saveUsagePagePreferences } from "../usage/usagePagePreferences";

const RING_SIZE = 12;
const RING_STROKE = 1.75;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function RingSvg({
  usedPct,
  toneClassName,
}: {
  readonly usedPct: number;
  readonly toneClassName: string;
}) {
  const clamped = Math.max(0, Math.min(100, usedPct));
  const dashOffset = RING_CIRCUMFERENCE * (1 - clamped / 100);
  return (
    <svg
      width={RING_SIZE}
      height={RING_SIZE}
      viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
      className={cn("shrink-0 -rotate-90", toneClassName)}
      aria-hidden="true"
    >
      <circle
        cx={RING_SIZE / 2}
        cy={RING_SIZE / 2}
        r={RING_RADIUS}
        fill="none"
        stroke="currentColor"
        strokeOpacity={0.2}
        strokeWidth={RING_STROKE}
      />
      <circle
        cx={RING_SIZE / 2}
        cy={RING_SIZE / 2}
        r={RING_RADIUS}
        fill="none"
        stroke="currentColor"
        strokeWidth={RING_STROKE}
        strokeLinecap="round"
        strokeDasharray={RING_CIRCUMFERENCE}
        strokeDashoffset={dashOffset}
        className="transition-[stroke-dashoffset] duration-300 ease-out"
      />
    </svg>
  );
}

export function ComposerContextUsageRing({
  environmentId,
  providerInstanceId,
  cwd,
  usage,
  className,
}: {
  readonly environmentId: EnvironmentId;
  readonly providerInstanceId: ProviderInstanceId;
  readonly cwd: string | null;
  readonly usage: ContextWindowSnapshot | null;
  readonly className?: string;
}) {
  const gt = useGT();
  const m = useMessages();
  const locale = useFormattingLocale();
  const showUsed = useClientSettings((settings) => settings.usageLimitsShowUsed);
  const nowMinute = useNowMinute();
  const now = Date.parse(`${nowMinute}:00Z`);

  const providers = resolveProvidersForCwd(
    useAtomValue(serverEnvironment.providersValueAtom(environmentId)) ?? EMPTY_SERVER_PROVIDERS,
    cwd,
  );
  const provider = providers.find((entry) => entry.instanceId === providerInstanceId);
  const windows = provider?.usageLimits?.windows ?? [];

  // Prefer the tightest plan usage window; fall back to context window if no plan windows exist.
  const tightestWindow =
    windows.length > 0
      ? windows.reduce((worst, current) =>
          (current.usedPercent ?? 0) > (worst.usedPercent ?? 0) ? current : worst,
        )
      : null;

  const hasContext = usage !== null && usage.usedTokens > 0;
  if (!tightestWindow && !hasContext) {
    return null;
  }

  const maxTokens = usage?.maxTokens != null && usage.maxTokens > 0 ? usage.maxTokens : null;
  const contextUsedPct =
    usage && maxTokens !== null && usage.usedPercentage !== null
      ? Math.max(0, Math.min(100, usage.usedPercentage))
      : null;
  const usedTokensLabel = usage ? formatContextWindowTokens(usage.usedTokens, locale) : null;
  const maxTokensLabel = maxTokens !== null ? formatContextWindowTokens(maxTokens, locale) : null;

  let ringUsedPct = 0;
  let triggerLabel = "";
  let toneClassName = "text-muted-foreground";
  let ariaLabel = gt`Usage`;

  if (tightestWindow) {
    const used = Math.max(0, Math.min(100, tightestWindow.usedPercent ?? 0));
    const left = remainingPercent(tightestWindow);
    const display = usageLimitDisplayPercent(left, showUsed);
    ringUsedPct = used;
    triggerLabel = `${display}%`;
    toneClassName =
      left <= 10 ? "text-red-500" : left <= 20 ? "text-amber-500" : "text-foreground/70";
    ariaLabel = showUsed
      ? gt`Plan usage: ${{ used: display }}% used`
      : gt`Plan usage: ${{ left: display }}% left`;
  } else if (usage && usedTokensLabel) {
    ringUsedPct = contextUsedPct ?? 28;
    triggerLabel = usedTokensLabel;
    toneClassName =
      contextUsedPct !== null && contextUsedPct >= 90
        ? "text-red-500"
        : contextUsedPct !== null && contextUsedPct >= 80
          ? "text-amber-500"
          : "text-foreground/70";
    ariaLabel =
      contextUsedPct !== null
        ? gt`Context: ${{ used: Math.round(contextUsedPct) }}% used`
        : gt`Context: ${{ usedTokens: usedTokensLabel }} tokens used`;
  }

  return (
    <Popover>
      <PopoverTrigger
        render={
          <button
            type="button"
            data-slot="composer-usage-ring"
            aria-label={ariaLabel}
            className={cn(
              "inline-flex h-5 shrink-0 cursor-pointer select-none items-center gap-1 rounded-[6px] px-1.5 text-[11px] tabular-nums text-muted-foreground/80 outline-none transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring",
              className,
            )}
          />
        }
      >
        <RingSvg usedPct={ringUsedPct} toneClassName={toneClassName} />
        <span className="leading-none">{triggerLabel}</span>
      </PopoverTrigger>
      <PopoverPopup side="top" align="end" sideOffset={6} padding="none" className="w-60 p-3">
        <div className="flex flex-col gap-2.5 text-xs">
          {windows.length > 0 ? (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground">
                <span>{gt`Plan usage`}</span>
                <span>{showUsed ? gt`Used` : gt`Left`}</span>
              </div>
              {windows.map((window) => {
                const used = Math.max(0, Math.min(100, window.usedPercent ?? 0));
                const left = remainingPercent(window);
                const display = usageLimitDisplayPercent(left, showUsed);
                const resetText = formatResetsIn(window, now, m);
                const barTone =
                  left <= 10
                    ? "bg-red-500"
                    : left <= 20
                      ? "bg-amber-500"
                      : "bg-foreground/70";
                return (
                  <div key={`${window.kind}:${window.id}`} className="flex flex-col gap-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-foreground/90">{window.label}</span>
                      <span className="shrink-0 tabular-nums text-foreground/90">{display}%</span>
                    </div>
                    <div className="h-1 w-full overflow-hidden rounded-full bg-foreground/10">
                      <div
                        className={cn("h-full rounded-full transition-all duration-300", barTone)}
                        style={{ width: `${used}%` }}
                      />
                    </div>
                    {resetText ? (
                      <span className="text-[10px] text-muted-foreground">{resetText}</span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          ) : null}

          {hasContext && usage ? (
            <div
              className={cn(
                "flex flex-col gap-1.5",
                windows.length > 0 && "border-t border-border/70 pt-2.5",
              )}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[11px] font-medium text-muted-foreground">
                  {gt`Context`}
                </span>
                <span className="tabular-nums text-foreground/90">
                  {maxTokensLabel ? `${usedTokensLabel} / ${maxTokensLabel}` : usedTokensLabel}
                </span>
              </div>
              {contextUsedPct !== null ? (
                <div className="h-1 w-full overflow-hidden rounded-full bg-foreground/10">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      contextUsedPct >= 90
                        ? "bg-red-500"
                        : contextUsedPct >= 80
                          ? "bg-amber-500"
                          : "bg-foreground/60",
                    )}
                    style={{ width: `${contextUsedPct}%` }}
                  />
                </div>
              ) : null}
            </div>
          ) : null}

          <Link
            to="/usage"
            onClick={() =>
              saveUsagePagePreferences({ ...readUsagePagePreferences(), metric: "limits" })
            }
            className="flex items-center justify-between rounded-[7px] border border-border/70 px-2 py-1 text-[11px] text-muted-foreground transition-colors hover:bg-foreground/[0.05] hover:text-foreground"
          >
            <span>{gt`Open usage`}</span>
            <ArrowUpRightIcon className="size-3" aria-hidden="true" />
          </Link>
        </div>
      </PopoverPopup>
    </Popover>
  );
}
