'use client';

import { Check, Compass, Map as MapIcon, Sparkles, X } from 'lucide-react';
import { ARENA_MAPS, MAP_ORDER, type ArenaMapSpec, type MapId } from '@/shared/maps';

export function MapBlueprintSvg({
  spec,
  size = 84,
}: {
  spec: ArenaMapSpec;
  size?: number;
}) {
  const half = spec.halfSize + 2;
  const toSvg = (v: number) => ((v + half) / (half * 2)) * size;
  const scaleLen = (len: number) => (len / (half * 2)) * size;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="map-blueprint-svg"
      aria-hidden="true"
    >
      <rect
        x={2}
        y={2}
        width={size - 4}
        height={size - 4}
        fill={spec.floorBase}
        fillOpacity={0.34}
        stroke={spec.accentColor}
        strokeOpacity={0.55}
        strokeWidth={1.2}
      />
      {/* Biome Terrain Channels / Pools */}
      {spec.id === 'solar_foundry' && (
        <>
          <rect
            x={4}
            y={toSvg(-13.7)}
            width={size - 8}
            height={scaleLen(3.4)}
            fill="#ff5918"
            fillOpacity={0.42}
          />
          <rect
            x={4}
            y={toSvg(10.3)}
            width={size - 8}
            height={scaleLen(3.4)}
            fill="#ff5918"
            fillOpacity={0.42}
          />
        </>
      )}
      {spec.id === 'emerald_jungle' && (
        <>
          <rect
            x={toSvg(-24)}
            y={toSvg(-8)}
            width={scaleLen(8)}
            height={scaleLen(16)}
            fill="#1f9a88"
            fillOpacity={0.45}
          />
          <rect
            x={toSvg(16)}
            y={toSvg(-8)}
            width={scaleLen(8)}
            height={scaleLen(16)}
            fill="#1f9a88"
            fillOpacity={0.45}
          />
        </>
      )}
      {spec.id === 'crimson_citadel' && (
        <circle
          cx={size / 2}
          cy={size / 2}
          r={scaleLen(7.2)}
          fill="none"
          stroke="#ff4229"
          strokeOpacity={0.55}
          strokeWidth={scaleLen(2.2)}
        />
      )}
      <line
        x1={size / 2}
        y1={4}
        x2={size / 2}
        y2={size - 4}
        stroke={spec.accentColor}
        strokeOpacity={0.18}
        strokeWidth={1}
      />
      <line
        x1={4}
        y1={size / 2}
        x2={size - 4}
        y2={size / 2}
        stroke={spec.accentColor}
        strokeOpacity={0.18}
        strokeWidth={1}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={scaleLen(4.6)}
        fill="none"
        stroke={spec.accentColor}
        strokeOpacity={0.55}
        strokeWidth={1}
      />
      {spec.coverBlocks.map((b, idx) => (
        <rect
          key={idx}
          x={toSvg(b.x - b.w / 2)}
          y={toSvg(b.z - b.d / 2)}
          width={Math.max(2, scaleLen(b.w))}
          height={Math.max(2, scaleLen(b.d))}
          fill={b.h <= 1.6 ? spec.secondaryAccent : spec.accentColor}
          fillOpacity={b.h <= 1.6 ? 0.62 : 0.85}
        />
      ))}
      <circle
        cx={toSvg(spec.playerSpawn[0])}
        cy={toSvg(spec.playerSpawn[1])}
        r={2.8}
        fill="#ffffff"
      />
    </svg>
  );
}

export default function MapSelectorModal({
  selectedMapId,
  onSelectMap,
  onClose,
}: {
  selectedMapId: MapId;
  onSelectMap: (mapId: MapId) => void;
  onClose: () => void;
}) {
  const current = ARENA_MAPS[selectedMapId];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal-card maps-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Chọn bản đồ chiến đấu"
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">
              ĐỒ HỌA PBR CHÂN THỰC · 11 BẢN ĐỒ CHI TIẾT CAO (NORMAL + ROUGHNESS + AO)
            </span>
            <h2>
              <MapIcon size={22} /> CHỌN BẢN ĐỒ XUẤT KÍCH
            </h2>
          </div>
          <button className="icon-close" onClick={onClose} aria-label="Đóng">
            <X size={19} />
          </button>
        </div>

        <div className="maps-grid">
          {MAP_ORDER.map(id => {
            const m = ARENA_MAPS[id];
            const active = id === selectedMapId;
            return (
              <button
                key={id}
                type="button"
                className={`map-card ${active ? 'active' : ''}`}
                style={
                  {
                    '--map-accent': m.accentColor,
                    '--map-bg': `linear-gradient(135deg, ${m.skyTop} 0%, ${m.skyHorizon} 100%)`,
                  } as React.CSSProperties
                }
                onClick={() => onSelectMap(id)}
              >
                <div className="map-card-preview">
                  <MapBlueprintSvg spec={m} size={78} />
                </div>
                <div className="map-card-info">
                  <div className="map-card-top">
                    <span className="map-code">
                      #{String(m.index).padStart(2, '0')} · {m.code}
                    </span>
                    <em className="new-map-badge">
                      <Sparkles size={10} /> PBR HD
                    </em>
                  </div>
                  <b>{m.name}</b>
                  <small className="map-tag">{m.combatTag}</small>
                  <p>{m.description}</p>
                </div>
                {active && (
                  <span className="map-selected-mark">
                    <Check size={13} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="modal-footer map-modal-footer">
          <div className="selected-map-summary">
            <Compass size={16} />
            <span>
              ĐANG CHỌN: <strong>{current.name}</strong> ({current.halfSize * 2}×
              {current.halfSize * 2}m · {current.coverBlocks.length} công sự chi tiết)
            </span>
          </div>
          <button type="button" className="tactical-btn primary" onClick={onClose}>
            XÁC NHẬN BẢN ĐỒ
          </button>
        </div>
      </section>
    </div>
  );
}
