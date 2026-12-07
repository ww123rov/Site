export type Lang = "ru" | "en";

export const DISCORD_USER_ID = "830702760952463400";

export const PROFILE = {
  name: "wweshka",
  handle: "ww123rov",
  timeZone: "Europe/Warsaw",
  age: {
    ru: "17 лет",
    en: "17",
  },
  location: {
    ru: "Вроцлав, Польша",
    en: "Wroclaw, Poland",
  },
  bio: {
    ru: "Владелец клиента Nexgen. Пишу плагины и моды для Minecraft на Java, делаю сайты на React и TypeScript. В свободное время играю в HoI4 и Майн.",
    en: "Owner of the Nexgen client. I build Minecraft plugins and mods in Java, and web apps with React and TypeScript. Off the clock: HoI4 and Minecraft.",
  },
} as const;

export interface Contact {
  id: string;
  label: Record<Lang, string>;
  handle: string;
  href: string;
  icon: "discord" | "telegram" | "github";
  copyValue?: string;
}

export const CONTACTS: readonly Contact[] = [
  {
    id: "discord",
    label: { ru: "Discord", en: "Discord" },
    handle: "ww123rov",
    href: `https://discord.com/users/${DISCORD_USER_ID}`,
    icon: "discord",
    copyValue: "ww123rov",
  },
  {
    id: "telegram",
    label: { ru: "Telegram", en: "Telegram" },
    handle: "@ww123rov",
    href: "https://t.me/ww123rov",
    icon: "telegram",
  },
  {
    id: "channel",
    label: { ru: "ТГ-канал", en: "TG Channel" },
    handle: "@shizadarta",
    href: "https://t.me/shizadarta",
    icon: "telegram",
  },
  {
    id: "github",
    label: { ru: "GitHub", en: "GitHub" },
    handle: "ww123rov",
    href: "https://github.com/ww123rov",
    icon: "github",
  },
];


export interface PvpTier {
  mode: string;
  tier: string;
  icon: string;
  highlight?: boolean;
}

export const MINECRAFT = {
  ign: "wweshka",
  edition: "Java Edition",
  tiers: [
    { mode: "NetherPOT", tier: "LT3", icon: "./items/potion.png", highlight: true },
    { mode: "SWORD", tier: "HT4", icon: "./items/sword.png" },
    { mode: "OP", tier: "LT4", icon: "./items/pearl.png" },
    { mode: "UCH", tier: "HT5", icon: "./items/gapple.png" },
  ] satisfies readonly PvpTier[],
} as const;

export const FAVOURITE_ARTISTS: readonly string[] = [
  "ooes",
  "zhanulka-Hop",
  "Fortuna 812",
  "Sadsvit",
];
