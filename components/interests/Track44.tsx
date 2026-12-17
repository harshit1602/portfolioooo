/* One closed circuit whose fast parts spell 44, Lewis Hamilton's number */
const CIRCUIT =
  "M190 200V50Q190 34 178 46L92 136Q80 150 98 150H215Q232 150 232 167V205Q232 222 249 222H353Q370 222 370 205V50Q370 34 358 46L272 136Q260 150 278 150H405Q422 150 422 167V236Q422 254 404 254H208Q190 254 190 236Z";
const FOURS = "M190 212V50Q190 34 178 46L92 136Q80 150 98 150H214M370 212V50Q370 34 358 46L272 136Q260 150 278 150H398";

export function Track44() {
  return (
    <svg viewBox="40 10 420 262" preserveAspectRatio="xMidYMid meet" className="track" aria-hidden="true">
      <path d={CIRCUIT} className="track-road" />
      <path d={FOURS} className="track-fours" />
      <path d={CIRCUIT} pathLength={1} className="track-trail" />
      <path d={CIRCUIT} pathLength={1} className="track-car" />
    </svg>
  );
}
