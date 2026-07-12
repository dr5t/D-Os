"use client";

import React from "react";

type Point = { x: number; y: number };

interface UseDraggableOptions {
  position: Point;
  boundsRef?: React.RefObject<HTMLElement | null>;
  disabled?: boolean;
  grid?: number;
  onDrag?: (position: Point) => void;
  onDragStart?: () => void;
  onDragEnd?: (position: Point) => void;
}

const clamp = (value: number, min: number, max: number) => {
  if (max < min) return min;
  return Math.min(Math.max(value, min), max);
};

const snap = (value: number, grid?: number) => {
  if (!grid) return value;
  return Math.round(value / grid) * grid;
};

export const useDraggable = ({
  position,
  boundsRef,
  disabled = false,
  grid,
  onDrag,
  onDragStart,
  onDragEnd,
}: UseDraggableOptions) => {
  const nodeRef = React.useRef<HTMLDivElement>(null);
  const dragState = React.useRef<{
    pointerId: number;
    startPointer: Point;
    startPosition: Point;
    didMove: boolean;
  } | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);

  const constrain = React.useCallback((next: Point) => {
    const node = nodeRef.current;
    const bounds = boundsRef?.current ?? node?.parentElement;
    if (!node || !bounds) return next;

    const boundsRect = bounds.getBoundingClientRect();
    const nodeRect = node.getBoundingClientRect();

    return {
      x: clamp(next.x, 0, boundsRect.width - nodeRect.width),
      y: clamp(next.y, 0, boundsRect.height - nodeRect.height),
    };
  }, [boundsRef]);

  const onPointerDown = React.useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || event.button !== 0) return;
    event.preventDefault();

    dragState.current = {
      pointerId: event.pointerId,
      startPointer: { x: event.clientX, y: event.clientY },
      startPosition: position,
      didMove: false,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
    onDragStart?.();
  }, [disabled, onDragStart, position]);

  const onPointerMove = React.useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const state = dragState.current;
    if (!state || state.pointerId !== event.pointerId) return;

    const delta = {
      x: event.clientX - state.startPointer.x,
      y: event.clientY - state.startPointer.y,
    };
    event.preventDefault();

    if (!state.didMove && Math.abs(delta.x) + Math.abs(delta.y) > 3) {
      state.didMove = true;
      setIsDragging(true);
    }

    const next = constrain({
      x: state.startPosition.x + delta.x,
      y: state.startPosition.y + delta.y,
    });

    onDrag?.(next);
  }, [constrain, onDrag]);

  const finishDrag = React.useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const state = dragState.current;
    if (!state || state.pointerId !== event.pointerId) return;

    const delta = {
      x: event.clientX - state.startPointer.x,
      y: event.clientY - state.startPointer.y,
    };
    event.preventDefault();
    const next = constrain({
      x: snap(state.startPosition.x + delta.x, grid),
      y: snap(state.startPosition.y + delta.y, grid),
    });

    dragState.current = null;
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    onDragEnd?.(next);
  }, [constrain, grid, onDragEnd]);

  return {
    ref: nodeRef,
    isDragging,
    style: {
      transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
    } satisfies React.CSSProperties,
    dragHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag,
    },
  };
};
