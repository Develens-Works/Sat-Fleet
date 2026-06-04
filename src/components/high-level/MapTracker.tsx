// src/MapTracker.tsx
import { useEffect, useMemo, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, LayersControl, Polyline, FeatureGroup } from 'react-leaflet';
import L, { LatLngBoundsExpression, LatLngExpression } from 'leaflet';
import { EditControl } from 'react-leaflet-draw';
import "leaflet-draw/dist/leaflet.draw.css";

import "leaflet/dist/leaflet.css";
import { t } from 'i18next';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { createFarm } from '@/redux/thunks/userFarmsThunks';
import AddFieldsModal from '../modal/AddFieldsModal';

// ----- انواع داده‌ها -----
type EntityBase = {
  id: number;
  name: string;
  status: 'active' | 'inactive' | 'ready' | string;
  lat: number;
  lng: number;
};

type Person = EntityBase & { type: 'person' };
type Vehicle = EntityBase & { type: 'vehicle' };
type Entity = Person | Vehicle;

type MapTrackerProps = {
  showPathFor?: number[];
  selectedFarm?: any | null;
};

type PathPoint = { lat: number; lng: number };

const paths: Record<number, PathPoint[]> = {
  1: [
    { lat: 37.647816356682304, lng: -99.01911121825712 },
    { lat: 37.6369, lng: -99.0141 },
    { lat: 37.6349, lng: -99.0201 },
    { lat: 37.6463, lng: -99.0254 },
  ],
  3: [
    { lat: 37.6358, lng: -99.0146 },
    { lat: 37.6338, lng: -99.0209 },
    { lat: 37.64281489518224, lng: -99.025207676693675 },
  ],
};

const initialEntities: Entity[] = [
  {
    id: 1,
    type: 'person',
    name: 'Field Operator 01',
    status: 'active',
    lat: 37.63308238378391,
    lng: -99.01155504442025
  },
  {
    id: 2,
    type: 'vehicle',
    name: 'Loader-23',
    status: 'inactive',
    lat: 37.647816356682304,
    lng: -99.01911121825712
  },
  {
    id: 4,
    type: 'person',
    name: 'Survey Agent 02',
    status: 'active',
    lat: 37.637040822402464,
    lng: -99.018638957392305
  },
  {
    id: 3,
    type: 'vehicle',
    name: 'Truck-23',
    status: 'active',
    lat: 37.64281489518224,
    lng: -99.025207676693675
  }
];

const vehicleIcon: L.DivIcon = new L.DivIcon({
  className: 'vehicle-marker ',
  html: `<div style="
    width:25px;height:25px;border-radius:100%;
    background:#ff8000;border:2px solid #ff8000;
  "></div>`,
  iconSize: [25, 25],
  iconAnchor: [9, 9],
});

const activevehicleIcon: L.DivIcon = new L.DivIcon({
  className: 'vehicle-marker ',
  html: `<div class=' shadow-ping' style="
    width:25px;height:25px;border-radius:100%;
    background:#2b8a3e;border:2px solid #155d27;
  "></div>`,
  iconSize: [25, 25],
  iconAnchor: [9, 9],
});

