import type { Metadata } from "next";
// The French version is parked until the English shop is done (Jacqueline, 10 Dec 2026). Kept, but hidden from search.
export const metadata: Metadata = { robots: { index: false, follow: false } };
export default function FrLayout({ children }: { children: React.ReactNode }) { return children; }
