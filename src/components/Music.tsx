import { useState } from "react";
import { clampPercent, formatDuration } from "../lib/discord";
import { FAVOURITE_ARTISTS, type Lang } from "../lib/profile";
import type { Spotify } from "../lib/lanyard-types";
import { useNow } from "../hooks/useNow";
import { ArrowOutIcon, SpotifyIcon } from "./icons";

function AlbumArt({ spotify }: { spotify: Spotify }) {
  const [failed, setFailed] = useState(false);
  const src = spotify.album_art_url;

  if (!src || failed) {
    return (
      <div
        aria-hidden="true"
        className="grid size-12 shrink-0 place-items-center rounded-[6px] border border-[var(--iron-border)] bg-[var(--bg)] text-[var(--text-muted)]"
      >
        <SpotifyIcon className="size-4" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={spotify.album}
      width={96}
      height={96}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="size-12 shrink-0 rounded-[6px] border border-[var(--iron-border)] object-cover"
    />
  );
}

function NowPlaying({ spotify, lang }: { spotify: Spotify; lang: Lang }) {
  const now = useNow(true);
  const { start, end } = spotify.timestamps;
  const total = Math.max(1, end - start);
  const elapsed = Math.min(total, Math.max(0, now - start));
  const progress = clampPercent((elapsed / total) * 100);

  return (
    <div className="iron-surface space-y-3.5 p-4">
      <div className="flex items-center gap-3">
        <AlbumArt spotify={spotify} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-[var(--text)]">
            {spotify.song}
          </p>
          <p className="truncate text-xs text-[var(--text-secondary)]">
            {spotify.artist}
          </p>
        </div>

        {spotify.track_id && (
          <a
            href={`https://open.spotify.com/track/${encodeURIComponent(spotify.track_id)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="iron-row shrink-0 p-1.5 text-[var(--text-muted)] hover:text-[var(--text)]"
            aria-label={lang === "ru" ? "Открыть в Spotify" : "Open in Spotify"}
          >
            <ArrowOutIcon className="size-3.5" />
          </a>
        )}
      </div>

      <div className="space-y-1.5">
        <div
          className="h-[2px] w-full overflow-hidden rounded-full bg-[var(--iron-border)]"
          aria-hidden="true"
        >
          <div
            className="h-full origin-left bg-[var(--gold)] transition-transform duration-1000 ease-linear"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] tabular text-[var(--text-muted)]">
          <span>{formatDuration(elapsed)}</span>
          <span>{formatDuration(total)}</span>
        </div>
      </div>
    </div>
  );
}

interface MusicProps {
  spotify: Spotify | null;
  lang: Lang;
}

export function Music({ spotify, lang }: MusicProps) {
  const playing = Boolean(spotify?.timestamps?.start && spotify.timestamps.end);

  return (
    <section
      aria-labelledby="music-heading"
      className="section-enter space-y-4"
      style={{ "--enter-delay": "190ms" } as React.CSSProperties}
    >
      <div className="flex items-center justify-between">
        <h2
          id="music-heading"
          className="text-xs font-medium text-[var(--text-muted)]"
        >
          Spotify
        </h2>

        {playing && (
          <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[var(--gold)]"
            />
            <span>{lang === "ru" ? "Слушает" : "Listening"}</span>
          </span>
        )}
      </div>

      <div aria-live="polite">
        {playing && spotify ? (
          <NowPlaying spotify={spotify} lang={lang} />
        ) : (
          <div className="iron-surface flex items-center gap-3 px-4 py-3.5">
            <SpotifyIcon className="size-4 shrink-0 text-[var(--text-muted)]" />
            <span className="text-xs text-[var(--text-secondary)]">
              {lang === "ru" ? "Сейчас ничего не играет" : "Nothing playing right now"}
            </span>
          </div>
        )}
      </div>

      <div className="pt-1">
        <p className="mb-2.5 text-xs text-[var(--text-muted)]">
          {lang === "ru" ? "Часто слушаю" : "On rotation"}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {FAVOURITE_ARTISTS.map((artist) => (
            <span
              key={artist}
              className="iron-surface px-3 py-1.5 text-xs text-[var(--text-secondary)]"
            >
              {artist}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
