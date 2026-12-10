"use client";
import { useEffect, useRef, useState } from "react";

// PayPal's own buttons (PayPal account or card), charged in euros. The server prices the basket and checks the capture.
declare global { interface Window { paypal?: any } }
const CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "";

function loadSdk(): Promise<void> {
  if (window.paypal) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(CLIENT_ID)}&currency=EUR&intent=capture&components=buttons`;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("PayPal did not load"));
    document.head.appendChild(s);
  });
}

export const paypalReady = () => Boolean(CLIENT_ID);

export default function PayPalPay({ form, onDone, onError }: { form: () => Record<string, unknown> | null; onDone: (number: string) => void; onError: (msg: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  // keep the latest callbacks without re-rendering PayPal's buttons
  const cb = useRef({ form, onDone, onError });
  cb.current = { form, onDone, onError };

  useEffect(() => {
    let cancelled = false;
    loadSdk()
      .then(() => {
        if (cancelled || !box.current || !window.paypal) return;
        box.current.innerHTML = "";
        window.paypal
          .Buttons({
            style: { layout: "vertical", shape: "rect", color: "black", label: "pay", height: 48 },
            createOrder: async () => {
              const body = cb.current.form();
              if (!body) throw new Error("form");
              const r = await fetch("/api/paypal/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
              const j = await r.json().catch(() => ({}));
              if (!j.orderId) { cb.current.onError(j.error || "Payment could not start."); throw new Error("create"); }
              return j.orderId;
            },
            onApprove: async (data: { orderID: string }) => {
              const body = cb.current.form() || {};
              const r = await fetch("/api/paypal/capture", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...body, orderId: data.orderID }) });
              const j = await r.json().catch(() => ({}));
              if (j.ok) cb.current.onDone(j.number);
              else cb.current.onError(j.error || "The payment could not be confirmed.");
            },
            onError: () => cb.current.onError("PayPal had a problem. Nothing was charged; try again or choose cash on delivery."),
          })
          .render(box.current);
      })
      .catch(() => setFailed(true));
    return () => { cancelled = true; };
  }, []);

  if (failed) return <p className="text-[15px]">PayPal did not load. Choose cash on delivery, or try again in a moment.</p>;
  return <div ref={box} className="max-w-[420px]" />;
}
