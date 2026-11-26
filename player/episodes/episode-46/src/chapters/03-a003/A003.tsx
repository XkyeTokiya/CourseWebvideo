import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003.css";

const STATE_BY_STEP = [
  "security-domain-defined",
  "boundary-isolation",
  "monitoring-overlay",
  "device-band-established",
  "device-roles-differentiated",
] as const;
type A3State = (typeof STATE_BY_STEP)[number];

const ZONES = [
  { idx: "业务 01", tag: "独立区域" },
  { idx: "业务 02", tag: "独立区域" },
  { idx: "业务 03", tag: "独立区域" },
] as const;

const MONITORING = [
  { idx: "01", name: "机密性 / 完整性", glyph: "lock" },
  { idx: "02", name: "异常监测", glyph: "pulse" },
  { idx: "03", name: "入侵防范", glyph: "shield" },
  { idx: "04", name: "DDoS 防护", glyph: "flood" },
] as const;

const DEVICES = [
  {
    idx: "01",
    name: "防火墙",
    role: "把不该进网络的挡在外面",
    glyph: "firewall",
  },
  {
    idx: "02",
    name: "入侵检测",
    role: "盯住可疑行为",
    glyph: "radar",
  },
  {
    idx: "03",
    name: "入侵防御",
    role: "发现的同时直接拦下",
    glyph: "guard",
  },
] as const;

