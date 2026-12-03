'use client';

import { useRef, useState } from 'react';

export type TouchBridge = {
  moveX: number;
  moveY: number;
};

export default function TouchControls({
  bridgeRef,
  ads,
  crouching,
  canRevive,
  onLook,
  onFireChange,
  onToggleAds,
  onReload,
  onJump,
  onToggleCrouch,
  onHeal,
  onRevive,
  onPause,
}: {
  bridgeRef: React.RefObject<TouchBridge>;
  ads: boolean;
  crouching: boolean;
  canRevive: boolean;
  onLook: (dx: number, dy: number) => void;
  onFireChange: (down: boolean) => void;
  onToggleAds: () => void;
  onReload: () => void;
  onJump: () => void;
  onToggleCrouch: () => void;
  onHeal: () => void;
  onRevive: () => void;
  onPause: () => void;
}) {
  const stickPointer = useRef<number | null>(null);
  const stickOrigin = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const lookPointer = useRef<{ id: number; x: number; y: number } | null>(null);
  const [knob, setKnob] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const maxRadius = 42;

  return (
    <div className="touch-layer">
      {/* Left Movement Thumbstick */}
      <div
        className="touch-stick"
        onPointerDown={e => {
          if (stickPointer.current !== null) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          stickPointer.current = e.pointerId;
          const rect = e.currentTarget.getBoundingClientRect();
          stickOrigin.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        }}
        onPointerMove={e => {
          if (stickPointer.current !== e.pointerId) return;
          const dx = e.clientX - stickOrigin.current.x;
          const dy = e.clientY - stickOrigin.current.y;
          const dist = Math.hypot(dx, dy);
          const scale = dist > maxRadius ? maxRadius / dist : 1;
          const kx = dx * scale;
          const ky = dy * scale;
          setKnob({ x: kx, y: ky });
          bridgeRef.current.moveX = kx / maxRadius;
          bridgeRef.current.moveY = -ky / maxRadius;
        }}
        onPointerUp={e => {
          if (stickPointer.current !== e.pointerId) return;
          stickPointer.current = null;
          setKnob({ x: 0, y: 0 });
          bridgeRef.current.moveX = 0;
          bridgeRef.current.moveY = 0;
        }}
        onPointerCancel={e => {
          if (stickPointer.current !== e.pointerId) return;
          stickPointer.current = null;
          setKnob({ x: 0, y: 0 });
          bridgeRef.current.moveX = 0;
          bridgeRef.current.moveY = 0;
        }}
      >
        <div
          className="touch-stick-knob"
          style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
        />
      </div>

      {/* Right Swipe-to-Look Zone */}
      <div
        className="touch-look-zone"
        onPointerDown={e => {
          if (lookPointer.current !== null) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          lookPointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
        }}
        onPointerMove={e => {
          if (!lookPointer.current || lookPointer.current.id !== e.pointerId) return;
          const dx = e.clientX - lookPointer.current.x;
          const dy = e.clientY - lookPointer.current.y;
          lookPointer.current.x = e.clientX;
          lookPointer.current.y = e.clientY;
          onLook(dx * 1.6, dy * 1.6);
        }}
        onPointerUp={e => {
          if (lookPointer.current?.id === e.pointerId) lookPointer.current = null;
        }}
        onPointerCancel={e => {
          if (lookPointer.current?.id === e.pointerId) lookPointer.current = null;
        }}
      />

      {/* Tactical Action Cluster */}
      <div className="touch-actions">
        {canRevive && (
          <button type="button" className="touch-btn revive" onPointerDown={onRevive}>
            CỨU
          </button>
        )}
        <button
          type="button"
          className={`touch-btn ${ads ? 'active' : ''}`}
          onPointerDown={onToggleAds}
        >
          NGẮM
        </button>
        <button type="button" className="touch-btn" onPointerDown={onJump}>
          NHẢY
        </button>
        <button
          type="button"
          className={`touch-btn ${crouching ? 'active' : ''}`}
          onPointerDown={onToggleCrouch}
        >
          NGỒI
        </button>
        <button type="button" className="touch-btn" onPointerDown={onReload}>
          NẠP
        </button>
        <button type="button" className="touch-btn" onPointerDown={onHeal}>
          +MÁU
        </button>
        <button
          type="button"
          className="touch-btn fire"
          onPointerDown={e => {
            e.currentTarget.setPointerCapture(e.pointerId);
            onFireChange(true);
          }}
          onPointerUp={() => onFireChange(false)}
          onPointerCancel={() => onFireChange(false)}
        >
          BẮN
        </button>
      </div>

      <button type="button" className="touch-pause-btn" onPointerDown={onPause}>
        TẠM DỪNG
      </button>
    </div>
  );
}
