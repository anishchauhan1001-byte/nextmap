'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import type { LatLngExpression } from 'leaflet';

const MapView = dynamic(() => import('./RealEstateMapView'), { ssr: false });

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

const properties: Property[] = [
  { id: 1, title: 'Modern Loft', price: 420000, beds: 2, baths: 2, sqft: 1220, city: 'Brooklyn', lat: 40.6782, lng: -73.9442 },
  { id: 2, title: 'City Apartment', price: 380000, beds: 1, baths: 1, sqft: 840, city: 'Manhattan', lat: 40.7831, lng: -73.9712 },
  { id: 3, title: 'Family Townhouse', price: 650000, beds: 3, baths: 3, sqft: 1880, city: 'Queens', lat: 40.7282, lng: -73.7949 },
  { id: 4, title: 'Riverside Condo', price: 540000, beds: 2, baths: 2, sqft: 1330, city: 'Jersey City', lat: 40.7178, lng: -74.0431 }
];

export default function RealEstateMap() {
  const [maxPrice, setMaxPrice] = useState(800000);
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => properties.filter((p) => p.price <= maxPrice && `${p.title} ${p.city}`.toLowerCase().includes(query.toLowerCase())),
    [maxPrice, query]
  );

  const center: LatLngExpression = [40.73061, -73.935242];

  return (
    <main className="container">
      <aside className="sidebar">
        <h1>Real Estate Map</h1>
        <input placeholder="Search by title or city" value={query} onChange={(e) => setQuery(e.target.value)} />
        <label>Max price: ${maxPrice.toLocaleString()}</label>
        <input type="range" min={100000} max={800000} step={1000} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} />
        <ul>
          {filtered.map((p) => (
            <li key={p.id}>
              <strong>${p.price.toLocaleString()}</strong> - {p.title}
              <div>
                {p.beds} bd | {p.baths} ba | {p.sqft} sqft | {p.city}
              </div>
            </li>
          ))}
        </ul>
      </aside>
      <section className="mapArea">
        <MapView properties={filtered} center={center} />
      </section>
    </main>
  );
}
