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
const CREDIT = "Lý chèo đưa Cá Ông (một phiên bản khác) · mer, prod. Hoan Le";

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
 * Nút bật tắt nhạc nền. Trình phát YouTube chỉ được tải khi người xem bấm lần đầu,
 * không tự phát, nên trang không nặng thêm và không bất ngờ phát tiếng.
 */
export function MusicToggle() {
  const [on, setOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);

  useEffect(() => () => player.current?.destroy(), []);

  const toggle = async () => {
    if (busy) return;
    if (!player.current) {
      setBusy(true);
      const YT = await loadYT();
      if (!host.current) return;
      const mount = document.createElement("div");
      host.current.appendChild(mount);
      player.current = new YT.Player(mount, {
        host: "https://www.youtube-nocookie.com",
        videoId: VIDEO_ID,
        width: "1",
        height: "1",
        playerVars: { controls: 0, loop: 1, playlist: VIDEO_ID, playsinline: 1, rel: 0, disablekb: 1, modestbranding: 1 },
        events: {
          onReady: () => {
            player.current?.setVolume(55);
            player.current?.playVideo();
            setOn(true);
            setBusy(false);
          },
        },
      });
      return;
    }
    if (on) player.current.pauseVideo();
    else player.current.playVideo();
    setOn((v) => !v);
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
          title={CREDIT}
          style={{ width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--color-ink)", background: "rgba(250,248,243,0.82)", backdropFilter: "blur(14px) saturate(160%)", WebkitBackdropFilter: "blur(14px) saturate(160%)", border: "1px solid var(--color-mist)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7), 0 6px 22px rgba(40,40,30,0.08)", opacity: busy ? 0.6 : 1 }}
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
        {on ? (
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-stone)", maxWidth: "11rem", lineHeight: 1.4, textAlign: "right" }}>{CREDIT}</span>
        ) : null}
      </div>
    </>
  );
}
