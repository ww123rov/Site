import { useEffect, useRef, useState } from "react";
import { DISCORD_USER_ID, type Lang } from "./lib/profile";
import { usePresence } from "./hooks/usePresence";
import { Hero } from "./components/Hero";
import { Minecraft } from "./components/Minecraft";
import { Music } from "./components/Music";
import { CheckIcon, GitHubIcon, TranslateIcon } from "./components/icons";

function Watermark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 520"
      className="pointer-events-none fixed right-[-4vw] top-[14vh] -z-10 h-[76vh] w-auto select-none"
    >
      <path
        d="M52 54 L148 54 L224 342 L310 112 L386 112 L472 342 L548 54 L616 54 L506 466 L422 466 L348 262 L274 466 L190 466 Z"
        fill="#131417"
        stroke="#1c1d22"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function App() {
  const { presence, error } = usePresence(DISCORD_USER_ID);
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem("pref-lang");
    return saved === "en" ? "en" : "ru";
  });
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    localStorage.setItem("pref-lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!langMenuOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(event.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLangMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [langMenuOpen]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const changeLang = (target: Lang) => {
    setLangMenuOpen(false);
    if (target === lang) return;
    if ("startViewTransition" in document) {
      document.startViewTransition(() => setLang(target));
    } else {
      setLang(target);
    }
  };

  const handleCopy = (value: string, label: string) => {
    void navigator.clipboard.writeText(value).catch(() => {});
    setToast(lang === "ru" ? `РЎРєРѕРїРёСЂРѕРІР°РЅРѕ В· ${label}` : `Copied В· ${label}`);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  };

  return (
    <div className="relative min-h-dvh">
      <Watermark />

      <div className="mx-auto w-full max-w-[920px] px-5 py-10 sm:px-8 sm:py-12">
        <Hero presence={presence} lang={lang} onCopy={handleCopy} />

        <main className="mt-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <Minecraft lang={lang} onCopy={handleCopy} />
            </div>
            <div className="lg:col-span-4">
              <Music spotify={presence?.spotify ?? null} lang={lang} />
            </div>
          </div>
        </main>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--iron-border)]/60 pt-6 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-3">
            <span>wweshka В· {new Date().getFullYear()}</span>
            {error && (
              <span className="opacity-70">
                {lang === "ru" ? "Lanyard РЅРµРґРѕСЃС‚СѓРїРµРЅ" : "Lanyard unreachable"}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div ref={langMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-expanded={langMenuOpen}
                aria-haspopup="menu"
                className="iron-row inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text)]"
              >
                <TranslateIcon className="size-3.5" />
                <span>{lang === "ru" ? "Р СѓСЃСЃРєРёР№" : "English"}</span>
              </button>

              {langMenuOpen && (
                <div
                  role="menu"
                  className="menu-enter absolute right-0 bottom-full mb-2 w-40 rounded-[8px] border border-[var(--iron-border-active)] bg-[var(--iron-subtle)] p-1.5 shadow-2xl"
                >
                  {(
                    [
                      { code: "ru", label: "Р СѓСЃСЃРєРёР№" },
                      { code: "en", label: "English" },
                    ] as const
                  ).map((item) => {
                    const active = lang === item.code;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={active}
                        onClick={() => changeLang(item.code)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-[6px] px-2.5 py-1.5 text-left text-xs transition-colors ${
                          active
                            ? "iron-row-selected text-[var(--text)]"
                            : "text-[var(--text-secondary)] hover:bg-[var(--iron-hover)] hover:text-[var(--text)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && <CheckIcon className="size-3.5 text-[var(--text)]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <a
              href="https://github.com/ww123rov/Site"
              target="_blank"
              rel="noopener noreferrer"
              className="iron-row inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              <GitHubIcon className="size-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </footer>
      </div>

      {toast && (
        <aside className="toast" role="status" aria-live="polite">
          <CheckIcon className="size-3.5 shrink-0 text-[var(--gold)]" />
          <span>{toast}</span>
        </aside>
      )}
    </div>
  );
}
