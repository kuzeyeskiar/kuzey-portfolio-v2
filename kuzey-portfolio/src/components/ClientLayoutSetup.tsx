"use client";

import dynamic from "next/dynamic";
import React from "react";

const SmoothScroll = dynamic(() => import("./SmoothScroll"), { ssr: false });
const CustomCursor = dynamic(() => import("./CustomCursor"), { ssr: false });
const SmokeBackground = dynamic(() => import("./SmokeBackground").then(mod => mod.SmokeBackground), { ssr: false });

export default function ClientOnlySetup({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <SmokeBackground smokeColor="#a855f7" />
      </div>
      <CustomCursor />
      <SmoothScroll>
        {children}
      </SmoothScroll>
    </>
  );
}
