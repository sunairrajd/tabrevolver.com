"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface DemoVideoEmbedProps {
  videoId: string;
  title: string;
  playLabel: string;
}

export function DemoVideoEmbed({
  videoId,
  title,
  playLabel,
}: DemoVideoEmbedProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
    trackEvent("clicked_demo_video", {
      video_id: videoId,
      location: "home_demo_video",
    });
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-black/10 bg-[#1A1A1A] p-2 sm:p-3 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.16)]">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
        {isPlaying ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={handlePlay}
            aria-label={playLabel}
            className="group relative flex h-full w-full items-center justify-center focus:outline-none"
          >
            <Image
              src="/video-thumb.jpg"
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 960px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/35"
            />
            <span className="relative z-10 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-white text-[#1A1A1A] shadow-xl transition-transform duration-200 group-hover:scale-105">
              <Play className="ml-1 h-7 w-7 sm:h-8 sm:w-8 fill-[#1A1A1A]" />
            </span>
            <span className="sr-only">{playLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
}
