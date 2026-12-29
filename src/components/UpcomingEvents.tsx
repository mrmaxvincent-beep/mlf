"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

type Event = { when: string; name: string; desc: string; href: string };

/** Ảnh thẻ chọn theo tên sự kiện (bảng Supabase chưa có cột ảnh); tên lạ dùng ảnh chung. */
const covers: [RegExp, string][] = [
  [/chữ nghĩa|be-still/i, "/assets/imlangchunghia.webp"],
  [/hàm-dưỡng/i, "/assets/ngayhien_hamduong_2.webp"],
  [/tuần-du/i, "/assets/tuandu02.webp"],
];
const coverOf = (name: string) => covers.find(([re]) => re.test(name))?.[1] ?? "/assets/home_split.webp";

/** Homepage "sắp diễn ra" grid — reads `upcoming_events` top-3 by sort_order, live via
 * Realtime, falling back to the static list until Supabase is configured (see .env.local.example). */
export function UpcomingEvents({ fallback }: { fallback: Event[] }) {
  const [events, setEvents] = useState<Event[]>(fallback);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    async function load() {
      const { data } = await supabase!
        .from("upcoming_events")
        .select("when_label, name, description, href")
        .order("sort_order", { ascending: true })
        .limit(3);
      if (data && data.length) {
        setEvents(data.map((e) => ({ when: e.when_label, name: e.name, desc: e.description, href: e.href })));
      }
    }

    load();
    const channel = supabase
      .channel("upcoming_events_changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "upcoming_events" }, load)
      .subscribe();

    return () => {
      supabase!.removeChannel(channel);
    };
  }, []);

  return (
    <div className="wrap ue-grid">
      {events.map((u) => (
        <Link key={u.name} href={u.href} className="ue-card go">
          <span className="ue-img">
            <Image src={coverOf(u.name)} alt="" fill sizes="(max-width: 700px) 100vw, 260px" style={{ objectFit: "cover" }} />
          </span>
          <span className="ue-when">{u.when}</span>
          <span className="ue-name nm">{u.name}</span>
          <span className="ue-desc">{u.desc}</span>
        </Link>
      ))}
    </div>
  );
}
