"use client";
import { useEffect, useState } from "react";

// Two pictures in one frame, crossfading in turn (Jacqueline, 10 Dec 2026: "show image 1 and 2 alternatively").
export default function Alternate({ a, b, alt, className = "", every = 4500 }: { a: string; b?: string; alt: string; className?: string; every?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!b) return;
    const t = setInterval(() => setI((x) => 1 - x), every);
    return () => clearInterval(t);
  }, [b, every]);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={a} alt={alt} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ${i === 0 ? "opacity-100" : "opacity-0"}`} />
      {b && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={b} alt={`${alt} at the table`} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ${i === 1 ? "opacity-100" : "opacity-0"}`} />
      )}
    </div>
  );
}
