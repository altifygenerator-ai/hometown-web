"use client";
import Image from "next/image";
import { useState } from "react";
import captures from "@/data/portfolio-media.json";

type Capture = { desktop: string; mobile?: string; video?: string; capturedAt: string };
const media = captures as Record<string, Capture>;
export function getCapture(url?: string): Capture | undefined {
  if (!url) return undefined;
  try { return media[new URL(url).hostname.replace(/^www\./, "")]; }
  catch { return undefined; }
}

export default function PortfolioMedia({
  title, url, image, video, eager = false, showMobile = false,
}: {
  title: string; url?: string; image?: string; video?: string; eager?: boolean; showMobile?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const capture = getCapture(url);
  const poster = capture?.desktop || image;
  const clip = capture?.video || video;
  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-alt)]">
        {playing && clip ? (
          <video src={clip} poster={poster} controls autoPlay muted playsInline preload="none"
            aria-label={title + " website walkthrough"} className="h-full w-full bg-black object-contain" />
        ) : (
          <>
            {poster ? (
              <Image src={poster} alt={title + (capture ? " live website screenshot" : " website preview")} fill
                preload={eager} sizes={eager ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 100vw, 50vw"}
                className="object-contain object-top" />
            ) : (
              <div className="flex h-full items-center justify-center px-5 text-center text-lg font-medium text-[var(--text-soft)]">{title}</div>
            )}
            {clip && (
              <button type="button" onClick={() => setPlaying(true)}
                className="absolute bottom-4 left-4 rounded-full bg-black/85 px-4 py-2.5 text-sm font-medium text-white shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                aria-label={"Play " + title + " website walkthrough"}>
                ▶ Watch walkthrough
              </button>
            )}
          </>
        )}
      </div>
      {showMobile && capture?.mobile && (
        <details className="border-t border-[var(--border-soft)] px-4 py-3">
          <summary className="cursor-pointer text-sm font-medium">View mobile screenshot</summary>
          <div className="relative mx-auto mt-3 aspect-[390/844] w-full max-w-[280px] overflow-hidden rounded-xl border border-[var(--border-soft)]">
            <Image src={capture.mobile} alt={title + " mobile website screenshot"} fill sizes="280px" className="object-contain" />
          </div>
        </details>
      )}
    </div>
  );
}
