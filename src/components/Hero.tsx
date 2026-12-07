import { useEffect, useState } from "react";
import {
  activeDevice,
  avatarUrl,
  cacheAvatarUrl,
  cachedAvatarUrl,
  statusMeta,
} from "../lib/discord";
import { CONTACTS, PROFILE, type Contact, type Lang } from "../lib/profile";
import type { Presence } from "../lib/lanyard-types";
import { useClock } from "../hooks/useClock";
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronRightIcon,
  CopyIcon,
  DiscordIcon,
  GitHubIcon,
  TelegramIcon,
} from "./icons";

const CONTACT_ICONS: Record<Contact["icon"], typeof DiscordIcon> = {
  discord: DiscordIcon,
  telegram: TelegramIcon,
  github: GitHubIcon,
};

interface HeroProps {
  presence: Presence | null;
  lang: Lang;
  onCopy: (value: string, label: string) => void;
}

export function Hero({ presence, lang, onCopy }: HeroProps) {
  const liveAvatar = avatarUrl(presence?.discord_user ?? null, 256);
  const [cachedAvatar] = useState(cachedAvatarUrl);
  const avatar = liveAvatar ?? cachedAvatar;
  const [avatarLoaded, setAvatarLoaded] = useState(false);

  useEffect(() => {
    if (liveAvatar) cacheAvatarUrl(liveAvatar);
  }, [liveAvatar]);
  const status = statusMeta(presence?.discord_status);
  const device = presence ? activeDevice(presence, lang) : null;
  const { time } = useClock(PROFILE.timeZone);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const shortTime = time.slice(0, 5);
  const isOnline = presence?.discord_status === "online";

  const primaryChannel = CONTACTS.find((c) => c.id === "channel");
  const secondaryContacts = CONTACTS.filter((c) => c.id !== "channel");

  const handleCopy = (id: string, value: string, label: string) => {
    onCopy(value, label);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  return (
    <header
      className="section-enter grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-8"
      style={{ "--enter-delay": "0ms" } as React.CSSProperties}
    >
      <div className="md:col-span-7 lg:col-span-8">
        <div className="flex items-center gap-4">
          <div className="relative size-17 shrink-0">
            <div className="size-full overflow-hidden rounded-[12px] border border-[var(--iron-border-active)] bg-[var(--iron-subtle)] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.7)]">
              <img
                key={avatar}
                src={avatar}
                alt={PROFILE.name}
                width={256}
                height={256}
                decoding="async"
                fetchPriority="high"
                onLoad={() => setAvatarLoaded(true)}
                className={`size-full object-cover transition-opacity duration-200 ${
                  avatarLoaded ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>

            <span
              title={`${status.label[lang]}${device ? ` · ${device}` : ""}`}
              className={`absolute -right-1 -bottom-1 block size-3.5 rounded-full border-[2.5px] border-[var(--bg)] ${
                isOnline ? "status-pulse" : ""
              }`}
              style={{
                backgroundColor: status.color,
                color: status.color,
              }}
            />
          </div>

          <div className="min-w-0">
            <h1 className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-[34px] sm:leading-tight">
              {PROFILE.name}
            </h1>

            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--text-muted)]">
              <span className="text-[var(--text-secondary)]">
                {status.label[lang]}
                {device ? ` · ${device}` : ""}
              </span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.age[lang]}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.location[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular">{shortTime}</span>
            </div>
          </div>
        </div>

        <p className="mt-6 max-w-xl text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
          {PROFILE.bio[lang]}
        </p>
      </div>

      <nav
        aria-label={lang === "ru" ? "Контакты" : "Contacts"}
        className="w-full space-y-1.5 md:col-span-5 lg:col-span-4"
      >
        {primaryChannel && (
          <a
            href={primaryChannel.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group flex w-full items-center justify-between gap-3 px-4 py-2.5 text-sm"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <TelegramIcon className="size-4 shrink-0" />
              <span className="truncate font-medium">
                {primaryChannel.label[lang]}
              </span>
              <span className="text-xs opacity-65">{primaryChannel.handle}</span>
            </span>
            <ArrowRightIcon className="size-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
          </a>
        )}

        <div className="space-y-0.5 pt-0.5">
          {secondaryContacts.map((contact) => {
            const Icon = CONTACT_ICONS[contact.icon];
            const isCopied = copiedId === contact.id;

            if (contact.copyValue) {
              return (
                <button
                  key={contact.id}
                  type="button"
                  onClick={() =>
                    handleCopy(
                      contact.id,
                      contact.copyValue!,
                      `${contact.label[lang]}: ${contact.copyValue!}`,
                    )
                  }
                  className="iron-row group flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left text-sm text-[var(--text-secondary)] hover:text-[var(--text)]"
                  title={lang === "ru" ? "Скопировать ник" : "Copy handle"}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon className="size-4 shrink-0 text-[var(--text-muted)] transition-colors duration-150 group-hover:text-[var(--text)]" />
                    <span className="font-medium text-[var(--text)]">
                      {contact.label[lang]}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <span className={isCopied ? "text-[var(--gold)]" : ""}>
                      {isCopied
                        ? lang === "ru"
                          ? "Скопировано"
                          : "Copied"
                        : contact.handle}
                    </span>
                    {isCopied ? (
                      <CheckIcon className="size-3.5 text-[var(--gold)]" />
                    ) : (
                      <CopyIcon className="size-3.5 opacity-55 transition-opacity duration-150 group-hover:opacity-100" />
                    )}
                  </span>
                </button>
              );
            }

            return (
              <a
                key={contact.id}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="iron-row group flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text)]"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Icon className="size-4 shrink-0 text-[var(--text-muted)] transition-colors duration-150 group-hover:text-[var(--text)]" />
                  <span className="font-medium text-[var(--text)]">
                    {contact.label[lang]}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <span>{contact.handle}</span>
                  <ChevronRightIcon className="size-3.5 opacity-55 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
