"use client";

import React from "react";
import dynamic from "next/dynamic";

// Asynchronously load SoftAurora WebGL background on the client side only to prevent server-side canvas or WebGL API crashes
const SoftAurora = dynamic(() => import("./SoftAurora"), { ssr: false });

export default function BackgroundWrapper() {
  return (
    <SoftAurora
      speed={0.6}
      scale={1.5}
      brightness={1}
      color1="#f7f7f7"
      color2="#e100ff"
      noiseFrequency={2.5}
      noiseAmplitude={1}
      bandHeight={0.5}
      bandSpread={1}
      octaveDecay={0.1}
      layerOffset={0}
      colorSpeed={1}
      enableMouseInteraction
      mouseInfluence={0.25}
    />
  );
}
