import GlobalMapRoutes, { type MapPoint, type MapRoute } from "@/components/GlobalMapRoutes";
import { HOST, INSTITUTIONS_ALL } from "@/components/about/globeInstitutions";
import { DOTS_PATH, MAP_HEIGHT, MAP_LAT_TOP, MAP_WIDTH } from "@/components/worldDotMap.data";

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

const target = project(HOST);
const caseit: MapPoint = { name: "CaseIT", x: round(target.x), y: round(target.y) };
const points = INSTITUTIONS_ALL.map((institution) => {
  const point = project(institution);
  return { name: institution.name, x: round(point.x), y: round(point.y) };
});
const routes: MapRoute[] = points.map((point) => ({
  name: point.name,
  d: `M${point.x} ${point.y}L${caseit.x} ${caseit.y}`,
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
    <div aria-label={alt} className={className.trim()} role="group">
      <GlobalMapRoutes height={MAP_HEIGHT} points={points} routes={routes} target={caseit} width={MAP_WIDTH}>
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
