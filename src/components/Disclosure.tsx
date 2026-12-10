"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

/** Single collapsible row: trigger + chevron, toggles independently. Used for FAQ rows and one-off expandable blocks. */
export function Disclosure({
  trigger,
  triggerStyle,
  children,
  border = true,
  animated = false,
}: {
  trigger: ReactNode;
  triggerStyle?: CSSProperties;
  children: ReactNode;
  border?: boolean;
  /** mở ra bằng chuyển động chiều cao thay vì hiện bật ra */
  animated?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: border ? "1px solid var(--color-mist)" : undefined }}>
      <button
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: "1rem",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "1rem 0",
          textAlign: "left",
          ...triggerStyle,
        }}
      >
        {trigger}
        <span
          aria-hidden="true"
          style={{
            fontSize: "0.7rem",
            flexShrink: 0,
            display: "inline-block",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform .2s var(--ease-standard)",
            color: "var(--color-stone)",
          }}
        >
          ▾
        </span>
      </button>
      {animated ? (
        <div style={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: "grid-template-rows .45s cubic-bezier(.2,.8,.2,1)" }}>
          <div style={{ overflow: "hidden", minHeight: 0 }} inert={!open} aria-hidden={!open}>
            <div style={{ paddingBottom: border ? "1.2rem" : 0, opacity: open ? 1 : 0, transition: "opacity .35s ease" }}>{children}</div>
          </div>
        </div>
      ) : open ? (
        <div style={{ paddingBottom: border ? "1.2rem" : 0 }}>{children}</div>
      ) : null}
    </div>
  );
}
