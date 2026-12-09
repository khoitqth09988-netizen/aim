'use client';

import { memo } from 'react';
import { Monitor, Sliders, Crosshair, X } from 'lucide-react';
import {
  CAMERA_PERSPECTIVES,
  CAMERA_PERSPECTIVE_ORDER,
  CROSSHAIR_COLORS,
  DEFAULT_SETTINGS,
  type CameraPerspective,
  type CrosshairStyle,
  type GameSettings,
  type GraphicsQuality,
} from '@/lib/settings';
import { AGENT_SKINS, AGENT_SKIN_ORDER } from '@/shared/bots';
import { ARENA_MAPS, MAP_ORDER, MECHANIC_META } from '@/shared/maps';

function SettingsPanel({
  settings,
  onChange,
  onClose,
}: {
  settings: GameSettings;
  onChange: (next: GameSettings) => void;
  onClose: () => void;
}) {
  function patch(partial: Partial<GameSettings>) {
    onChange({ ...settings, ...partial });
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal-card settings-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Cài đặt đồ hoạ và điều khiển"
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">CẤU HÌNH HỆ THỐNG · OFFLINE HDR ENGINE 7.0</span>
            <h2>
              <Sliders size={22} /> GÓC NHÌN 3D, ĐỒ HOẠ &amp; ÂM THANH
            </h2>
          </div>
          <button className="icon-close" onClick={onClose} aria-label="Đóng">
            <X size={19} />
          </button>
        </div>

        <div className="settings-columns">
          {/* Column 1: Camera Perspective, Agent Suit, Graphics & Map */}
          <div className="settings-section">
            <div className="section-label">
              <Monitor size={14} /> 5 GÓC NHÌN NHÂN VẬT 3D, BỘ GIÁP &amp; BẢN ĐỒ
            </div>

            <label className="settings-field">
              <span>GÓC NHÌN NHÂN VẬT (PHÍM TẮT [V] TRONG TRẬN)</span>
              <select
                className="tactical-select"
                value={settings.cameraMode}
                onChange={e => patch({ cameraMode: e.target.value as CameraPerspective })}
              >
                {CAMERA_PERSPECTIVE_ORDER.map(camId => {
                  const c = CAMERA_PERSPECTIVES[camId];
                  return (
                    <option key={camId} value={camId}>
                      [{c.badge}] {c.label}
                    </option>
                  );
                })}
              </select>
            </label>

            <label className="settings-field">
              <span>BỘ GIÁP NHÂN VẬT ĐẶC VỤ 3D (5 TRANG PHỤC)</span>
              <select
                className="tactical-select"
                value={settings.agentSkin}
                onChange={e => patch({ agentSkin: e.target.value as GameSettings['agentSkin'] })}
              >
                {AGENT_SKIN_ORDER.map(skinId => {
                  const s = AGENT_SKINS[skinId];
                  return (
                    <option key={skinId} value={skinId}>
                      {s.label} — {s.role}
                    </option>
                  );
                })}
              </select>
            </label>

            <label className="settings-field">
              <span>BẢN ĐỒ ĐẤU TRƯỜNG (12 MAP · MỌI MAP CÓ CƠ CHẾ RIÊNG)</span>
              <select
                className="tactical-select"
                value={settings.mapId}
                onChange={e => patch({ mapId: e.target.value as GameSettings['mapId'] })}
              >
                {MAP_ORDER.map(id => {
                  const m = ARENA_MAPS[id];
                  return (
                    <option key={id} value={id}>
                      #{String(m.index).padStart(2, '0')} — {m.name} {m.isNew ? '(MỚI)' : ''}
                    </option>
                  );
                })}
              </select>
            </label>

            {(() => {
              const m = ARENA_MAPS[settings.mapId];
              const mec = MECHANIC_META[m.mechanic];
              return (
                <div className="mechanic-info">
                  <div className="mechanic-info-head">
                    <span className="mechanic-badge">⚙ {mec.shortLabel}</span>
                    <span>{m.combatTag}</span>
                  </div>
                  <p>{mec.description}</p>
                </div>
              );
            })()}

            <div className="settings-field">
              <span>CHẤT LƯỢNG ĐỒ HOẠ (INSTANCED GPU PRESET)</span>
              <div className="segmented-row">
                {(
                  [
                    ['ultra', 'SIÊU CẤP (HDR BLOOM)'],
                    ['high', 'CAO (SẮC NÉT)'],
                    ['low', 'TỐI ƯU FPS'],
                  ] as [GraphicsQuality, string][]
                ).map(([q, label]) => (
                  <button
                    key={q}
                    type="button"
                    className={settings.quality === q ? 'active' : ''}
                    onClick={() => patch({ quality: q })}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <label className="settings-field">
              <span>
                ĐỘ RỘNG ỐNG KÍNH (FOV) <strong>{settings.fov}°</strong>
              </span>
              <input
                type="range"
                min={60}
                max={105}
                step={1}
                value={settings.fov}
                onChange={e => patch({ fov: Number(e.target.value) })}
              />
            </label>

            <div className="settings-toggles">
              <label>
                <input
                  type="checkbox"
                  checked={settings.christmasEvent}
                  onChange={e => patch({ christmasEvent: e.target.checked })}
                />
                <span>🎅 EVENT GIÁNG SINH — TƯỞNG TRÚC, TƯỢNG GIẢI & BLIZZARD</span>
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={settings.bgmEnabled}
                  onChange={e => patch({ bgmEnabled: e.target.checked })}
                />
                <span>NHẠC NỀN ĐIỆN TỬ THÍCH ỨNG (ADAPTIVE SYNTH BGM)</span>
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={settings.enemyHighlight}
                  onChange={e => patch({ enemyHighlight: e.target.checked })}
                />
                <span>VIỀN PHÁT QUANG NỔI BẬT MỤC TIÊU ĐỊCH (DỄ NHÌN TẦM XA)</span>
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={settings.showDamageNumbers}
                  onChange={e => patch({ showDamageNumbers: e.target.checked })}
                />
                <span>HIỂN THỊ SỐ SÁT THƯƠNG NỔI 3D KHI BẮN TRÚNG</span>
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={settings.showMinimap}
                  onChange={e => patch({ showMinimap: e.target.checked })}
                />
                <span>HIỂN THỊ RADAR QUÉT MỤC TIÊU</span>
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={settings.showFps}
                  onChange={e => patch({ showFps: e.target.checked })}
                />
                <span>HIỂN THỊ CHỈ SỐ KHUNG HÌNH (FPS)</span>
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={settings.touchControls}
                  onChange={e => patch({ touchControls: e.target.checked })}
                />
                <span>CHẾ ĐỘ NÚT ĐIỀU KHIỂN CẢM ỨNG (MOBILE / TABLET)</span>
              </label>
            </div>
          </div>

          {/* Column 2: Controls, 3D Audio & Crosshair */}
          <div className="settings-section">
            <div className="section-label">
              <Crosshair size={14} /> TÂM NGẮM, ÂM THANH 3D &amp; HỒ SƠ
            </div>

            <label className="settings-field">
              <span>BIỆT DANH ĐẶC VỤ (LƯU TRÊN THIẾT BỊ)</span>
              <input
                type="text"
                maxLength={16}
                value={settings.agentName}
                onChange={e => patch({ agentName: e.target.value.slice(0, 16) || 'ĐẶC VỤ 01' })}
                placeholder="ĐẶC VỤ 01"
              />
            </label>

            <label className="settings-field">
              <span>
                ĐỘ NHẠY CHUỘT (SENSITIVITY) <strong>{settings.sensitivity.toFixed(2)}x</strong>
              </span>
              <input
                type="range"
                min={0.25}
                max={3.0}
                step={0.05}
                value={settings.sensitivity}
                onChange={e => patch({ sensitivity: Number(e.target.value) })}
              />
            </label>

            <label className="settings-field">
              <span>
                ÂM LƯỢNG TỔNG 3D SPATIAL <strong>{Math.round(settings.volume * 100)}%</strong>
              </span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={settings.volume}
                onChange={e => patch({ volume: Number(e.target.value), muted: false })}
              />
            </label>

            <div className="settings-field">
              <span>KIỂU TÂM NGẮM</span>
              <div className="segmented-row">
                {(
                  [
                    ['cross', 'CHỮ THẬP'],
                    ['dot', 'CHẤM TÂM'],
                    ['circle', 'VÒNG QUANG HỌC'],
                  ] as [CrosshairStyle, string][]
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    className={settings.crosshairStyle === value ? 'active' : ''}
                    onClick={() => patch({ crosshairStyle: value })}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="settings-field">
              <span>MÀU SẮC TÂM NGẮM</span>
              <div className="color-swatches">
                {CROSSHAIR_COLORS.map(item => (
                  <button
                    key={item.value}
                    type="button"
                    className={settings.crosshairColor === item.value ? 'active' : ''}
                    style={{ '--swatch': item.value } as React.CSSProperties}
                    onClick={() => patch({ crosshairColor: item.value })}
                  >
                    <i style={{ background: item.value }} />
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="tactical-btn secondary"
            onClick={() => onChange({ ...DEFAULT_SETTINGS, agentName: settings.agentName })}
          >
            KHÔI PHỤC MẶC ĐỊNH
          </button>
          <button type="button" className="tactical-btn primary" onClick={onClose}>
            ÁP DỤNG &amp; ĐÓNG
          </button>
        </div>
      </section>
    </div>
  );
}

export default memo(SettingsPanel);
