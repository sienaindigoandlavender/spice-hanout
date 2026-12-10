import { notFound, permanentRedirect } from "next/navigation";
import { onShelf } from "@/lib/shop";

// The old English product address. Blends on the shelf move to /en/spices/<slug>; the rest are off the shelf.
export default async function OldBlend({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  if (onShelf(handle)) permanentRedirect(`/en/spices/${handle}`);
  notFound();
}
