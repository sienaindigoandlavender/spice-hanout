// Server-only: a thin wrapper over Supabase's REST API (no extra dependency), as on Zfriti.
const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_KEY;

export const dbConfigured = () => Boolean(url && key);

export type OrderLine = { slug: string; name: string; weight: string; qty: number; price: number };
export type Order = {
  number: string; locale: string; name: string; phone: string; email: string | null; city: string; address: string;
  notes: string | null; lines: OrderLine[]; subtotal: number; delivery: number; total: number;
  status?: "new" | "paid";
  payment?: "cod" | "paypal";
  paypal_order_id?: string; paypal_capture_id?: string; paid_amount?: number; paid_currency?: string;
};

export async function insertOrder(o: Order) {
  if (!url || !key) throw new Error("Supabase is not configured");
  const res = await fetch(`${url}/rest/v1/shop_orders`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(o),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
}
