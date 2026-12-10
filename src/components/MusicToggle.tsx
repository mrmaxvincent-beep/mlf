"use client";

import { useEffect, useRef, useState } from "react";

type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (v: number) => void;
  destroy: () => void;
};
type YTNamespace = {
  Player: new (el: HTMLElement, opts: Record<string, unknown>) => YTPlayer;
};
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const VIDEO_ID = "ejUX9yli1ao";

function loadYT(): Promise<YTNamespace> {
  return new Promise((resolve) => {
    if (window.YT?.Player) return resolve(window.YT);
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      if (window.YT) resolve(window.YT);
    };
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.async = true;
      document.head.appendChild(s);
    }
  });
}

/**
 * Nhạc nền: tự phát khi trang mở. Trình duyệt thường chặn tiếng tự phát khi người xem chưa chạm vào trang,
 * nên nếu bị chặn thì nhạc sẽ bắt đầu ở lần chạm hoặc bấm phím đầu tiên. Luôn có nút tắt, và một dòng
 * nhắc ngắn cho người xem biết trang có nhạc và nút điều khiển nằm ở đâu.
 */
export function MusicToggle() {
  const [on, setOn] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const userOff = useRef(false);
  const playing = useRef(false);

  useEffect(() => {
    let cancelled = false;
    let hintTimer: ReturnType<typeof setTimeout> | undefined;
    let blockTimer: ReturnType<typeof setTimeout> | undefined;

    const markPlaying = () => {
      playing.current = true;
      setOn(true);
      setHint("trang có nhạc nền · bấm nút này để tắt");
      clearTimeout(hintTimer);
      hintTimer = setTimeout(() => setHint(null), 7000);
    };

    const onGesture = (e: Event) => {
      const t = e.target as Element | null;
      if (t?.closest?.(".td6-music")) return;
      if (userOff.current || playing.current) return;
      player.current?.playVideo();
    };
    const bind = () => {
      window.addEventListener("pointerdown", onGesture, { once: true, passive: true });
      window.addEventListener("keydown", onGesture, { once: true });
    };

    loadYT().then((YT) => {
      if (cancelled || !host.current) return;
      const mount = document.createElement("div");
      host.current.appendChild(mount);
      player.current = new YT.Player(mount, {
        host: "https://www.youtube-nocookie.com",
        videoId: VIDEO_ID,
        width: "1",
        height: "1",
        playerVars: { autoplay: 1, controls: 0, loop: 1, playlist: VIDEO_ID, playsinline: 1, rel: 0, disablekb: 1, modestbranding: 1 },
        events: {
          onReady: () => {
            player.current?.setVolume(55);
            player.current?.playVideo();
            // nếu sau một lúc chưa phát được thì trình duyệt đang chặn tiếng tự phát
            blockTimer = setTimeout(() => {
              if (!playing.current && !userOff.current) {
                setHint("chạm vào trang để bật nhạc nền");
                bind();
              }
            }, 1800);
          },
          onStateChange: (e: { data: number }) => {
            if (e.data === 1) markPlaying();
          },
        },
      });
    });

    return () => {
      cancelled = true;
      clearTimeout(hintTimer);
      clearTimeout(blockTimer);
      window.removeEventListener("pointerdown", onGesture);
      window.removeEventListener("keydown", onGesture);
      player.current?.destroy();
    };
  }, []);

  const toggle = () => {
    const p = player.current;
    if (!p) return;
    if (on) {
      userOff.current = true;
      playing.current = false;
      p.pauseVideo();
      setOn(false);
      setHint(null);
    } else {
      userOff.current = false;
      p.playVideo();
    }
  };

  return (
    <>
      <div ref={host} aria-hidden="true" style={{ position: "fixed", width: 1, height: 1, overflow: "hidden", opacity: 0, pointerEvents: "none", left: -10, top: -10 }} />
      <div className="td6-music" style={{ position: "fixed", right: "1.2rem", bottom: "5.4rem", zIndex: 60, display: "flex", alignItems: "center", flexDirection: "row-reverse", gap: "0.7rem" }}>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={on}
          aria-label={on ? "tắt nhạc nền" : "bật nhạc nền"}
          style={{ width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--color-ink)", background: "rgba(250,248,243,0.82)", backdropFilter: "blur(14px) saturate(160%)", WebkitBackdropFilter: "blur(14px) saturate(160%)", border: "1px solid var(--color-mist)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7), 0 6px 22px rgba(40,40,30,0.08)", opacity: 1 }}
          className="td6-glass"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4z" />
            {on ? (
              <>
                <path d="M16.5 9a4.2 4.2 0 0 1 0 6" className="td6-note" />
                <path d="M19 6.5a8 8 0 0 1 0 11" className="td6-note td6-note2" />
              </>
            ) : (
              <path d="M17 9.5l5 5M22 9.5l-5 5" />
            )}
          </svg>
        </button>
        {hint ? (
          <span role="status" style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-ink)", maxWidth: "11rem", lineHeight: 1.45, textAlign: "right", padding: "0.45rem 0.7rem", borderRadius: 6, background: "rgba(250,248,243,0.92)", border: "1px solid var(--color-mist)", boxShadow: "0 4px 16px rgba(40,40,30,0.1)" }}>{hint}</span>
        ) : null}
      </div>
    </>
  );
}
