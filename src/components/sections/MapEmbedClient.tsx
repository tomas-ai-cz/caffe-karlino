"use client";

import dynamic from "next/dynamic";

export const MapEmbedClient = dynamic(
  () => import("@/components/sections/MapEmbed").then((m) => m.MapEmbed),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full min-h-[420px] rounded-2xl bg-espresso/5 animate-pulse" />
    ),
  }
);
