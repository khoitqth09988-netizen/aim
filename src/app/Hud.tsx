'use client';

import { Gauge, Shield, Target, Wifi } from 'lucide-react';
import { WEAPONS, WEAPON_ORDER, type WeaponId } from '@/shared/weapons';
import type { GameMode } from '@/shared/bots';
import type { GameSettings } from '@/lib/settings';
import type { RemotePlayer } from '@/lib/online';

export type HudStats = {
  health: number;
  weapon: WeaponId;
  ammo: number;
  ammos: Record<WeaponId, number>;
  kills: number;
  shots: number;
  hits: number;
  headshots: number;
  time: number;
  reloading: boolean;
  medkits: number;
  wave: number;
  remaining: number;
  mode: GameMode;
  crouching: boolean;
  ads: boolean;
  downed: boolean;
  bleedout: number;
  pingMs: number;
};

export function formatTime(seconds: number): string {
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(
    Math.floor(seconds % 60),
  ).padStart(2, '0')}`;
}

export default function Hud({
  stats,
  settings,
  onlineConnected,
  roomName,
  hitState,
  banner,
  nearbyDownedName,
  tabOpen,
  roster,
  radarCanvasRef,
  onSelectWeapon,
}: {
  stats: HudStats;
  settings: GameSettings;
  onlineConnected: boolean;
  roomName?: string;
  hitState: 'none' | 'body' | 'head';
  banner: string;
  nearbyDownedName: string;
  tabOpen: boolean;
  roster: RemotePlayer[];
  radarCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  onSelectWeapon: (weapon: WeaponId) => void;
}) {
  const accuracy = stats.shots ? Math.round((stats.hits / stats.shots) * 100) : 0;
  const activeSpec = WEAPONS[stats.weapon];

  return (
    <>
      {/* Top Status Strip */}
      <div className="play-top">
        <div>
          <span className="live-dot" />
          {stats.mode === 'waves' ? `ĐỢT ${String(stats.wave).padStart(2, '0')}` : 'TỰ DO'}
          <small>
            {' '}
            /{' '}
            {stats.mode === 'waves'
              ? `CÒN ${stats.remaining} MỤC TIÊU`
              : onlineConnected
                ? `CO-OP ${roomName}`
                : 'ĐẤU VỚI BOT'}
          </small>
        </div>
        <strong>{formatTime(stats.time)}</strong>
        {onlineConnected && (
          <div className="ping-pill">
            <Wifi size={12} /> {stats.pingMs > 0 ? `${stats.pingMs} ms` : 'ONLINE'}
          </div>
        )}
      </div>

      {/* Tactical Radar / Minimap */}
      {settings.showMinimap && (
        <div className="radar-wrap" aria-hidden="true">
          <canvas ref={radarCanvasRef} width={136} height={136} className="radar-canvas" />
          <div className="radar-caption">RADAR · [TAB] ĐỘI HÌNH</div>
        </div>
      )}

      {/* DMR Scope Vignette when Aiming Down Sights */}
      {stats.ads && stats.weapon === 'dmr' && <div className="scope-overlay" aria-hidden="true" />}

      {/* Center Dynamic Crosshair */}
      <div
        className={`crosshair style-${settings.crosshairStyle} ${
          stats.ads ? 'ads' : ''
        } ${hitState === 'head' ? 'headshot' : hitState === 'body' ? 'hit' : ''}`}
        style={{ '--ch-color': settings.crosshairColor } as React.CSSProperties}
      >
        <span />
        <span />
        <span />
        <span />
        <i />
      </div>
      {hitState === 'head' && <div className="headshot-tag">HEADSHOT ×2</div>}

      {/* Tactical Wave / Pickup / Revive Notifications */}
      {banner && <div className="hud-banner">{banner}</div>}

      {stats.downed && (
        <div className="downed-alert">
          <b>⚠ BẠN ĐANG BỊ GỤC ({stats.bleedout}s)</b>
          <span>Hãy di chuyển về phía đồng đội để được cứu!</span>
        </div>
      )}

      {!stats.downed && nearbyDownedName && (
        <div className="revive-prompt">
          NHẤN <b>[E]</b> ĐỂ CỨU ĐỒNG ĐỘI <strong>{nearbyDownedName}</strong>
        </div>
      )}

      {/* In-Match Squad Scoreboard ([Tab]) */}
      {tabOpen && (
        <div className="tab-scoreboard">
          <div className="tab-title">
            <span>ĐỘI HÌNH CHIẾN ĐẤU {onlineConnected && roomName ? `· PHÒNG ${roomName}` : ''}</span>
            <small>ĐỢT {stats.wave}</small>
          </div>
          <div className="tab-row header">
            <span>ĐẶC VỤ</span>
            <span>TRẠNG THÁI</span>
            <span>SINH LỰC</span>
            <span>HẠ GỤC</span>
          </div>
          <div className="tab-row self">
            <span>{settings.agentName} (BẠN)</span>
            <span>{stats.downed ? 'ĐANG GỤC' : 'CHIẾN ĐẤU'}</span>
            <span>{stats.health} HP</span>
            <strong>{stats.kills}</strong>
          </div>
          {roster.map(ally => (
            <div className="tab-row" key={ally.id}>
              <span>{ally.name}</span>
              <span>{ally.downed ? '⚠ CẦN CỨU' : ally.health > 0 ? 'CHIẾN ĐẤU' : 'ĐÃ HẠ'}</span>
              <span>{ally.health} HP</span>
              <strong>{ally.kills ?? 0}</strong>
            </div>
          ))}
        </div>
      )}

      {/* Bottom Tactical HUD */}
      <div className="playing-hud">
        <div className="hud-health">
          <div className="hud-label">
            <Shield size={14} /> SINH LỰC{' '}
            {stats.crouching && <em className="stance-pill">NGỒI NẤP</em>}
          </div>
          <div className={`hud-value ${stats.health <= 30 ? 'low' : ''}`}>
            {stats.health}
            <small> / 100</small>
          </div>
          <div className="health-track">
            <i style={{ width: `${stats.health}%` }} />
          </div>
        </div>

        <div className="hud-center-stack">
          <div className="weapon-bar">
            {WEAPON_ORDER.map(id => {
              const w = WEAPONS[id];
              const active = stats.weapon === id;
              return (
                <button
                  key={id}
                  type="button"
                  className={`weapon-slot ${active ? 'active' : ''}`}
                  onPointerDown={e => {
                    e.stopPropagation();
                    onSelectWeapon(id);
                  }}
                >
                  <small>[{w.slot}]</small>
                  <b>{w.code}</b>
                  <span>{stats.ammos[id]}</span>
                </button>
              );
            })}
          </div>

          <div className="hud-score">
            <div>
              <span className="med-icon">✚</span> [Q] MÁU <strong>{stats.medkits}</strong>
            </div>
            <div>
              <Target size={14} /> HẠ GỤC <strong>{String(stats.kills).padStart(2, '0')}</strong>
            </div>
            <div>
              ◎ HS <strong>{stats.headshots}</strong>
            </div>
            <div>
              <Gauge size={14} /> CX <strong>{accuracy}%</strong>
            </div>
          </div>
        </div>

        <div className="hud-ammo">
          <div className="hud-label">
            {activeSpec.code} <span> / {activeSpec.label}</span>
          </div>
          <div className="hud-value">
            {String(stats.ammo).padStart(2, '0')}
            <small> / {String(activeSpec.magazine).padStart(2, '0')}</small>
          </div>
          <div className="ammo-caption">
            {stats.reloading
              ? 'ĐANG NẠP ĐẠN...'
              : stats.ads
                ? 'ĐANG NGẮM CHUẨN (ADS)'
                : '[R] NẠP · [CHUỘT PHẢI] NGẮM'}
          </div>
        </div>
      </div>
    </>
  );
}
