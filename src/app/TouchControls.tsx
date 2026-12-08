'use client';

import { memo, useRef } from 'react';

export type TouchBridge = {
  moveX: number;
  moveY: number;
};

function TouchControls({
  bridgeRef,
  ads,
  crouching,
  cameraShortLabel,
  onLook,
  onFireChange,
  onToggleAds,
  onReload,
  onJump,
  onToggleCrouch,
  onHeal,
  onCycleCamera,
  onPause,
}: {
  bridgeRef: React.RefObject<TouchBridge>;
  ads: boolean;
  crouching: boolean;
  cameraShortLabel: string;
  onLook: (dx: number, dy: number) => void;
  onFireChange: (down: boolean) => void;
  onToggleAds: () => void;
  onReload: () => void;
  onJump: () => void;
  onToggleCrouch: () => void;
  onHeal: () => void;
  onCycleCamera: () => void;
  onPause: () => void;
}) {
  const knobRef = useRef<HTMLDivElement | null>(null);
  const stickPointer = useRef<number | null>(null);
  const stickOrigin = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const lookPointer = useRef<{ id: number; x: number; y: number } | null>(null);

  const maxRadius = 42;

  const setKnobOffset = (x: number, y: number) => {
    if (knobRef.current) {
      knobRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    }
  };

  return (
    <div className="touch-layer">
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
          setKnobOffset(kx, ky);
          bridgeRef.current.moveX = kx / maxRadius;
          bridgeRef.current.moveY = -ky / maxRadius;
        }}
        onPointerUp={e => {
          if (stickPointer.current !== e.pointerId) return;
          stickPointer.current = null;
          setKnobOffset(0, 0);
          bridgeRef.current.moveX = 0;
          bridgeRef.current.moveY = 0;
        }}
        onPointerCancel={e => {
          if (stickPointer.current !== e.pointerId) return;
          stickPointer.current = null;
          setKnobOffset(0, 0);
          bridgeRef.current.moveX = 0;
          bridgeRef.current.moveY = 0;
        }}
      >
        <div className="touch-stick-knob" ref={knobRef} />
      </div>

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
          onLook(dx * 1.65, dy * 1.65);
        }}
        onPointerUp={e => {
          if (lookPointer.current?.id === e.pointerId) lookPointer.current = null;
        }}
        onPointerCancel={e => {
          if (lookPointer.current?.id === e.pointerId) lookPointer.current = null;
        }}
      />

      <div className="touch-actions">
        <button type="button" className="touch-btn" onPointerDown={onCycleCamera}>
          {cameraShortLabel}
        </button>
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

export default memo(TouchControls);
