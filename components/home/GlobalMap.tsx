import GlobalMapRoutes, { type MapRoute } from "@/components/home/GlobalMapRoutes";
import { HOST, INSTITUTIONS_ALL } from "@/components/about/globeInstitutions";
import { DOTS_PATH, MAP_HEIGHT, MAP_LAT_TOP, MAP_WIDTH } from "@/components/home/worldDotMap.data";

// ---- Tweakables -----------------------------------------------------------
// Dot diameter in viewBox units (map is 1000 wide). Dot spacing is baked into
// worldDotMap.data.ts: change SPACING in scripts/generate-dot-map.mjs and rerun.
const DOT_SIZE = 3.8;

// Miller projection, matching scripts/generate-dot-map.mjs.
const scale = MAP_WIDTH / (2 * Math.PI);
const millerY = (lat: number) => 1.25 * Math.log(Math.tan(Math.PI / 4 + (0.4 * lat * Math.PI) / 180));
const project = ({ lat, lng }: { lat: number; lng: number }) => ({
  x: ((lng + 180) / 360) * MAP_WIDTH,
  y: (millerY(MAP_LAT_TOP) - millerY(lat)) * scale,
});

const round = (n: number) => Math.round(n * 10) / 10;

/** Schools closer than this (viewBox units) share one node, e.g. several in Hong Kong. */
const MERGE_DISTANCE = 8;
const NEIGHBOURS = 3;
/** Longitudes splitting North America, Europe, and Asia + Australia. */
const CLUSTER_BOUNDS = [-30, 60];
/** Extra links between clusters (and Vancouver to Mexico), by institution name. */
const LONG_LINKS: [string, string][] = [
  [HOST.name, "Universidad Panamericana"],
  ["University of Alberta", "The University of Manchester"],
  ["Concordia University", "Technological University Dublin"],
  ["Universidad Panamericana", "Technological University Dublin"],
  ["The University of Manchester", "Korea University Business School"],
  ["Corvinus University of Budapest", "Chulalongkorn University"],
];

type Node = { x: number; y: number };
type Edge = [number, number];

const distance = (a: Node, b: Node) => Math.hypot(a.x - b.x, a.y - b.y);

/** Indices of the outermost nodes in order (monotone chain convex hull). */
function outline(indices: number[]) {
  const sorted = [...indices].sort((a, b) => nodes[a].x - nodes[b].x || nodes[a].y - nodes[b].y);
  const turn = (o: Node, a: Node, b: Node) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const half = (order: number[]) => {
    const chain: number[] = [];
    for (const index of order) {
      while (chain.length > 1 && turn(nodes[chain[chain.length - 2]], nodes[chain[chain.length - 1]], nodes[index]) <= 0) {
        chain.pop();
      }
      chain.push(index);
    }
    return chain.slice(0, -1);
  };
  return [...half(sorted), ...half([...sorted].reverse())];
}

// Node 0 is CaseIT (the host).
const nodes: Node[] = [];
for (const place of [HOST, ...INSTITUTIONS_ALL]) {
  const { x, y } = project(place);
  const node = { x: round(x), y: round(y) };
  if (nodes.every((other) => distance(node, other) >= MERGE_DISTANCE)) nodes.push(node);
}

function buildWeb(): Edge[] {
  const edges = new Map<string, Edge>();
  const group = nodes.map((_, index) => index);
  const link = (a: number, b: number) => {
    edges.set(a < b ? `${a}-${b}` : `${b}-${a}`, [a, b]);
    const from = group[b];
    group.forEach((value, index) => {
      if (value === from) group[index] = group[a];
    });
  };

  nodes.forEach((node, index) => {
    nodes
      .map((other, otherIndex) => ({ otherIndex, length: distance(node, other) }))
      .filter(({ otherIndex }) => otherIndex !== index)
      .sort((a, b) => a.length - b.length)
      .slice(0, NEIGHBOURS)
      .forEach(({ otherIndex }) => link(index, otherIndex));
  });

  // Join separate clusters with their two shortest links, so the join is a loop too.
  while (group.some((value) => value !== group[0])) {
    const candidates = nodes
      .flatMap((a, i) => nodes.map((b, j) => ({ i, j, length: distance(a, b) })))
      .filter(({ i, j }) => group[i] === group[0] && group[j] !== group[0])
      .sort((a, b) => a.length - b.length);
    const first = candidates[0];
    const second = candidates.find(
      ({ i, j }) => i !== first.i && j !== first.j && group[j] === group[first.j],
    );
    link(first.i, first.j);
    if (second) link(second.i, second.j);
  }

  // Outline each cluster so its general shape reads, then add the long-haul links.
  const bounds = CLUSTER_BOUNDS.map((lng) => project({ lat: 0, lng }).x);
  const clusters: number[][] = [[], [], []];
  nodes.forEach((node, index) => clusters[bounds.filter((x) => node.x > x).length].push(index));
  for (const cluster of clusters) {
    const ring = outline(cluster);
    ring.forEach((index, i) => link(index, ring[(i + 1) % ring.length]));
  }

  const nodeFor = (name: string) => {
    const place = [HOST, ...INSTITUTIONS_ALL].find((item) => item.name === name);
    if (!place) throw new Error(`Unknown institution on the map: ${name}`);
    const point = project(place);
    return nodes.reduce((best, node, index) => (distance(node, point) < distance(nodes[best], point) ? index : best), 0);
  };
  LONG_LINKS.forEach(([from, to]) => link(nodeFor(from), nodeFor(to)));

  return [...edges.values()];
}

// Drawn outwards from CaseIT.
const fromHost = ([a, b]: Edge) => Math.min(distance(nodes[0], nodes[a]), distance(nodes[0], nodes[b]));
const routes: MapRoute[] = buildWeb()
  .sort((a, b) => fromHost(a) - fromHost(b))
  .map(([a, b]) => ({
    name: `${a}-${b}`,
    d: `M${nodes[a].x} ${nodes[a].y}L${nodes[b].x} ${nodes[b].y}`,
  }));

type GlobalMapProps = {
  className?: string;
  alt?: string;
};

export default function GlobalMap({
  className = "",
  alt = "Dotted world map with a web of lines connecting CaseIT in Vancouver with universities around the world",
}: GlobalMapProps) {
  const [host, ...points] = nodes;
  return (
    <div aria-label={alt} className={className.trim()} role="img">
      <GlobalMapRoutes height={MAP_HEIGHT} points={points} routes={routes} target={host} width={MAP_WIDTH}>
        <svg
          aria-hidden="true"
          className="block h-auto w-full"
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        >
          <path d={DOTS_PATH} fill="none" stroke="black" strokeLinecap="round" strokeWidth={DOT_SIZE} />
        </svg>
      </GlobalMapRoutes>
    </div>
  );
}
