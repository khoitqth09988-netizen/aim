'use client';

import { useState } from 'react';
import { Check, Copy, Users, X } from 'lucide-react';
import { buildInviteUrl, normalizeServer, type OnlineConfig } from '@/lib/online';
import type { Difficulty, GameMode } from '@/lib/scores';

export default function OnlinePanel({
  connected,
  config,
  defaultName,
  defaultDifficulty,
  defaultMode,
  onConnect,
  onDisconnect,
  onNameChange,
  onClose,
}: {
  connected: boolean;
  config: OnlineConfig | null;
  defaultName: string;
  defaultDifficulty: Difficulty;
  defaultMode: GameMode;
  onConnect: (config: OnlineConfig) => Promise<void>;
  onDisconnect: () => void;
  onNameChange: (name: string) => void;
  onClose: () => void;
}) {
  const [url, setUrl] = useState(() => {
    if (config?.url) return config.url;
    if (typeof window === 'undefined') return '';
    if (/^\d+-.*\.e2b\.app$/.test(window.location.host)) {
      return `wss://${window.location.host.replace(/^\d+-/, '4000-')}`;
    }
    if (window.location.protocol === 'http:') {
      return `ws://${window.location.hostname}:4000`;
    }
    return '';
  });
  const [name, setName] = useState(config?.name || defaultName || 'ĐẶC VỤ');
  const [room, setRoom] = useState(config?.room || 'ARENA');
  const [difficulty, setDifficulty] = useState<Difficulty>(config?.difficulty || defaultDifficulty);
  const [mode, setMode] = useState<GameMode>(config?.mode || defaultMode);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  async function connect() {
    try {
      const address = normalizeServer(url);
      const cleanRoom = room.trim().toUpperCase();
      const cleanName = name.trim().slice(0, 16);
      if (!cleanName || !/^[A-Z0-9_-]{1,16}$/.test(cleanRoom)) {
        throw new Error('Nhập tên và mã phòng (A–Z, 0–9, _ hoặc -, tối đa 16 ký tự).');
      }
      setError('');
      setBusy(true);
      onNameChange(cleanName);
      await onConnect({ url: address, name: cleanName, room: cleanRoom, difficulty, mode });
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Không thể kết nối máy chủ.');
    } finally {
      setBusy(false);
    }
  }

  async function copyInvite() {
    try {
      const targetConfig: OnlineConfig =
        connected && config
          ? config
          : {
              url: normalizeServer(url),
              room: room.trim().toUpperCase() || 'ARENA',
              name: name.trim() || 'ĐẶC VỤ',
              difficulty,
              mode,
            };
      const invite = buildInviteUrl(window.location.href, targetConfig);
      await navigator.clipboard.writeText(invite);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Không thể tạo link mời.');
    }
  }

  return (
    <div className="scores-backdrop" onClick={onClose}>
      <section
        className="scores-panel online-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Phòng trực tuyến"
        onClick={e => e.stopPropagation()}
      >
        <div className="scores-heading">
          <div>
            <span className="panel-eyebrow">CO-OP CHIẾN THUẬT / TỐI ĐA 8 NGƯỜI</span>
            <h2>
              <Users size={22} /> PHÒNG TRỰC TUYẾN
            </h2>
          </div>
          <button className="close-panel" onClick={onClose} aria-label="Đóng">
            <X size={20} />
          </button>
        </div>
        <p>
          Phối hợp tiêu diệt bot chung, hỗ trợ 3 loại vũ khí, vật phẩm tiếp tế và nhấn [E] cứu đồng
          đội khi bị gục.
        </p>

        {connected && config ? (
          <>
            <div className="online-connected">
              <span className="status-dot" /> ĐÃ KẾT NỐI · PHÒNG {config.room} ·{' '}
              {config.mode === 'waves' ? 'THEO ĐỢT WAVE' : 'TỰ DO'} (
              {config.difficulty === 'easy'
                ? 'DỄ'
                : config.difficulty === 'hard'
                  ? 'KHÓ'
                  : 'THƯỜNG'}
              )
            </div>
            <p>
              Sao chép link mời gửi cho bạn bè để tự điền máy chủ &amp; mã phòng. Nhấn đóng rồi bắt
              đầu để vào trận.
            </p>
            <button type="button" className="online-action" onClick={() => void copyInvite()}>
              {copied ? (
                <>
                  <Check size={15} /> ĐÃ SAO CHÉP LINK MỜI
                </>
              ) : (
                <>
                  <Copy size={15} /> SAO CHÉP LINK MỜI BẠN BÈ
                </>
              )}
            </button>
            <button
              type="button"
              className="online-action secondary"
              onClick={() => {
                onDisconnect();
                onClose();
              }}
            >
              NGẮT KẾT NỐI / CHƠI OFFLINE
            </button>
          </>
        ) : (
          <>
            <label>
              ĐỊA CHỈ MÁY CHỦ
              <input
                value={url}
                onChange={e => setUrl(e.target.value)}
                placeholder="wss://ten-may-chu-cua-ban"
                autoComplete="url"
              />
            </label>
            <div className="online-two-col">
              <label>
                TÊN ĐẶC VỤ
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  maxLength={16}
                />
              </label>
              <label>
                MÃ PHÒNG
                <input
                  value={room}
                  onChange={e => setRoom(e.target.value.toUpperCase())}
                  maxLength={16}
                />
              </label>
            </div>

            <div className="online-options-block">
              <span>CHẾ ĐỘ PHÒNG (ÁP DỤNG KHI TẠO PHÒNG MỚI)</span>
              <div className="segmented-row">
                <button
                  type="button"
                  className={mode === 'waves' ? 'active' : ''}
                  onClick={() => setMode('waves')}
                >
                  ĐỢT TẤN CÔNG (WAVE)
                </button>
                <button
                  type="button"
                  className={mode === 'endless' ? 'active' : ''}
                  onClick={() => setMode('endless')}
                >
                  TỰ DO LIÊN TỤC
                </button>
              </div>
            </div>

            <div className="online-options-block">
              <span>ĐỘ KHÓ PHÒNG</span>
              <div className="segmented-row">
                {(
                  [
                    ['easy', 'DỄ'],
                    ['normal', 'THƯỜNG'],
                    ['hard', 'KHÓ'],
                  ] as const
                ).map(([v, label]) => (
                  <button
                    key={v}
                    type="button"
                    className={difficulty === v ? 'active' : ''}
                    onClick={() => setDifficulty(v)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <p className="online-hint">
              Trang HTTPS như GitHub Pages yêu cầu máy chủ WSS có chứng chỉ TLS hợp lệ.
            </p>
            {error && <div className="score-message error">{error}</div>}
            <div className="online-btn-row">
              <button
                type="button"
                className="online-action secondary"
                onClick={() => void copyInvite()}
              >
                {copied ? 'ĐÃ CHÉP LINK' : 'LINK MỜI'}
              </button>
              <button
                type="button"
                className="online-action"
                disabled={busy}
                onClick={() => void connect()}
              >
                {busy ? 'ĐANG KẾT NỐI...' : 'KẾT NỐI PHÒNG ↗'}
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
