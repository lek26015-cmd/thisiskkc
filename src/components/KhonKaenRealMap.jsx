"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

const KHON_KAEN_CENTER = [16.445, 102.831];

export default function KhonKaenRealMap({
  cafes,
  selectedId,
  onSelectCafe,
  pickMode = false,
  pickedCoords = null,
  onPickCoords,
  darkMode = false
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersLayerRef = useRef(null);
  const pickMarkerRef = useRef(null);
  const leafletRef = useRef(null);
  const [mapReady, setMapReady] = useState(false);

  // Initialize Leaflet map once on client
  useEffect(() => {
    let active = true;

    async function initMap() {
      const L = (await import("leaflet")).default;
      if (!active || !containerRef.current || mapRef.current) return;
      leafletRef.current = L;

      const map = L.map(containerRef.current, {
        center: KHON_KAEN_CENTER,
        zoom: 13,
        zoomControl: false,
        attributionControl: false
      });

      L.control.zoom({ position: "bottomleft" }).addTo(map);
      L.control.attribution({ position: "bottomleft", prefix: false }).addTo(map);

      // Standard OpenStreetMap tiles (100% free, no API key, Thai+English street labels)
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap contributors"
      }).addTo(map);

      markersLayerRef.current = L.layerGroup().addTo(map);
      mapRef.current = map;
      setMapReady(true);
    }

    initMap();

    return () => {
      active = false;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      setMapReady(false);
    };
  }, []);

  // Handle tap-to-pick mode on the map
  useEffect(() => {
    const map = mapRef.current;
    if (!mapReady || !map) return;

    const handleClick = (e) => {
      if (pickMode && onPickCoords) {
        onPickCoords({
          lat: Number(e.latlng.lat.toFixed(5)),
          lng: Number(e.latlng.lng.toFixed(5))
        });
      }
    };

    map.on("click", handleClick);
    return () => {
      map.off("click", handleClick);
    };
  }, [mapReady, pickMode, onPickCoords]);

  // Render picked pin when in pickMode
  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!mapReady || !L || !map) return;

    if (pickMarkerRef.current) {
      map.removeLayer(pickMarkerRef.current);
      pickMarkerRef.current = null;
    }

    if (pickMode && pickedCoords) {
      const pickIcon = L.divIcon({
        className: "",
        html: `<div style="transform:translate(-50%,-100%);display:inline-flex;align-items:center;gap:6px;background:#EB6B26;color:#fff;padding:6px 12px;border-radius:999px;font-weight:700;font-size:12px;white-space:nowrap;box-shadow:0 8px 20px rgba(235,107,38,0.5);border:2px solid #fff;">ตำแหน่งร้านใหม่</div>`,
        iconSize: [0, 0]
      });
      pickMarkerRef.current = L.marker([pickedCoords.lat, pickedCoords.lng], {
        icon: pickIcon,
        zIndexOffset: 1000
      }).addTo(map);
    }
  }, [mapReady, pickMode, pickedCoords]);

  // Render cafe markers immediately once mapReady is true
  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    if (!mapReady || !L || !map || !layer) return;

    layer.clearLayers();

    cafes.forEach((cafe) => {
      if (typeof cafe.lat !== "number" || typeof cafe.lng !== "number") return;
      const isSelected = cafe.id === selectedId;

      const bg = isSelected ? "#EB6B26" : "#12315B";
      const scale = isSelected ? "scale(1.12)" : "scale(1)";
      const ring = isSelected
        ? "0 0 0 5px rgba(235,107,38,0.32), 0 8px 20px rgba(18,49,91,0.35)"
        : "0 4px 12px rgba(18,49,91,0.28)";

      const icon = L.divIcon({
        className: "",
        html: `
          <div style="transform:translate(-50%,-100%) ${scale};transition:transform 0.2s ease;display:inline-flex;align-items:center;gap:6px;background:${bg};color:#fff;padding:5px 11px;border-radius:999px;font-family:inherit;font-size:11px;font-weight:700;white-space:nowrap;border:2px solid #fff;box-shadow:${ring};cursor:pointer;">
            <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${isSelected ? "#fff" : "#EB6B26"};"></span>
            <span>${cafe.name.length > 18 ? cafe.name.slice(0, 18) + "…" : cafe.name}</span>
          </div>
        `,
        iconSize: [0, 0]
      });

      const marker = L.marker([cafe.lat, cafe.lng], {
        icon,
        zIndexOffset: isSelected ? 600 : 100
      });

      marker.on("click", () => {
        if (!pickMode && onSelectCafe) {
          onSelectCafe(cafe.id);
        }
      });

      marker.addTo(layer);

      if (isSelected && !pickMode) {
        map.flyTo([cafe.lat, cafe.lng], Math.max(map.getZoom(), 14), {
          duration: 0.65
        });
      }
    });
  }, [mapReady, cafes, selectedId, pickMode, onSelectCafe]);

  return (
    <div
      ref={containerRef}
      className={`w-full h-full z-0 ${pickMode ? "cursor-crosshair" : ""} ${
        darkMode ? "[&_.leaflet-tile-pane]:invert [&_.leaflet-tile-pane]:hue-rotate-180 [&_.leaflet-tile-pane]:brightness-95" : ""
      }`}
      aria-label="แผนที่คาเฟ่ขอนแก่น"
    />
  );
}
