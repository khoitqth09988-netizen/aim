'use client';

import { memo, useState } from 'react';
import {
  Camera,
  Check,
  Crosshair,
  Flame,
  HeartPulse,
  Infinity as InfinityIcon,
  Lock,
  Shield,
  Sparkles,
  Swords,
  Unlock,
  UserCheck,
  X,
} from 'lucide-react';
import {
  CAMERA_PERSPECTIVES,
  CAMERA_PERSPECTIVE_ORDER,
  type CameraPerspective,
} from '@/lib/settings';
import {
  AGENT_SKINS,
  AGENT_SKIN_ORDER,
  BOT_ORDER,
  BOT_SPECS,
  type AgentSkinId,
} from '@/shared/bots';
import { WEAPONS, WEAPON_ORDER, type WeaponId } from '@/shared/weapons';

function WeaponSilhouetteSvg({ id, color }: { id: WeaponId; color: string }) {
  return (
    <svg viewBox="0 0 140 44" className="armory-gun-svg" aria-hidden="true">
      {id === 'rifle' && (
        <g fill={color}>
          <rect x="14" y="16" width="76" height="10" rx="2" />
          <rect x="90" y="19" width="36" height="4" />
          <rect x="44" y="10" width="22" height="5" rx="1" opacity="0.8" />
          <polygon points="22,26 30,26 25,39 17,39" opacity="0.85" />
          <polygon points="56,26 66,26 70,40 60,40" />
        </g>
      )}
      {id === 'smg' && (
        <g fill={color}>
          <rect x="26" y="15" width="54" height="11" rx="2" />
          <rect x="80" y="17" width="38" height="7" rx="3" opacity="0.85" />
          <circle cx="58" cy="31" r="8" />
          <rect x="30" y="26" width="8" height="13" rx="1" />
          <rect x="44" y="10" width="18" height="4" />
        </g>
      )}
      {id === 'shotgun' && (
        <g fill={color}>
          <rect x="12" y="17" width="66" height="10" rx="2" />
          <rect x="78" y="16" width="46" height="4" />
          <rect x="78" y="21" width="42" height="4" opacity="0.8" />
          <rect x="82" y="25" width="24" height="5" rx="1" />
          <polygon points="12,22 28,22 20,38 8,38" opacity="0.9" />
        </g>
      )}
      {id === 'dmr' && (
        <g fill={color}>
          <rect x="10" y="17" width="64" height="9" rx="2" />
          <rect x="74" y="19" width="56" height="4" />
          <rect x="34" y="9" width="36" height="6" rx="2" />
          <rect x="52" y="26" width="10" height="11" />
          <polygon points="10,19 26,19 20,35 6,35" opacity="0.85" />
        </g>
      )}
      {id === 'revolver' && (
        <g fill={color}>
          <rect x="36" y="15" width="26" height="12" rx="2" />
          <rect x="62" y="14" width="48" height="9" rx="1" />
          <circle cx="50" cy="21" r="7" opacity="0.65" />
          <polygon points="34,25 46,25 39,40 27,40" />
        </g>
      )}
      {id === 'plasma' && (
        <g fill={color}>
          <rect x="18" y="15" width="58" height="13" rx="3" />
          <rect x="78" y="13" width="44" height="4" rx="1" />
          <rect x="78" y="25" width="44" height="4" rx="1" />
          <circle cx="96" cy="21" r="5" />
          <polygon points="28,28 38,28 33,40 23,40" opacity="0.85" />
        </g>
      )}
      {id === 'minigun' && (
        <g fill={color}>
          <rect x="14" y="14" width="52" height="16" rx="3" />
          <rect x="66" y="13" width="60" height="2.6" />
          <rect x="66" y="17.5" width="60" height="2.6" />
          <rect x="66" y="22" width="60" height="2.6" />
          <rect x="66" y="26.5" width="60" height="2.6" />
          <rect x="92" y="12" width="5" height="18" />
          <rect x="116" y="12" width="5" height="18" />
        </g>
      )}
    </svg>
  );
}

