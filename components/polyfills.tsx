"use client";

import "core-js/stable";
import "intersection-observer";
import ResizeObserver from "resize-observer-polyfill";

if (typeof window !== "undefined") {
  if (!window.ResizeObserver) {
    window.ResizeObserver = ResizeObserver;
  }
  if (typeof window.structuredClone !== "function") {
    window.structuredClone = (val: unknown) =>
      val === undefined ? undefined : JSON.parse(JSON.stringify(val));
  }
}

export function Polyfills() {
  return null;
}
