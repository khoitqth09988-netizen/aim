'use client';

import { X, Sliders } from 'lucide-react';
import {
  CROSSHAIR_COLORS,
  DEFAULT_SETTINGS,
  type CrosshairStyle,
  type GameSettings,
} from '@/lib/settings';

export default function SettingsPanel({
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
    <div className="scores-backdrop" onClick={onClose}>
      <section
        className="scores-panel settings-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Cài đặt hệ thống"
        onClick={e => e.stopPropagation()}
      >
        <div className="scores-heading">
          <div>
            <span className="panel-eyebrow">CẤU HÌNH CHIẾN THUẬT / V2.0</span>
            <h2>
              <Sliders size={22} /> CÀI ĐẶT HỆ THỐNG
            </h2>
          </div>
          <button className="close-panel" onClick={onClose} aria-label="Đóng">
            <X size={20} />
          </button>
        </div>
        <p>Tùy chỉnh chuột, góc nhìn, tâm ngắm và hiệu năng. Tự động lưu trên trình duyệt của bạn.</p>

        <div className="settings-grid">
          <label className="settings-field">
            <span>TÊN ĐẶC VỤ (HIỂN THỊ BẢNG ĐIỂM &amp; CO-OP)</span>
            <input
              type="text"
              maxLength={16}
              value={settings.agentName}
              onChange={e => patch({ agentName: e.target.value.slice(0, 16) || 'ĐẶC VỤ' })}
              placeholder="ĐẶC VỤ"
            />
          </label>

          <label className="settings-field">
            <span>
              ĐỘ NHẠY CHUỘT <strong>{settings.sensitivity.toFixed(2)}x</strong>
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
              GÓC NHÌN (FOV) <strong>{settings.fov}°</strong>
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

          <label className="settings-field">
            <span>
              ÂM LƯỢNG TỔNG <strong>{Math.round(settings.volume * 100)}%</strong>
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
            <span>MÀU TÂM NGẮM</span>
            <div className="color-swatches">
              {CROSSHAIR_COLORS.map(item => (
                <button
                  key={item.value}
                  type="button"
                  title={item.label}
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

          <div className="settings-field">
            <span>CHẤT LƯỢNG ĐỒ HỌA</span>
            <div className="segmented-row">
              <button
                type="button"
                className={settings.quality === 'high' ? 'active' : ''}
                onClick={() => patch({ quality: 'high' })}
              >
                CAO (ĐỔ BÓNG MỊN)
              </button>
              <button
                type="button"
                className={settings.quality === 'low' ? 'active' : ''}
                onClick={() => patch({ quality: 'low' })}
              >
                TỐI ƯU FPS (MÁY YẾU)
              </button>
            </div>
          </div>

          <div className="settings-toggles">
            <label>
              <input
                type="checkbox"
                checked={settings.showMinimap}
                onChange={e => patch({ showMinimap: e.target.checked })}
              />
              <span>HIỂN THỊ RADAR CHIẾN THUẬT (GÓC TRÁI)</span>
            </label>
            <label>
              <input
                type="checkbox"
                checked={settings.touchControls}
                onChange={e => patch({ touchControls: e.target.checked })}
              />
              <span>BẬT NÚT ĐIỀU KHIỂN CẢM ỨNG (MOBILE / TABLET)</span>
            </label>
          </div>
        </div>

        <div className="settings-footer">
          <button
            type="button"
            className="online-action secondary"
            onClick={() => onChange({ ...DEFAULT_SETTINGS, agentName: settings.agentName })}
          >
            KHÔI PHỤC MẶC ĐỊNH
          </button>
          <button type="button" className="online-action" onClick={onClose}>
            XONG
          </button>
        </div>
      </section>
    </div>
  );
}
