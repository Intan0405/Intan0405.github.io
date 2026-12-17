import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { Compass, ExternalLink, MapPin, Pencil } from 'lucide-react';
import type { LocationInfo } from '../types/portfolio';

interface PadangMapCardProps {
  location: LocationInfo;
  ownerName: string;
  isEditMode: boolean;
  onEditLocation: () => void;
}

interface Waypoint {
  id: string;
  label: string;
  lat: number;
  lng: number;
  zoom: number;
}

export function PadangMapCard({
  location,
  ownerName,
  isEditMode,
  onEditLocation,
}: PadangMapCardProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const [activeWaypoint, setActiveWaypoint] = useState<string>('base');

  const waypoints: Waypoint[] = useMemo(
    () => [
      {
        id: 'base',
        label: 'Lokasi Saya',
        lat: location.lat,
        lng: location.lng,
        zoom: location.zoom || 13,
      },
      {
        id: 'pusat',
        label: 'Pusat Padang',
        lat: -0.9471,
        lng: 100.4172,
        zoom: 13,
      },
      {
        id: 'pantai',
        label: 'Pantai Padang',
        lat: -0.9293,
        lng: 100.3497,
        zoom: 14,
      },
      {
        id: 'limau-manis',
        label: 'Limau Manis',
        lat: -0.9144,
        lng: 100.4596,
        zoom: 14,
      },
    ],
    [location.lat, location.lng, location.zoom]
  );

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [location.lat, location.lng],
        zoom: location.zoom || 13,
        scrollWheelZoom: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map);

      const customIcon = L.divIcon({
        className: 'custom-padang-pin',
        html: `
          <div style="position:relative;width:36px;height:36px;display:flex;align-items:center;justify-content:center;">
            <span style="position:absolute;width:36px;height:36px;border-radius:9999px;background:rgba(196,83,113,0.18);border:1px solid rgba(196,83,113,0.35);"></span>
            <span style="position:relative;width:16px;height:16px;border-radius:9999px;background:#C45371;border:3px solid #FFFFFF;box-shadow:0 3px 10px rgba(30,25,27,0.28);"></span>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        popupAnchor: [0, -14],
      });

      const marker = L.marker([location.lat, location.lng], { icon: customIcon }).addTo(map);
      marker.bindPopup(
        `<div style="min-width:170px;">
          <div style="font-weight:700;color:#1E191B;font-size:13px;">${ownerName}</div>
          <div style="color:#C45371;font-size:11px;font-weight:600;margin-top:2px;">${location.city}, ${location.province}</div>
          <div style="color:#5C5054;font-size:11px;margin-top:4px;line-height:1.4;">${location.address}</div>
        </div>`
      );

      mapInstanceRef.current = map;
      markerRef.current = marker;
    } else {
      const map = mapInstanceRef.current;
      map.setView([location.lat, location.lng], location.zoom || 13);
      if (markerRef.current) {
        markerRef.current.setLatLng([location.lat, location.lng]);
        markerRef.current.setPopupContent(
          `<div style="min-width:170px;">
            <div style="font-weight:700;color:#1E191B;font-size:13px;">${ownerName}</div>
            <div style="color:#C45371;font-size:11px;font-weight:600;margin-top:2px;">${location.city}, ${location.province}</div>
            <div style="color:#5C5054;font-size:11px;margin-top:4px;line-height:1.4;">${location.address}</div>
          </div>`
        );
      }
    }
  }, [location.lat, location.lng, location.zoom, location.city, location.province, location.address, ownerName]);

  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markerRef.current = null;
      }
    };
  }, []);

  const handleFlyTo = (wp: Waypoint) => {
    setActiveWaypoint(wp.id);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([wp.lat, wp.lng], wp.zoom, { duration: 0.7 });
      if (wp.id === 'base') {
        markerRef.current?.openPopup();
      }
    }
  };

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${location.lat},${location.lng}`;

  return (
    <div id="lokasi" className="panel-card scroll-mt-20 flex flex-col justify-between p-6 sm:p-7">
      {/* Header */}
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="font-mono-meta text-[11px] font-semibold tracking-[0.09em] text-[#C45371] uppercase">
              Geospatial Location
            </p>
            <h2 className="font-display mt-1 text-xl font-bold tracking-tight text-[#1E191B]">
              Peta Koordinat {location.city}
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="font-mono-meta rounded-full border border-[#E8DDD5] bg-[#FAF6F2] px-2.5 py-1 text-[10px] font-medium text-[#5C5054]">
              LAT {location.lat.toFixed(4)} | LNG {location.lng.toFixed(4)}
            </span>
            {isEditMode && (
              <button
                type="button"
                onClick={onEditLocation}
                className="inline-flex items-center gap-1 rounded-full border border-dashed border-[#C45371] bg-[#FDF8F9] px-2.5 py-1 text-[11px] font-semibold text-[#C45371] transition hover:bg-[#FBECEF]"
              >
                <Pencil className="h-3 w-3" />
                Edit
              </button>
            )}
          </div>
        </div>

        {/* Waypoint Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {waypoints.map((wp) => (
            <button
              key={wp.id}
              type="button"
              onClick={() => handleFlyTo(wp)}
              className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                activeWaypoint === wp.id
                  ? 'border-[#C45371] bg-[#FBECEF] text-[#AE425F]'
                  : 'border-[#E8DDD5] bg-white text-[#5C5054] hover:border-[#E8C5CE] hover:text-[#1E191B]'
              }`}
            >
              {wp.label}
            </button>
          ))}
        </div>

        {/* Leaflet Map Frame */}
        <div className="relative isolate z-0 mt-4 h-[265px] overflow-hidden rounded-[15px] border border-[#E8DDD5] bg-[#F4ECE4]">
          <div ref={mapContainerRef} className="portfolio-map h-full w-full" />
        </div>
      </div>

      {/* Footer Info + Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1E8E1] pt-4">
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[#1E191B]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C45371]" />
            <span className="truncate">{location.address}</span>
          </p>
          <p className="mt-0.5 line-clamp-1 text-[11px] text-[#8C7D82]">{location.note}</p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleFlyTo(waypoints[0])}
            className="inline-flex items-center gap-1 rounded-[10px] border border-[#E8DDD5] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#1E191B] transition hover:border-[#C45371] hover:text-[#C45371]"
          >
            <Compass className="h-3 w-3" />
            Reset {location.city}
          </button>

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-[10px] border border-[#E8C5CE] bg-[#FBECEF] px-2.5 py-1.5 text-[11px] font-semibold text-[#AE425F] transition hover:bg-[#C45371] hover:text-white"
          >
            Google Maps
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
