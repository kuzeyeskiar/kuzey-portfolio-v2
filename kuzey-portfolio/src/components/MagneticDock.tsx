"use client";

import React, {
  useState,
  useRef,
  useContext,
  createContext,
  useEffect,
  type ReactNode
} from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring
} from "framer-motion";
import Link from "next/link";

// Shared mouse position context
const MouseContext = createContext({ x: 0, y: 0 });

// SVG Icons

const LinkedinIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const MailIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

// Individual icon with magnetic effect
function DockIcon({ icon, href }: { icon: React.ReactNode, href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mouse = useContext(MouseContext);
  const distance = useMotionValue(Infinity);

  useEffect(() => {
    if (!ref.current || mouse.x === 0) {
      distance.set(Infinity);
      return;
    }
    const iconRect = ref.current.getBoundingClientRect();
    const containerRect = ref.current.parentElement!.getBoundingClientRect();
    const iconCenterX = iconRect.left + iconRect.width / 2;
    const mouseXAbsolute = containerRect.left + mouse.x;
    distance.set(Math.abs(mouseXAbsolute - iconCenterX));
  }, [mouse, distance]);

  const width = useTransform(distance, [0, 100], [60, 48]);
  const springW = useSpring(width, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <motion.a
      href={href}
      target={href.startsWith("mailto") ? "_self" : "_blank"}
      rel="noreferrer"
      ref={ref}
      style={{ width: springW }}
      className="aspect-square rounded-full bg-white/5 border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.5)] grid place-items-center text-gray-300 cursor-pointer hover:bg-accent hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] hover:border-accent transition-colors duration-300"
    >
      {icon}
    </motion.a>
  );
}

// Main dock
export default function MagneticDock() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, currentTarget } = e;
    const { left } = currentTarget.getBoundingClientRect();
    setPos({ x: clientX - left, y: 0 });
  };

  const onMouseLeave = () => {
    setPos({ x: 0, y: 0 });
  };

  return (
    <MouseContext.Provider value={pos}>
      <div
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="flex h-20 items-end gap-3 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 px-4 pb-3 pt-3 pointer-events-auto"
      >
        <DockIcon href="https://www.linkedin.com/in/kuzeyeskiar/" icon={<LinkedinIcon />} />
        <DockIcon href="https://www.instagram.com/kuzeyeskiarr/" icon={<InstagramIcon />} />
        <DockIcon href="mailto:kuzeyeskiar@outlook.com" icon={<MailIcon />} />
      </div>
    </MouseContext.Provider>
  );
}
