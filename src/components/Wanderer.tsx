import { useState } from "react";
import { TRIPS } from "../data";
import { Card, Section } from "./ui";
import { cn } from "../utils/cn";

// very rough continent outlines, [lon, lat]
const LAND: [number, number][][] = [
  // North America
  [[-168,66],[-156,71],[-125,70],[-95,72],[-80,73],[-62,60],[-55,50],[-66,44],[-76,38],[-81,31],[-80,25],[-87,30],[-97,27],[-97,20],[-90,21],[-87,16],[-83,9],[-78,8],[-82,8],[-92,14],[-105,20],[-110,24],[-115,30],[-118,34],[-124,40],[-124,48],[-135,58],[-150,60],[-165,60]],
  // South America
  [[-78,8],[-70,12],[-60,10],[-50,0],[-35,-6],[-39,-15],[-48,-26],[-58,-36],[-65,-42],[-68,-52],[-72,-54],[-75,-45],[-71,-30],[-70,-18],[-81,-5],[-78,2]],
  // Eurasia
  [[-10,36],[-9,43],[-2,44],[-5,48],[2,51],[8,54],[10,58],[5,62],[15,69],[28,71],[45,68],[60,70],[80,73],[105,77],[140,72],[170,70],[180,66],[160,60],[155,52],[142,52],[135,44],[128,40],[126,35],[121,31],[122,40],[118,38],[122,30],[110,20],[106,10],[100,13],[103,2],[98,8],[97,17],[92,22],[87,21],[80,15],[77,8],[73,17],[67,25],[57,25],[56,27],[50,30],[48,29],[52,24],[56,24],[59,22],[52,16],[43,13],[35,28],[34,31],[27,37],[36,36],[30,36],[26,40],[23,37],[19,41],[13,45],[16,38],[9,44],[3,43],[-5,36]],
  // Africa
  [[-17,21],[-10,30],[-6,36],[10,37],[20,32],[32,31],[35,28],[43,12],[51,12],[40,-3],[40,-15],[35,-25],[27,-34],[18,-34],[12,-17],[13,-6],[9,3],[-8,4],[-15,11]],
  // Australia
  [[114,-22],[122,-18],[131,-12],[137,-12],[142,-11],[146,-19],[153,-26],[150,-37],[140,-38],[132,-32],[115,-34]],
  // Greenland
  [[-55,60],[-45,60],[-20,70],[-20,82],[-60,82],[-70,76]],
  // Iceland
  [[-24,64],[-14,65.5],[-14,63.5],[-22,63.3]],
  // UK
  [[-5,50],[1,51],[-2,58],[-6,57]],
  // Japan
  [[130,31],[135,34],[141,38],[142,44],[140,41],[135,36]],
  // Borneo / Indonesia
  [[109,1],[117,7],[119,1],[114,-4],[110,-3]],
  [[95,5],[106,-6],[120,-9],[110,-8],[100,-1]],
];

const toXY = (lon: number, lat: number): [number, number] => [lon + 180, 90 - lat];
const polyPts = (p: [number, number][]) => p.map(([lo, la]) => toXY(lo, la).join(",")).join(" ");

