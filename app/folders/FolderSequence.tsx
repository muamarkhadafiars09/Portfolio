"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/src/lib/gsap";
import { bindPortfolio } from "./folderMotion";
import styles from "./folders.module.css";

export default function FolderSequence({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (root.current) return bindPortfolio(root.current, gsap, ScrollTrigger);
  }, { scope: root });

  return (
    <div id="top" ref={root} data-portfolio className={styles.portfolio} tabIndex={-1}>
      <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@800&f[]=satoshi@400,500,700&display=swap" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&display=swap" />
      {children}
    </div>
  );
}
