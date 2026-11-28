import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { formatDate } from "@/lib/format";

// The team's stated base (Dubai, UAE) is used only as the view when no site
// has been published yet — no location is ever plotted unless it is stored.
const BASE_CENTER = [25.2048, 55.2708];
const BASE_ZOOM = 9;

const SITE_MARKER = L.divIcon({
  className: "symbiotix-site-marker",
  html: '<span style="display:flex;height:26px;width:26px;align-items:center;justify-content:center;border-radius:9999px;background:#173F32;border:2px solid #9ABF82;box-shadow:0 6px 16px rgba(23,63,50,.35)"><span style="height:8px;width:8px;border-radius:9999px;background:#9ABF82"></span></span>',
  iconSize: [26, 26],
  iconAnchor: [13, 13],
  popupAnchor: [0, -16],
});

function toPosition(site) {
  const lat = Number(site.latitude);
  const lng = Number(site.longitude);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
  return [lat, lng];
}

/** Frames the map around the published sites whenever the set of them changes. */
function MapFocus({ spotsKey, positions }) {
  const map = useMap();

  useEffect(() => {
    if (positions.length === 0) return;
    if (positions.length === 1) {
      map.setView(positions[0], 13);
      return;
    }
    map.fitBounds(L.latLngBounds(positions), { padding: [48, 48], maxZoom: 14 });
  }, [map, spotsKey]);

  return null;
}

export default function MonitoringMap({ sites = [], projectTitles = {} }) {
  const spots = useMemo(
    () =>
      sites
        .map((site) => ({ site, position: toPosition(site) }))
        .filter((spot) => spot.position),
    [sites]
  );

  const positions = spots.map((spot) => spot.position);
  const spotsKey = JSON.stringify(positions);
  const center = positions[0] ?? BASE_CENTER;

  return (
    <div className="relative z-0 overflow-hidden rounded-2xl border border-border/60 bg-card depth-shadow-md">
      <MapContainer
        center={center}
        zoom={BASE_ZOOM}
        scrollWheelZoom={false}
        className="h-[22rem] w-full sm:h-[28rem]"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapFocus spotsKey={spotsKey} positions={positions} />

        {spots.map(({ site, position }) => (
          <Marker key={site.id} position={position} icon={SITE_MARKER}>
            <Popup>
              <div className="min-w-[13rem]">
                <p className="font-heading text-sm font-bold text-primary">{site.name}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wide text-brand-teal">
                  {[site.site_type, site.monitoring_status].filter(Boolean).join(" · ")}
                </p>
                {site.description && (
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{site.description}</p>
                )}
                {site.habitat_notes && (
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{site.habitat_notes}</p>
                )}
                {site.monitoring_since && (
                  <p className="mt-2 text-[11px] text-muted-foreground">
                    Monitoring since {formatDate(site.monitoring_since)}
                  </p>
                )}
                {site.related_project_id && projectTitles[site.related_project_id] && (
                  <Link
                    to={`/projects/${site.related_project_id}`}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-teal hover:text-primary"
                  >
                    View project: {projectTitles[site.related_project_id]} <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
                <p className="mt-2 font-mono text-[10px] text-muted-foreground">
                  {position[0].toFixed(4)}, {position[1].toFixed(4)}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {spots.length === 0 && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-primary/25 p-6">
          <div className="max-w-md rounded-2xl border border-border/60 bg-card/95 p-5 text-center depth-shadow-lg">
            <MapPin className="mx-auto h-6 w-6 text-brand-teal" />
            <p className="mt-3 font-heading text-base font-bold text-primary">
              No monitoring sites published yet
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              A location appears here only once fieldwork there has begun.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}