function MonitorGlyph({ kind }: { kind: (typeof MONITORING)[number]["glyph"] }) {
  if (kind === "lock") {
    return (
      <svg viewBox="0 0 44 44" aria-hidden>
        <rect x="9" y="19" width="26" height="19" />
        <path d="M15 19 v-6 a7 7 0 0 1 14 0 v6" />
        <line x1="22" y1="25" x2="22" y2="32" />
      </svg>
    );
  }
  if (kind === "pulse") {
    return (
      <svg viewBox="0 0 44 44" aria-hidden>
        <polyline points="3,24 13,24 18,11 25,33 31,20 41,20" />
      </svg>
    );
  }
  if (kind === "shield") {
    return (
      <svg viewBox="0 0 44 44" aria-hidden>
        <path d="M22 5 L37 11 V23 C37 33 22 40 22 40 C22 40 7 33 7 23 V11 Z" />
        <path d="M15 22 L20 27 L30 16" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 44 44" aria-hidden>
      <path d="M3 12 H15 M3 22 H15 M3 32 H15" />
      <path d="M12 8 L18 12 L12 16 M12 18 L18 22 L12 26 M12 28 L18 32 L12 36" />
      <line x1="24" y1="5" x2="24" y2="39" />
      <line x1="31" y1="5" x2="31" y2="39" />
    </svg>
  );
}

function DeviceGlyph({ kind }: { kind: (typeof DEVICES)[number]["glyph"] }) {
  if (kind === "firewall") {
    return (
      <svg viewBox="0 0 120 56" aria-hidden>
        <rect x="6" y="6" width="108" height="44" />
        <line x1="6" y1="20" x2="114" y2="20" />
        <line x1="6" y1="35" x2="114" y2="35" />
        <line x1="42" y1="6" x2="42" y2="20" />
        <line x1="78" y1="6" x2="78" y2="20" />
        <line x1="24" y1="20" x2="24" y2="35" />
        <line x1="60" y1="20" x2="60" y2="35" />
        <line x1="96" y1="20" x2="96" y2="35" />
        <line x1="42" y1="35" x2="42" y2="50" />
        <line x1="78" y1="35" x2="78" y2="50" />
      </svg>
    );
  }
  if (kind === "radar") {
    return (
      <svg viewBox="0 0 120 56" aria-hidden>
        <circle cx="60" cy="28" r="22" />
        <circle cx="60" cy="28" r="13" />
        <circle cx="60" cy="28" r="4" />
        <line x1="60" y1="28" x2="93" y2="10" />
        <line x1="26" y1="49" x2="94" y2="49" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 56" aria-hidden>
      <path d="M60 4 L96 15 V30 C96 44 60 52 60 52 C60 52 24 44 24 30 V15 Z" />
      <line x1="36" y1="28" x2="84" y2="28" />
      <line x1="48" y1="16" x2="72" y2="40" />
      <line x1="72" y1="16" x2="48" y2="40" />
    </svg>
  );
}

export default function A003({ step }: ChapterStepProps) {
  const state: A3State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const boundaryVisible = state !== "security-domain-defined";
  const monitorVisible =
    state === "monitoring-overlay" ||
    state === "device-band-established" ||
    state === "device-roles-differentiated";
  const devicesVisible =
    state === "device-band-established" || state === "device-roles-differentiated";
  const rolesVisible = state === "device-roles-differentiated";

  return (
    <div
      className={`nw-scene scene-pad${boundaryVisible ? " is-boundary" : ""}${
        monitorVisible ? " is-monitor" : ""
      }${devicesVisible ? " is-devices" : ""}${rolesVisible ? " is-roles" : ""}`}
    >
      <header className="nw-head">
        <span className="nw-layer-tab">
          <span className="nw-layer-num hero-num">02</span>
          <span className="nw-layer-word">网络层</span>
        </span>
        <h2 className="nw-title">安全域、边界与检测防护</h2>
      </header>

      <div className="nw-main">
        <section className="nw-card nw-zone">
          <div className="nw-card-head">
            <span className="nw-card-idx">01</span>
            <p className="nw-card-title">安全域</p>
          </div>
          <p className="nw-zone-def">按业务特点划分。不同业务分隔开来，各自独立。</p>
          <div className="nw-zone-grid">
            {ZONES.map((zone, index) => (
              <div
                className="nw-zone-cell"
                key={zone.idx}
                style={{ "--nw-i": String(index) } as CSSProperties}
              >
                <span className="nw-zone-label">{zone.idx}</span>
                <span className="nw-zone-tag">{zone.tag}</span>
                <span className="nw-zone-mark" aria-hidden />
              </div>
            ))}
          </div>
          <p className="nw-zone-foot">分隔 · 独立</p>
        </section>

        <section className="nw-card nw-boundary">
          <div className="nw-boundary-content">
            <div className="nw-card-head">
              <span className="nw-card-idx">02</span>
              <p className="nw-card-title">边界</p>
            </div>
            <p className="nw-boundary-def">
              区域之间、网络与边界之间，建立必要的隔离和访问控制
            </p>
            <div className="nw-wall">
              <span className="nw-wall-side">区域之间</span>
              <span className="nw-wall-barrier" aria-hidden>
                <i />
                <i />
                <i />
              </span>
              <span className="nw-wall-side">网络与边界</span>
            </div>
            <p className="nw-wall-gate">隔离 + 访问控制</p>

            <div className="nw-monitor">
              <div className="nw-monitor-head">
                <span className="nw-monitor-label">监测与防护</span>
                <span className="nw-monitor-rule" aria-hidden />
              </div>
              <div className="nw-monitor-grid">
                {MONITORING.map((item, index) => (
                  <div
                    className="nw-monitor-cell"
                    key={item.idx}
                    style={{ "--nw-i": String(index) } as CSSProperties}
                  >
                    <span className="nw-monitor-glyph">
                      <MonitorGlyph kind={item.glyph} />
                    </span>
                    <span className="nw-monitor-name">{item.name}</span>
                  </div>
                ))}
              </div>
              <p className="nw-monitor-note">大量请求一下子涌来，服务不能被压垮</p>
            </div>
          </div>
        </section>
      </div>

      <section className="nw-devices" aria-hidden={!devicesVisible}>
        {DEVICES.map((device, index) => (
          <article
            className="nw-device"
            key={device.idx}
            style={{ "--nw-i": String(index) } as CSSProperties}
          >
            <span className="nw-device-idx hero-num">{device.idx}</span>
            <span className="nw-device-glyph">
              <DeviceGlyph kind={device.glyph} />
            </span>
            <span className="nw-device-name">{device.name}</span>
            <span className="nw-device-role">{device.role}</span>
          </article>
        ))}
      </section>
    </div>
  );
}
