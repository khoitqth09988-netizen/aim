'use client';

import { useMemo, useState } from 'react';
import { Award, Trash2, Trophy, X } from 'lucide-react';
import {
  clearLocalScores,
  computeCareerProfile,
  readLocalScores,
  sortScores,
  type GameMode,
  type Score,
} from '@/lib/scores';
import { ARENA_MAPS } from '@/shared/maps';

const diffLabels = { easy: 'DỄ', normal: 'THƯỜNG', hard: 'KHÓ' };
const modeLabels: Record<GameMode, string> = {
  waves: 'ĐỢT SÓNG',
  timeattack: '90 GIÂY',
  endless: 'TỰ DO',
};

type FilterMode = 'all' | GameMode;
type Order = 'top' | 'recent';

export default function ScorePanel({
  onCleared,
  onClose,
}: {
  onCleared: () => void;
  onClose: () => void;
}) {
  const [allScores, setAllScores] = useState<Score[]>(() => readLocalScores());
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [order, setOrder] = useState<Order>('top');
  const [confirmClear, setConfirmClear] = useState(false);

  const career = useMemo(() => computeCareerProfile(allScores), [allScores]);

  const displayed = useMemo(() => {
    const filtered =
      filterMode === 'all'
        ? allScores
        : allScores.filter(s => (s.mode || 'waves') === filterMode);
    return order === 'top'
      ? sortScores(filtered)
      : [...filtered].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  }, [allScores, filterMode, order]);

  function handleClear() {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    clearLocalScores();
    setAllScores([]);
    setConfirmClear(false);
    onCleared();
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal-card scores-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Hồ sơ đặc vụ và bảng thành tích"
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">HỒ SƠ CHIẾN ĐẤU CÁ NHÂN · LƯU TRỮ NGOẠI TUYẾN</span>
            <h2>
              <Trophy size={22} /> HỒ SƠ &amp; KỶ LỤC
            </h2>
          </div>
          <button className="icon-close" onClick={onClose} aria-label="Đóng">
            <X size={19} />
          </button>
        </div>

        {/* Career Progression Banner */}
        <div className="career-banner">
          <div className="career-rank-head">
            <div className="career-lv">LV.{String(career.level).padStart(2, '0')}</div>
            <div className="career-rank-info">
              <small>QUÂN HÀM HIỆN TẠI</small>
              <b>
                <Award size={15} /> {career.rankTitle}
              </b>
              <div className="xp-track">
                <i style={{ width: `${career.xpPercent}%` }} />
              </div>
            </div>
            <div className="career-xp-num">
              {career.xpCurrent} / {career.xpNext} XP
            </div>
          </div>

          <div className="career-kpis">
            <div>
              <span>TỔNG HẠ GỤC</span>
              <strong>{career.totalKills}</strong>
            </div>
            <div>
              <span>HEADSHOT</span>
              <strong>{career.totalHeadshots}</strong>
            </div>
            <div>
              <span>KỶ LỤC ĐIỂM</span>
              <strong>{career.bestPoints.toLocaleString('vi-VN')}</strong>
            </div>
            <div>
              <span>ĐỢT CAO NHẤT</span>
              <strong>W{career.bestWave}</strong>
            </div>
            <div>
              <span>CHÍNH XÁC TB</span>
              <strong>{career.avgAccuracy}%</strong>
            </div>
          </div>
        </div>

        {/* Mode Filter Tabs */}
        <div className="score-tabs">
          {(
            [
              ['all', 'TẤT CẢ CHẾ ĐỘ'],
              ['waves', 'ĐỢT SÓNG (WAVE)'],
              ['timeattack', 'ĐUA 90 GIÂY'],
              ['endless', 'HUẤN LUYỆN TỰ DO'],
            ] as [FilterMode, string][]
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              className={filterMode === m ? 'active' : ''}
              onClick={() => setFilterMode(m)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="score-Subbar">
          <div className="sort-pills">
            <button
              type="button"
              className={order === 'top' ? 'active' : ''}
              onClick={() => setOrder('top')}
            >
              ĐIỂM CAO NHẤT
            </button>
            <button
              type="button"
              className={order === 'recent' ? 'active' : ''}
              onClick={() => setOrder('recent')}
            >
              LỊCH SỬ GẦN ĐÂY
            </button>
          </div>
          {allScores.length > 0 && (
            <button type="button" className="clear-scores-btn" onClick={handleClear}>
              <Trash2 size={13} />{' '}
              {confirmClear ? 'NHẤN LẦN NỮA ĐỂ XÓA' : 'XÓA DỮ LIỆU'}
            </button>
          )}
        </div>

        <div className="score-table">
          <div className="score-row score-header">
            <span>#</span>
            <span>ĐẶC VỤ</span>
            <span>CHẾ ĐỘ</span>
            <span>HẠ / HS / CX</span>
            <span>ĐIỂM SỐ</span>
          </div>
          {displayed.length === 0 ? (
            <div className="score-empty">
              CHƯA CÓ LƯỢT ĐẤU NÀO — HÃY XUẤT KÍCH ĐỂ GHI KỶ LỤC ĐẦU TIÊN
            </div>
          ) : (
            displayed.slice(0, 25).map((score, i) => {
              const acc = score.shots ? Math.round((score.hits / score.shots) * 100) : 0;
              const hs = score.headshots ?? 0;
              const pts = score.points ?? score.kills * 100;
              const mapCode = score.mapId ? ARENA_MAPS[score.mapId]?.code : 'SECTOR-07';
              const modeText = `${mapCode} · ${modeLabels[score.mode || 'waves']} · ${diffLabels[score.difficulty]}${
                (score.mode || 'waves') === 'waves' && score.wave ? ` · W${score.wave}` : ''
              }`;
              return (
                <div className="score-row" key={`${score.date}-${i}`}>
                  <span className="rank-num">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <b>{score.name}</b>
                    <small className="score-date">
                      {new Date(score.date).toLocaleString('vi-VN')} ·{' '}
                      {Math.floor(score.time / 60)}:
                      {String(Math.floor(score.time % 60)).padStart(2, '0')}
                    </small>
                  </span>
                  <span>{modeText}</span>
                  <span>
                    {score.kills} K · {hs} HS · {acc}%
                  </span>
                  <strong>{pts.toLocaleString('vi-VN')}</strong>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
