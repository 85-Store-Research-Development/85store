"use client";

import { useEffect } from "react";

// 記事の Instagram の埋め込み（.instagram-embed。lib/content-embeds.ts が作る）の高さを、中身に合わせる。
// Instagram の埋め込みは、自分の高さを親のページに postMessage で知らせる（{ type: "MEASURE", details: { height } }）。
// 知らせが来なければ、CSS の既定の高さのまま出る。
export default function InstagramEmbeds() {
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== "https://www.instagram.com") return;
      let data: unknown = event.data;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch {
          return;
        }
      }
      const { type, details } = (data ?? {}) as { type?: string; details?: { height?: unknown } };
      const height = Number(details?.height);
      if (type !== "MEASURE" || !Number.isFinite(height) || height < 100 || height > 3000) return;
      for (const frame of document.querySelectorAll<HTMLIFrameElement>(".instagram-embed iframe")) {
        if (frame.contentWindow === event.source) frame.style.height = `${Math.ceil(height)}px`;
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return null;
}
