/* oxlint-disable eslint/no-restricted-imports -- Resolves saved project icons by name, so it needs the full Phosphor set. */
// Import lazily as one chunk so Vite does not emit thousands of tiny icon chunks.
import * as Phosphor from "@phosphor-icons/react";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import * as AppIcons from "./icons";
import { fromPhosphor, type LucideIcon } from "./icons";

const phosphorExports: Record<string, unknown> = Phosphor;
const appIconExports: Record<string, unknown> = AppIcons;
const wrappedCache = new Map<string, LucideIcon>();

function toPascalName(name: string): string {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function toKebabName(pascalName: string): string {
  return (pascalName.match(/[A-Z][a-z]*|[0-9]+[a-z]*/g) ?? []).join("-").toLowerCase();
}

const iconNameSet = new Set<string>();
for (const key of Object.keys(Phosphor)) {
  if (!key.endsWith("Icon") || key === "Icon") continue;
  const base = key.slice(0, -4);
  if (base) iconNameSet.add(toKebabName(base));
}

export const lucideIconNames: ReadonlyArray<string> = [...iconNameSet].sort();

export function lucideIconByName(name: string): LucideIcon | undefined {
  const cached = wrappedCache.get(name);
  if (cached) return cached;

  const pascal = toPascalName(name);
  // First check curated Lucide-name -> Phosphor mappings so existing saved project icons stay accurate.
  const curated = appIconExports[`${pascal}Icon`] ?? appIconExports[pascal];
  if (curated && typeof curated === "object" && "$$typeof" in curated) {
    const icon = curated as LucideIcon;
    wrappedCache.set(name, icon);
    return icon;
  }

  const ph = phosphorExports[`${pascal}Icon`] ?? phosphorExports[pascal];
  if (ph && typeof ph === "object" && "$$typeof" in ph) {
    const wrapped = fromPhosphor(ph as PhosphorIcon, `${pascal}Icon`);
    wrappedCache.set(name, wrapped);
    return wrapped;
  }

  return undefined;
}
