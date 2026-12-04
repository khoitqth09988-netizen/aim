'use client';

import { Flame, Gauge, Shield, Target } from 'lucide-react';
import { WEAPONS, WEAPON_ORDER, type WeaponId } from '@/shared/weapons';
import type { GameMode } from '@/shared/bots';
import type { GameSettings } from '@/lib/settings';

export type KillFeedEntry = {
  id: number;
  weaponCode: string;
  botLabel: string;
  headshot: boolean;
  points: number;
};

export type TargetEnemyReadout = {
  label: string;
  hpPercent: number;
  distanceMeters: number;
  color: string;
};

export type HudStats = {
  health: number;
  weapon: WeaponId;
  ammo: number;
  ammos: Record<WeaponId, number>;
  kills: number;
  shots: number;
  hits: number;
  headshots: number;
  points: number;
  streak: number;
  maxStreak: number;
  time: number;
  timeLeft: number;
  reloading: boolean;
  reloadProgress: number;
  medkits: number;
  wave: number;
  remaining: number;
  mode: GameMode;
  crouching: boolean;
  airborne: boolean;
  ads: boolean;
  fps: number;
  targetEnemy: TargetEnemyReadout | null;
};

export function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export default function Hud({
  stats,
  settings,
  mapCode,
  hitState,
  hurtAngleDeg,
  banner,
  killFeed,
  radarCanvasRef,
  onSelectWeapon,
}: {
  stats: HudStats;
  settings: GameSettings;
  mapCode: string;
  hitState: 'none' | 'body' | 'head';
  hurtAngleDeg: number | null;
  banner: string;
  killFeed: readonly KillFeedEntry[];
  radarCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  onSelectWeapon: (weapon: WeaponId) => void;
}) {
  const accuracy = stats.shots ? Math.round((stats.hits / stats.shots) * 100) : 0;
  const activeSpec = WEAPONS[stats.weapon];
  const timerValue = stats.mode === 'timeattack' ? stats.timeLeft : stats.time;
  const urgentTime = stats.mode === 'timeattack' && stats.timeLeft <= 15;
  const pipCount = Math.min(15, activeSpec.magazine);
  const filledPips = Math.round((stats.ammo / activeSpec.magazine) * pipCount);

  return (
    <>
      {/* Subtle Tactical Helmet Visor Brackets */}
      <div className="visor-frame" aria-hidden="true">
        <i className="vc tl" />
        <i className="vc tr" />
        <i className="vc bl" />
        <i className="vc br" />
      </div>

      {/* Top Combat Telemetry Console */}
      <div className="hud-top-console">
        <div className="console-seg mode">
          <span className="live-dot" />
          <div>
            <small>
              {stats.mode === 'waves'
                ? 'CHIẾN DỊCH ĐỢT SÓNG'
                : stats.mode === 'timeattack'
                  ? 'ĐUA ĐIỂM TỐC ĐỘ'
                  : 'HUẤN LUYỆN TỰ DO'}
            </small>
            <b>
              {stats.mode === 'waves'
                ? `ĐỢT ${String(stats.wave).padStart(2, '0')} · CÒN ${stats.remaining}`
                : stats.mode === 'timeattack'
                  ? `${stats.kills} HẠ GỤC`
                  : `ĐỢT LIÊN TỤC`}
            </b>
          </div>
        </div>

        <div className={`console-timer ${urgentTime ? 'urgent' : ''}`}>
          {formatTime(timerValue)}
        </div>

        <div className="console-seg score">
          <div>
            <small>ĐIỂM CHIẾN ĐẤU</small>
            <b>{stats.points.toLocaleString('vi-VN')}</b>
          </div>
          {stats.streak >= 2 && (
            <span className="streak-badge">
              <Flame size={13} /> ×{stats.streak}
            </span>
          )}
        </div>
      </div>

      {/* Top-Left Tactical Radar & Telemetry */}
      {settings.showMinimap && (
        <div className="radar-hud" aria-hidden="true">
          <canvas ref={radarCanvasRef} width={144} height={144} className="radar-canvas" />
          <div className="radar-meta">
            <span>{mapCode}</span>
            {settings.showFps && <b>{stats.fps} FPS</b>}
          </div>
        </div>
      )}
      {!settings.showMinimap && settings.showFps && (
        <div className="fps-standalone">{stats.fps} FPS</div>
      )}

      {/* Top-Right Live Kill Feed */}
      {killFeed.length > 0 && (
        <div className="kill-feed" aria-hidden="true">
          {killFeed.map(item => (
            <div className={`kill-card ${item.headshot ? 'hs' : ''}`} key={item.id}>
              <span className="kf-gun">{item.weaponCode}</span>
              <span className="kf-icon">{item.headshot ? '⚡ HEADSHOT' : '⌖'}</span>
              <b className="kf-target">{item.botLabel}</b>
              <em className="kf-pts">+{item.points}</em>
            </div>
          ))}
        </div>
      )}

      {/* Crystal-Clear DMR Precision Optical Scope Overlay (100% unobstructed center!) */}
      {stats.ads && stats.weapon === 'dmr' && (
        <div className="scope-overlay" aria-hidden="true">
          <div className="scope-ring">
            <span className="scope-line left" />
            <span className="scope-line right" />
            <span className="scope-line top" />
            <span className="scope-line bottom" />
            <div className="scope-telemetry left">OPTIC 2.2× · VORTEX-SR</div>
            <div className="scope-telemetry right">
              {stats.targetEnemy ? `MỤC TIÊU ${stats.targetEnemy.distanceMeters}M` : 'QUANG HỌC RÕ NÉT'}
            </div>
          </div>
        </div>
      )}

      {/* Open Holo-Reflex Sight Brackets for Rifle & Shotgun ADS */}
      {stats.ads && stats.weapon !== 'dmr' && (
        <div className="reflex-ads-brackets" aria-hidden="true">
          <i className="rb-left" />
          <i className="rb-right" />
        </div>
      )}

      {/* Live Enemy Target Lock Readout when aiming on a bot */}
      {stats.targetEnemy && (
        <div
          className="target-lock-pill"
          style={{ '--target-color': stats.targetEnemy.color } as React.CSSProperties}
          aria-hidden="true"
        >
          <span>
            ⌖ {stats.targetEnemy.label} · {stats.targetEnemy.distanceMeters}m
          </span>
          <b>{stats.targetEnemy.hpPercent}%</b>
          <div className="target-mini-hp">
            <i style={{ width: `${stats.targetEnemy.hpPercent}%` }} />
          </div>
        </div>
      )}

      {/* Directional Damage Indicator Arc */}
      {hurtAngleDeg !== null && (
        <div
          className="damage-direction"
          style={{ transform: `translate(-50%, -50%) rotate(${hurtAngleDeg}deg)` }}
          aria-hidden="true"
        >
          <i />
        </div>
      )}

      {/* Center Dynamic Crosshair + Reload Ring */}
      <div
        className={`crosshair style-${settings.crosshairStyle} ${stats.ads ? 'ads' : ''} ${
          stats.targetEnemy ? 'locked' : ''
        } ${hitState === 'head' ? 'headshot' : hitState === 'body' ? 'hit' : ''}`}
        style={{ '--ch-color': settings.crosshairColor } as React.CSSProperties}
      >
        <span />
        <span />
        <span />
        <span />
        <i />
        {stats.reloading && (
          <svg className="reload-ring" viewBox="0 0 44 44">
            <circle cx="22" cy="22" r="19" className="ring-bg" />
            <circle
              cx="22"
              cy="22"
              r="19"
              className="ring-fg"
              style={{
                strokeDashoffset: `${119.4 * (1 - stats.reloadProgress)}`,
              }}
            />
          </svg>
        )}
      </div>

      {hitState === 'head' && <div className="headshot-tag">⚡ HEADSHOT ×2</div>}
      {banner && <div className="hud-banner">{banner}</div>}

      {/* Bottom Visor Combat Panels */}
      <div className="playing-hud">
        {/* Left: Biometrics & Armor Health */}
        <div className="hud-panel bio-panel">
          <div className="hud-label-row">
            <span>
              <Shield size={14} /> GIÁP SINH HỌC
            </span>
            <em className="stance-tag">
              {stats.airborne ? 'TRÊN KHÔNG' : stats.crouching ? 'NGỒI NẤP' : 'CƠ ĐỘNG'}
            </em>
          </div>
          <div className="bio-main">
            <div className={`hud-big-num ${stats.health <= 30 ? 'critical' : ''}`}>
              {stats.health}
              <small>/100</small>
            </div>
            <div className="medkit-slots" title="Nhấn [Q] dùng Bộ cứu thương (+35 HP)">
              <small>[Q] CỨU THƯƠNG</small>
              <div>
                {[0, 1, 2, 3, 4].map(idx => (
                  <i key={idx} className={idx < stats.medkits ? 'filled' : ''} />
                ))}
              </div>
            </div>
          </div>
          <div className="segmented-hp">
            {Array.from({ length: 20 }, (_, idx) => {
              const threshold = (idx + 1) * 5;
              const active = stats.health >= threshold - 2;
              return (
                <i
                  key={idx}
                  className={`${active ? 'on' : ''} ${stats.health <= 30 && active ? 'crit' : ''}`}
                />
              );
            })}
          </div>
        </div>

        {/* Center: 3-Weapon Tactical Dock + Combat KPIs */}
        <div className="hud-center-dock">
          <div className="weapon-dock">
            {WEAPON_ORDER.map(id => {
              const w = WEAPONS[id];
              const active = stats.weapon === id;
              return (
                <button
                  key={id}
                  type="button"
                  className={`dock-slot ${active ? 'active' : ''}`}
                  style={{ '--slot-accent': w.accentHex } as React.CSSProperties}
                  onPointerDown={e => {
                    e.stopPropagation();
                    onSelectWeapon(id);
                  }}
                >
                  <span className="slot-key">[{w.slot}]</span>
                  <b>{w.code}</b>
                  <small>
                    {stats.ammos[id]}/{w.magazine}
                  </small>
                </button>
              );
            })}
          </div>

          <div className="combat-kpis">
            <div>
              <Target size={13} /> HẠ <strong>{String(stats.kills).padStart(2, '0')}</strong>
            </div>
            <div>
              ⚡ HS <strong>{stats.headshots}</strong>
            </div>
            <div>
              <Gauge size={13} /> CX <strong>{accuracy}%</strong>
            </div>
          </div>
        </div>

        {/* Right: Ballistics & Magazine Telemetry */}
        <div className="hud-panel ammo-panel">
          <div className="hud-label-row right">
            <span>{activeSpec.code}</span>
            <small>{activeSpec.label}</small>
          </div>
          <div className="ammo-main">
            <div className={`hud-big-num ${stats.ammo === 0 ? 'critical' : ''}`}>
              {String(stats.ammo).padStart(2, '0')}
              <small>/{String(activeSpec.magazine).padStart(2, '0')}</small>
            </div>
          </div>
          <div className="ammo-pips">
            {Array.from({ length: pipCount }, (_, idx) => (
              <i key={idx} className={idx < filledPips ? 'on' : ''} />
            ))}
          </div>
          <div className="ammo-hint">
            {stats.reloading
              ? 'ĐANG NẠP ĐẠN...'
              : stats.ads
                ? 'NGẮM QUANG HỌC SẮC NÉT (ADS)'
                : '[R] NẠP ĐẠN · [CHUỘT PHẢI] NGẮM'}
          </div>
        </div>
      </div>
    </>
  );
}