function ArmoryModal({
  selectedWeapon,
  minigunUnlocked,
  agentSkin,
  cameraMode,
  onSelectWeapon,
  onSelectSkin,
  onSelectCameraMode,
  onClose,
}: {
  selectedWeapon: WeaponId;
  minigunUnlocked: boolean;
  agentSkin: AgentSkinId;
  cameraMode: CameraPerspective;
  onSelectWeapon: (id: WeaponId) => void;
  onSelectSkin: (skin: AgentSkinId) => void;
  onSelectCameraMode: (cam: CameraPerspective) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'weapons' | 'characters'>('weapons');
  const currentGun = WEAPONS[selectedWeapon];
  const currentCam = CAMERA_PERSPECTIVES[cameraMode];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal-card armory-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Kho súng và nhân vật chiến thuật"
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">
              TRUNG TÂM QUÂN KHÍ 3D · 7 VŨ KHÍ · 5 GÓC NHÌN NHÂN VẬT · 6 CHỦNG ĐỊCH
            </span>
            <h2>
              <Crosshair size={22} /> KHO SÚNG, GÓC NHÌN &amp; NHÂN VẬT 3D
            </h2>
          </div>
          <button className="icon-close" onClick={onClose} aria-label="Đóng">
            <X size={19} />
          </button>
        </div>

        <div className="armory-mode-tabs">
          <button
            type="button"
            className={tab === 'weapons' ? 'active' : ''}
            onClick={() => setTab('weapons')}
          >
            <Crosshair size={14} /> KHO SÚNG CHIẾN THUẬT (7 KHẨU)
          </button>
          <button
            type="button"
            className={tab === 'characters' ? 'active' : ''}
            onClick={() => setTab('characters')}
          >
            <UserCheck size={14} /> NHÂN VẬT 3D, 5 GÓC NHÌN &amp; 6 CHỦNG ĐỊCH
          </button>
        </div>

        {tab === 'weapons' ? (
          <div className="armory-weapons-grid">
            {WEAPON_ORDER.map(id => {
              const w = WEAPONS[id];
              const active = selectedWeapon === id;
              const locked = Boolean(w.passcode && !minigunUnlocked);
              const rpm = Math.round(60 / w.cooldownSec);
              const hsDmg = Math.round(w.damage * 2) * w.pellets;

              return (
                <button
                  key={id}
                  type="button"
                  className={`armory-gun-card ${active ? 'active' : ''} ${
                    w.infiniteAmmo ? 'vip' : ''
                  }`}
                  style={{ '--gun-accent': w.accentHex } as React.CSSProperties}
                  onClick={() => onSelectWeapon(id)}
                >
                  <div className="agc-top">
                    <span className="agc-slot">
                      PHÍM [{w.slot}] · {w.category}
                    </span>
                    {locked ? (
                      <em className="agc-badge locked">
                        <Lock size={10} /> MẬT KHẨU
                      </em>
                    ) : w.infiniteAmmo ? (
                      <em className="agc-badge vip">
                        <Unlock size={10} /> ĐỘC QUYỀN NGƯỜI CHƠI
                      </em>
                    ) : (
                      <em className="agc-badge">{w.perkTag}</em>
                    )}
                  </div>

                  <div className="agc-visual">
                    <WeaponSilhouetteSvg id={id} color={w.accentHex} />
                  </div>

                  <div className="agc-title">
                    <b>{w.code}</b>
                    <span>{w.label}</span>
                  </div>

                  <p className="agc-desc">{w.description}</p>

                  <div className="agc-metrics">
                    <div>
                      <small>SÁT THƯƠNG</small>
                      <strong>
                        {w.pellets > 1 ? `${w.damage}×${w.pellets}` : w.damage}{' '}
                        <i>(HS {hsDmg})</i>
                      </strong>
                    </div>
                    <div>
                      <small>TỐC ĐỘ BẮN</small>
                      <strong>{rpm} RPM</strong>
                    </div>
                    <div>
                      <small>BĂNG ĐẠN</small>
                      <strong>{w.infiniteAmmo ? '∞ VÔ HẠN' : `${w.magazine} VIÊN`}</strong>
                    </div>
                  </div>

                  {w.infiniteAmmo && (
                    <div className="agc-special-strip">
                      <HeartPulse size={12} /> HÚT MÁU +{w.lifesteal} HP ·{' '}
                      <InfinityIcon size={12} /> BOT KHÔNG ĐƯỢC CẦM SÚNG NÀY
                    </div>
                  )}
                  {w.splashRadius > 0 && (
                    <div className="agc-special-strip plasma">
                      <Flame size={12} /> SÓNG XUNG KÍCH NỔ LAN {w.splashRadius}M (+
                      {w.splashDamage} DMG)
                    </div>
                  )}

                  {active && !locked && (
                    <span className="map-selected-mark" style={{ background: w.accentHex }}>
                      <Check size={13} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="armory-characters-view">
            <div className="char-section-title">
              <Camera size={14} /> CHỌN GÓC NHÌN NHÂN VẬT 3D (PHÍM TẮT [V] TRONG TRẬN)
            </div>
            <div className="perspective-cards-grid">
              {CAMERA_PERSPECTIVE_ORDER.map(camId => {
                const cam = CAMERA_PERSPECTIVES[camId];
                const active = cameraMode === camId;
                return (
                  <button
                    key={camId}
                    type="button"
                    className={`perspective-card ${active ? 'active' : ''}`}
                    onClick={() => onSelectCameraMode(camId)}
                  >
                    <div className="pc-top">
                      <em>{cam.badge}</em>
                      {active && <Check size={13} />}
                    </div>
                    <b>{cam.label}</b>
                    <span>{cam.description}</span>
                  </button>
                );
              })}
            </div>

            <div className="char-section-title" style={{ marginTop: 16 }}>
              <Sparkles size={14} /> CHỌN BỘ GIÁP ĐẶC VỤ TOÀN THÂN 3D (4 TRANG PHỤC ĐỘC BẢN)
            </div>
            <div className="agent-skins-grid">
              {AGENT_SKIN_ORDER.map(skinId => {
                const skin = AGENT_SKINS[skinId];
                const active = agentSkin === skinId;
                return (
                  <button
                    key={skinId}
                    type="button"
                    className={`agent-skin-card ${active ? 'active' : ''}`}
                    style={{ '--skin-glow': skin.glowColor } as React.CSSProperties}
                    onClick={() => onSelectSkin(skinId)}
                  >
                    <div className="asc-swatches">
                      <i style={{ background: skin.suitColor }} />
                      <i style={{ background: skin.armorColor }} />
                      <i
                        style={{
                          background: skin.glowColor,
                          boxShadow: `0 0 10px ${skin.glowColor}`,
                        }}
                      />
                    </div>
                    <div>
                      <small>{skin.role}</small>
                      <b>{skin.label}</b>
                    </div>
                    {active && (
                      <span className="asc-check">
                        <Check size={13} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="char-section-title" style={{ marginTop: 16 }}>
              <Shield size={14} /> HỒ SƠ 6 CHỦNG ĐỊCH 3D · CẬN CHIẾN KIẾM &amp; 6 SÚNG KHÔNG CHÍ MẠNG
            </div>
            <div className="enemy-roster-grid">
              {BOT_ORDER.map(kind => {
                const b = BOT_SPECS[kind];
                return (
                  <div
                    key={kind}
                    className="enemy-roster-card"
                    style={{ '--bot-glow': b.glowColor } as React.CSSProperties}
                  >
                    <div className="erc-head">
                      <i style={{ background: b.glowColor }} />
                      <b>
                        {b.label} {b.isMelee ? '⚔' : ''}
                      </b>
                      <span>+{b.scoreValue} PTS</span>
                    </div>
                    <small>{b.roleTitle}</small>
                    <div className="erc-stats">
                      <span>MÁU: {b.maxHealth} HP</span>
                      <span>
                        {b.isMelee ? (
                          <>
                            <Swords size={11} /> CHÉM KIẾM {b.fireRange}M
                          </>
                        ) : (
                          `6 SÚNG · KHÔNG CRIT`
                        )}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="modal-footer map-modal-footer">
          <div className="selected-map-summary">
            <Crosshair size={16} />
            <span>
              VŨ KHÍ: <strong>{currentGun.code}</strong> · GÓC NHÌN:{' '}
              <strong>{currentCam.shortLabel}</strong> ([V]) · GIÁP:{' '}
              <strong>{AGENT_SKINS[agentSkin].label}</strong>
            </span>
          </div>
          <button type="button" className="tactical-btn primary" onClick={onClose}>
            XÁC NHẬN TRANG BỊ
          </button>
        </div>
      </section>
    </div>
  );
}

export default memo(ArmoryModal);
