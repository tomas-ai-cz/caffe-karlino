"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { site } from "@/data/site";

export function MapEmbed() {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!ref.current || mapRef.current) return;

    const map = L.map(ref.current, {
      center: [site.coords.lat, site.coords.lng],
      zoom: 16,
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer(
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }
    ).addTo(map);

    const icon = L.divIcon({
      className: "kk-pin",
      html: `<div style="
        width: 36px; height: 36px; border-radius: 50%;
        background: #C75B3D; border: 3px solid #F5EDE0;
        box-shadow: 0 8px 24px rgba(42, 24, 16, 0.35);
        display: flex; align-items: center; justify-content: center;
        color: #F5EDE0; font-family: serif; font-style: italic; font-weight: 700;
      ">C</div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    });

    L.marker([site.coords.lat, site.coords.lng], { icon })
      .addTo(map)
      .bindPopup(
        `<strong style="font-family: serif;">${site.name}</strong><br/>${site.address.street}, ${site.address.city}`
      );

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      ref={ref}
      className="h-full w-full min-h-[420px]"
      role="img"
      aria-label={`Mapa lokace ${site.name}`}
    />
  );
}
