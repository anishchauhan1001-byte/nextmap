'use client';

import * as L from 'leaflet';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import type { LatLngExpression } from 'leaflet';

type Property = {
  id: number;
  title: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  city: string;
  lat: number;
  lng: number;
};

type RealEstateMapViewProps = {
  properties: Property[];
  center: LatLngExpression;
};

const priceIcon = L.divIcon({
  className: 'priceMarker',
  html: '<span class="markerBubble">$</span>',
  iconSize: [34, 34],
  iconAnchor: [17, 17],
  popupAnchor: [0, -18]
});

export default function RealEstateMapView({ properties, center }: RealEstateMapViewProps) {
  return (
    <MapContainer center={center} zoom={11} scrollWheelZoom className="map">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {properties.map((property) => (
        <Marker key={property.id} position={[property.lat, property.lng]} icon={priceIcon}>
          <Popup>
            <strong>{property.title}</strong>
            <div>${property.price.toLocaleString()}</div>
            <div>
              {property.beds} bd | {property.baths} ba | {property.sqft} sqft
            </div>
            <div>{property.city}</div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