const personIcon: L.DivIcon = new L.DivIcon({
  className: 'person-marker',
  html: `<div style="
    width:15px;height:15px;border-radius:100%;
    background:#6600ff;border:2px solid #6600ff;
    transform:translate(-50%,-50%);
  "></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

// ----- FitBounds -----
function FitBounds({ points }: { points: Entity[] }) {
  const map = useMap();
  const onceRef = useRef(false);

  useEffect(() => {
    if (!points.length || onceRef.current) return;
    setTimeout(() => {
      map.invalidateSize();
      const bounds = points.map(p => [p.lat, p.lng]) as [number, number][];
      map.fitBounds(bounds, { padding: [40, 40] });
      onceRef.current = true;
    }, 50);
  }, [points, map]);

  return null;
}

export default function MapTracker({ showPathFor, selectedFarm }: MapTrackerProps) {
  const dispatch = useAppDispatch();
  const [entities] = useState<Entity[]>(initialEntities);
  const userFarms = useAppSelector((state) => state.userFarms);
  const [newPolygonCoords, setNewPolygonCoords] = useState<number[][][] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [farmName, setFarmName] = useState("");
  const featureGroupRef = useRef<L.FeatureGroup>(null);

  // شبیه‌سازی آپدیت زنده
  const center: LatLngExpression = useMemo(() => [37.637040822402464, -99.018638957392305] as const, []);

  const pathColors: Record<number, string> = {
    1: "orange",
    2: "blue",
    3: "green",
  };

  const fallbackColor = "gray";

  const polygonToLatLng = (coords: number[][]) =>
    coords.map(([lng, lat]) => [lat, lng] as [number, number]);

  function FlyToFarm({ farm }: { farm: any }) {
    const map = useMap();

    useEffect(() => {
      if (!farm) return;

      setTimeout(() => {
        map.invalidateSize();

        const coords = farm.region.coordinates[0];
        const bounds = L.latLngBounds(
          polygonToLatLng(coords)
        );

        map.flyToBounds(bounds, {
          paddingTopLeft: [40, 80],
          paddingBottomRight: [40, 40],
          duration: 4,
        });
      }, 100);
    }, [farm, map]);

    return null;
  }

  const handlePolygonCreated = (e: any) => {
    const layer = e.layer as L.Polygon;

    // ✅ این باعث میشه لایه Draw شده در featureGroup بمونه (اگر edit/remove می‌خوای)
    // featureGroupRef.current?.addLayer(layer);

    // ✅ اگر نمی‌خوای همون لایه بمونه و فقط دیتا می‌خوای:
    featureGroupRef.current?.removeLayer(layer);  // ✅ مهم

    const latlngs = (layer.getLatLngs() as L.LatLng[][])[0];
    const ring = latlngs.map((ll) => [ll.lng, ll.lat]);
    if (ring.length) {
      ring.push(ring[0]);
      setNewPolygonCoords([ring]);
      setIsModalOpen(true);
    }
  };

  const handleSubmitFarm = () => {
    if (!farmName || !newPolygonCoords) return;

    const data = {
      name: farmName,
      region: newPolygonCoords, // همان ساختار backend
    };

    dispatch(createFarm(data));
    setIsModalOpen(false);
    setFarmName("");
    setNewPolygonCoords(null);
  };

  return (
    <div>
      <MapContainer
        center={center}
        zoom={8}
      >
        <FeatureGroup ref={featureGroupRef}>
          <EditControl
            position="topleft"
            onCreated={handlePolygonCreated}
            onDeleted={(e: any) => {
              console.log("deleted layers:", e.layers);
            }}
            draw={{
              polygon: {
                allowIntersection: false,
                showArea: false,
                drawError: {
                  color: "#e11d48",
                  message: "Polygon is not valid",
                },
                shapeOptions: {
                  color: "#16a34a",
                  weight: 3,
                },
              },
              polyline: false,
              rectangle: false,
              circle: false,
              circlemarker: false,
              marker: false,
            }}
            edit={{
              edit: false,
              remove: true,
            }}
          />
        </FeatureGroup>
        <LayersControl position="topleft">
          <LayersControl.BaseLayer name="OSM" checked>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer checked name="Satellite">
            <TileLayer
              subdomains={["mt0", "mt1", "mt2", "mt3"]}
              url={`https://{s}.google.com/vt?lyrs=s,h&x={x}&y={y}&z={z}`}
            />
          </LayersControl.BaseLayer>
          {/* {children} */}
        </LayersControl>

        <FitBounds points={entities} />

        {entities.map((e) => {
          if (!paths[e.id] || !paths[e.id].length) return null;
          if (showPathFor && !showPathFor.includes(e.id)) return null;

          const positions: any = paths[e.id].map(p => [p.lat, p.lng]);

          return <Polyline key={`path-${e.id}`} positions={positions} color={pathColors[e.id]} weight={5} opacity={0.8} />;
        })}

        {selectedFarm && <FlyToFarm farm={selectedFarm} />}

        {userFarms?.farms?.map((farm: any) => {
          const coords =
            farm.region?.coordinates?.[0];

          if (!coords) return null;

          return (
            <Polyline
              key={farm.id}
              positions={polygonToLatLng(coords)}
              pathOptions={{
                color: farm.is_selected ? "#2b8a3e" : "#3388ff",
                weight: 3,
                fillOpacity: 0.3,
              }}
            />
          );
        })}

        {entities.map((e) => (
          <Marker
            key={e.id}
            position={[e.lat, e.lng] as [number, number]}
            icon={e.type === 'person' ? personIcon : e.status === "active" ? activevehicleIcon : vehicleIcon}
          >
            <Popup>
              <div style={{ direction: 'rtl' }}>
                <b>{e.name}</b><br />
                {t("map.type")}: {t(`map.${e.type}`)}<br />
                {t("map.status")}: {t(`filters.status.${e.status}`)}<br />
                {t("map.specialists")}: {e.lat.toFixed(5)}, {e.lng.toFixed(5)}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {isModalOpen && (
        <AddFieldsModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          region={newPolygonCoords}
          t={t}
        />
      )}
    </div>
  );
}
