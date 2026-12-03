"use client";

import "core-js/stable";
import ResizeObserver from "resize-observer-polyfill";

if (typeof window !== "undefined" && !window.ResizeObserver) {
  window.ResizeObserver = ResizeObserver;
}

export function Polyfills() {
  return null;
}
