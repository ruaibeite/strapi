"use client";

import { useEffect } from "react";

export default function DesignScale() {
  useEffect(() => {
    const update = () => {
      const scale =
        window.innerWidth >= 1024
          ? Math.min(window.innerWidth / 1536, window.innerHeight / 864, 1)
          : 1;
      document.documentElement.style.setProperty("--ds", String(scale));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return null;
}
