"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function LogoMark() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        stage.classList.add("is-playing");
        observer.disconnect();
      },
      { threshold: 0.45 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={stageRef} className="logo-stage">
      <div className="logo-drop">
        <div className="logo-yaw">
          <Image
            src="/images/logo.png"
            alt="Smart Scanning"
            width={2072}
            height={450}
            className="logo-face"
          />
          <Image
            src="/images/logo.png"
            alt=""
            width={2072}
            height={450}
            aria-hidden
            className="logo-face logo-face-back"
          />
        </div>
      </div>
      <div className="logo-shadow" aria-hidden="true" />
    </div>
  );
}
