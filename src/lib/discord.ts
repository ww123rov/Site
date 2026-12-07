import type { Lang } from "./profile";
import type { DiscordStatus, DiscordUser } from "./lanyard-types";

export function avatarUrl(user: DiscordUser | null, size = 256): string | null {
  if (!user?.avatar) return null;
  const ext = user.avatar.startsWith("a_") ? "gif" : "png";
  return `https://cdn.discordapp.com/avatars/${encodeURIComponent(user.id)}/${user.avatar}.${ext}?size=${size}`;
}

export const DEFAULT_AVATAR_URL =
  "https://cdn.discordapp.com/avatars/830702760952463400/b43dd7ecb211da80b539511a6c188356.png?size=256";

const AVATAR_CACHE_KEY = "avatar-url";

export function cachedAvatarUrl(): string {
  try {
    return localStorage.getItem(AVATAR_CACHE_KEY) ?? DEFAULT_AVATAR_URL;
  } catch {
    return DEFAULT_AVATAR_URL;
  }
}

export function cacheAvatarUrl(url: string): void {
  try {
    localStorage.setItem(AVATAR_CACHE_KEY, url);
  } catch {
    /* storage unavailable */
  }
}

interface StatusMeta {
  label: Record<Lang, string>;
  color: string;
}

const STATUS: Record<DiscordStatus, StatusMeta> = {
  online: { label: { ru: "В сети", en: "Online" }, color: "var(--status-online)" },
  idle: { label: { ru: "Отошёл", en: "Idle" }, color: "var(--status-idle)" },
  dnd: { label: { ru: "Не беспокоить", en: "DND" }, color: "var(--status-dnd)" },
  offline: { label: { ru: "Не в сети", en: "Offline" }, color: "var(--status-offline)" },
};

export function statusMeta(status: DiscordStatus | undefined): StatusMeta {
  return (status && STATUS[status]) || STATUS.offline;
}

export function activeDevice(
  p: {
    active_on_discord_desktop: boolean;
    active_on_discord_mobile: boolean;
    active_on_discord_web: boolean;
  },
  lang: Lang = "ru",
): string | null {
  if (p.active_on_discord_desktop) return lang === "ru" ? "ПК" : "Desktop";
  if (p.active_on_discord_mobile) return lang === "ru" ? "Телефон" : "Mobile";
  if (p.active_on_discord_web) return lang === "ru" ? "Браузер" : "Web";
  return null;
}

export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = String(total % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, value));
}
