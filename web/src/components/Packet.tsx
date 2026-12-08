import { dataPath, loopPath } from "./runink-products";

/**
 * A cube travelling the loop. `data` cubes ride the data centre cables,
 * the others ride the learning loop on the asphalt.
 */
export function Packet({ index, data = false }: { index: number; data?: boolean }) {
  return (
    <g className="moving-packet" aria-hidden="true">
      <rect
        x="-7"
        y="-7"
        width="14"
        height="14"
        rx="2"
        className={data ? "packet-data" : "packet-cube"}
      />
      <animateMotion
        dur={data ? "5s" : "14s"}
        repeatCount="indefinite"
        begin={`${-index * (data ? 1.25 : 2.33)}s`}
        path={data ? dataPath : loopPath}
      />
    </g>
  );
}
