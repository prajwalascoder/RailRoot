import { modules } from "@/config/modules";
import { Brand } from "@/components/layout/brand";

const branches = [
  { x: 130, y: 106, path: "M 316 189 H 238 Q 222 189 222 173 V 122 Q 222 106 206 106 H 130" },
  { x: 130, y: 215, path: "M 316 215 H 130" },
  { x: 130, y: 324, path: "M 316 241 H 238 Q 222 241 222 257 V 308 Q 222 324 206 324 H 130" },
  { x: 502, y: 106, path: "M 316 189 H 394 Q 410 189 410 173 V 122 Q 410 106 426 106 H 502" },
  { x: 502, y: 215, path: "M 316 215 H 502" },
  { x: 502, y: 324, path: "M 316 241 H 394 Q 410 241 410 257 V 308 Q 410 324 426 324 H 502" },
];

export function Network() {
  return (
    <figure className="network" aria-label="Railroot connects webhooks, jobs, queues, notifications, API testing and backups">
      <div className="network-caption"><span className="network-legend" /> INFRASTRUCTURE TOPOLOGY</div>
      <div className="network-canvas" aria-hidden="true">
        <svg className="network-lines" viewBox="0 0 632 430" fill="none">
          <circle cx="316" cy="215" r="84" className="network-ring" />
          <circle cx="316" cy="215" r="118" className="network-ring outer" />
          {branches.map(({ path }, index) => (
            <g key={path}>
              <path d={path} className="network-wire" />
              <path d={path} pathLength="100" className="network-flow" style={{ animationDelay: `${index * -0.72}s` }} />
            </g>
          ))}
        </svg>
        <div className="network-core"><Brand symbol eager /></div>
        {modules.map(({ id, title, icon: Icon }, index) => (
          <div className="network-node" key={id} style={{ left: `${branches[index].x / 6.32}%`, top: `${branches[index].y / 4.3}%` }}>
            <Icon size={18} /><span>{title}</span>
          </div>
        ))}
      </div>
      <div className="network-key"><span /> 6 MODULES <i /> 1 SHARED PLATFORM</div>
    </figure>
  );
}
