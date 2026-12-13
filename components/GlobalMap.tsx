import GlobalMapRoutes, { type MapNode, type MapRoute } from "@/components/GlobalMapRoutes";
import { DOTS_PATH, MAP_HEIGHT, MAP_LAT_TOP, MAP_WIDTH } from "@/components/worldDotMap.data";

// ---- Tweakables -----------------------------------------------------------
// Dot diameter in viewBox units (map is 1000 wide). Dot spacing is baked into
// worldDotMap.data.ts: change SPACING in scripts/generate-dot-map.mjs and rerun.
const DOT_SIZE = 3.8;

const VANCOUVER = { lat: 49.28, lng: -123.12 };

// Network cities (label shown on hover). Typical CaseIT university cities.
const CITIES = [
  { name: "Hong Kong", lat: 22.32, lng: 114.17 },
  { name: "Provo", lat: 40.23, lng: -111.66 },
  { name: "Montréal", lat: 45.5, lng: -73.57 },
  { name: "Mexico City", lat: 19.43, lng: -99.13 },
  { name: "Taipei", lat: 25.03, lng: 121.56 },
  { name: "Bangkok", lat: 13.76, lng: 100.5 },
  { name: "Sydney", lat: -33.87, lng: 151.21 },
  { name: "Maastricht", lat: 50.85, lng: 5.69 },
  { name: "Bogotá", lat: 4.71, lng: -74.07 },
  { name: "Singapore", lat: 1.35, lng: 103.82 },
  { name: "Mumbai", lat: 19.08, lng: 72.88 },
  { name: "Auckland", lat: -36.85, lng: 174.76 },
  { name: "Copenhagen", lat: 55.68, lng: 12.57 },
  { name: "Milan", lat: 45.46, lng: 9.19 },
  { name: "São Paulo", lat: -23.55, lng: -46.63 },
  { name: "Johannesburg", lat: -26.2, lng: 28.05 },
];

// Every city gets a line to Vancouver. On top of that, each city (and
// Vancouver) links to its NEIGHBOURS nearest cities, which builds the mesh.
const LINK_ALL_TO_CASEIT = true;
const NEIGHBOURS = 3;
// ---------------------------------------------------------------------------

// Miller projection, matching scripts/generate-dot-map.mjs.
const scale = MAP_WIDTH / (2 * Math.PI);
const millerY = (lat: number) => 1.25 * Math.log(Math.tan(Math.PI / 4 + (0.4 * lat * Math.PI) / 180));
const project = ({ lat, lng }: { lat: number; lng: number }) => ({
  x: ((lng + 180) / 360) * MAP_WIDTH,
  y: (millerY(MAP_LAT_TOP) - millerY(lat)) * scale,
});

const round = (n: number) => Math.round(n * 10) / 10;

const target = project(VANCOUVER);
const caseit: MapNode = { name: "CaseIT", x: round(target.x), y: round(target.y) };
const nodes: MapNode[] = CITIES.map((city) => {
  const p = project(city);
  return { name: city.name, x: round(p.x), y: round(p.y) };
});

const allNodes = [caseit, ...nodes];
const distance = (a: MapNode, b: MapNode) => Math.hypot(a.x - b.x, a.y - b.y);

// Unique straight edges. Lines into CaseIT come first so they draw first.
const edges = new Map<string, [MapNode, MapNode]>();
const addEdge = (from: MapNode, to: MapNode) => {
  const key = [from.name, to.name].sort().join("|");
  if (!edges.has(key)) edges.set(key, [from, to]);
};
if (LINK_ALL_TO_CASEIT) nodes.forEach((node) => addEdge(node, caseit));
for (const node of allNodes) {
  allNodes
    .filter((other) => other !== node)
    .sort((a, b) => distance(node, a) - distance(node, b))
    .slice(0, NEIGHBOURS)
    // Draw towards CaseIT when one end is Vancouver.
    .forEach((other) => (node === caseit ? addEdge(other, node) : addEdge(node, other)));
}

const routes: MapRoute[] = [...edges].map(([key, [from, to]]) => ({
  name: key,
  d: `M${from.x} ${from.y}L${to.x} ${to.y}`,
}));

type GlobalMapProps = {
  className?: string;
  alt?: string;
};

export default function GlobalMap({
  className = "",
  alt = "Dotted world map with a network of lines linking universities around the world to CaseIT in Vancouver",
}: GlobalMapProps) {
  return (
    <div aria-label={alt} className={`relative ${className}`.trim()} role="img">
      <svg
        aria-hidden="true"
        className="block h-auto w-full"
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      >
        <path d={DOTS_PATH} fill="none" stroke="black" strokeLinecap="round" strokeWidth={DOT_SIZE} />
      </svg>
      <GlobalMapRoutes height={MAP_HEIGHT} nodes={nodes} routes={routes} target={caseit} width={MAP_WIDTH} />
    </div>
  );
}