function haversine(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const R = 6371;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function Wanderer({ index }: { index: number }) {
  const trips = [...TRIPS].sort((a, b) => a.year - b.year);
  const [sel, setSel] = useState(trips[trips.length - 1].id);
  const trip = trips.find((t) => t.id === sel) ?? trips[0];

  const km = trips.slice(1).reduce((s, t, i) => s + haversine(trips[i], t), 0);
  const countries = new Set(trips.map((t) => t.country)).size;
  const route = trips.map((t) => toXY(t.lon, t.lat).join(",")).join(" ");

  return (
    <Section
      id="wanderer"
      index={index}
      lensId="wanderer"
      eyebrow="Wanderer"
      title="Places, in the order they changed me."
      blurb="Tap a pin or a passport stamp. Each trip comes with the highlight, the best thing I ate, and the tip I'd give a friend."
    >
      <Card className="relative overflow-hidden !p-0">
        <div className="absolute left-4 top-4 z-10 flex gap-2 font-mono text-xs">
          <span className="rounded-md bg-black/50 px-2.5 py-1 backdrop-blur">{trips.length} trips</span>
          <span className="rounded-md bg-black/50 px-2.5 py-1 backdrop-blur">{countries} countries</span>
          <span className="rounded-md bg-black/50 px-2.5 py-1 backdrop-blur">~{Math.round(km).toLocaleString()} km hopped</span>
        </div>
        <svg viewBox="0 5 360 140" className="block w-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),transparent_70%)]">
          <defs>
            <pattern id="dots" width="2.6" height="2.6" patternUnits="userSpaceOnUse">
              <circle cx="1.3" cy="1.3" r="0.7" fill="white" fillOpacity="0.5" />
            </pattern>
          </defs>
          {[-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150].map((lon) => (
            <line key={lon} x1={lon + 180} x2={lon + 180} y1={5} y2={145} stroke="white" strokeOpacity={0.05} strokeWidth={0.3} />
          ))}
          {[-45, -30, -15, 0, 15, 30, 45, 60, 75].map((lat) => (
            <line key={lat} y1={90 - lat} y2={90 - lat} x1={0} x2={360} stroke="white" strokeOpacity={lat === 0 ? 0.12 : 0.05} strokeWidth={0.3} />
          ))}
          {LAND.map((p, i) => (
            <polygon key={i} points={polyPts(p)} fill="url(#dots)" stroke="white" strokeOpacity={0.12} strokeWidth={0.3} strokeLinejoin="round" />
          ))}
          <polyline points={route} fill="none" stroke="var(--accent)" strokeOpacity={0.7} strokeWidth={0.5} strokeDasharray="2 2" className="animate-dash" />
          {trips.map((t) => {
            const [x, y] = toXY(t.lon, t.lat);
            const active = t.id === sel;
            return (
              <g key={t.id} onClick={() => setSel(t.id)} className="cursor-pointer">
                <circle cx={x} cy={y} r={6} fill="transparent" />
                {active && <circle cx={x} cy={y} r={2.5} fill="var(--accent)" className="animate-pulse-ring" />}
                <circle cx={x} cy={y} r={active ? 2.2 : 1.5} fill={active ? "var(--accent)" : "#fff"} stroke="#0a0a0f" strokeWidth={0.5} />
                <text x={x} y={y - 4} textAnchor="middle" fontSize={4} fill="white" fillOpacity={active ? 1 : 0.55} fontFamily="Space Grotesk" fontWeight={600}>
                  {t.city}
                </text>
              </g>
            );
          })}
        </svg>
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Card key={trip.id} className="animate-fade-up relative overflow-hidden">
          <div className="absolute -right-6 -top-6 text-[8rem] leading-none opacity-10">{trip.emoji}</div>
          <div className="relative">
            <div className="font-mono text-xs uppercase tracking-widest text-accent">
              {trip.year} · {trip.country}
            </div>
            <h3 className="mt-1 text-3xl font-bold">
              {trip.emoji} {trip.city}
            </h3>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-widest text-white/40">Highlight</dt>
                <dd className="text-white/85">{trip.highlight}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-widest text-white/40">Best bite</dt>
                <dd className="text-white/85">🍽️ {trip.food}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-widest text-white/40">Tip from me</dt>
                <dd className="text-white/85">💡 {trip.tip}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-widest text-white/40">Would go back?</dt>
                <dd className="mt-1 flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className={cn("h-2 flex-1 rounded-full", n <= trip.again ? "bg-accent" : "bg-white/10")} />
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {trips.map((t, i) => {
            const active = t.id === sel;
            return (
              <button
                key={t.id}
                onClick={() => setSel(t.id)}
                style={{ transform: `rotate(${[-2.5, 1.8, -1.2, 2.4, -2, 1.2][i % 6]}deg)` }}
                className={cn(
                  "relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 text-center transition-all duration-300 hover:!rotate-0 hover:scale-105",
                  active ? "border-accent bg-accent/10 text-accent" : "border-white/20 text-white/60 hover:border-white/50"
                )}
              >
                <span className="text-3xl">{t.emoji}</span>
                <span className="mt-2 text-sm font-bold uppercase tracking-wider">{t.city}</span>
                <span className="font-mono text-[10px] tracking-widest opacity-70">
                  {t.country} · {t.year}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
