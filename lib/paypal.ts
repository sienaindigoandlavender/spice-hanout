// Server-only PayPal Orders v2 helpers.

const base =
  (process.env.PAYPAL_ENV || '').trim().toLowerCase() === 'live'
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com';

export const paypalClientId = () => process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || process.env.PAYPAL_CLIENT_ID || '';

export function paypalConfigured() {
  return Boolean(paypalClientId() && process.env.PAYPAL_CLIENT_SECRET);
}

async function token() {
  const id = paypalClientId();
  const secret = process.env.PAYPAL_CLIENT_SECRET!;
  const res = await fetch(`${base}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`PayPal auth ${res.status}`);
  return (await res.json()).access_token as string;
}

export async function createOrder(opts: {
  amount: number;
  currency: string;
  description: string;
  customId: string;
}) {
  const res = await fetch(`${base}/v2/checkout/orders`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${await token()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      intent: 'CAPTURE',
      purchase_units: [
        {
          amount: { currency_code: opts.currency, value: opts.amount.toFixed(2) },
          description: opts.description.slice(0, 127),
          custom_id: opts.customId.slice(0, 127),
        },
      ],
      payment_source: {
        paypal: { experience_context: { brand_name: "Spice Hanout", shipping_preference: 'NO_SHIPPING', user_action: 'PAY_NOW' } },
      },
    }),
    cache: 'no-store',
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`PayPal create ${res.status}: ${JSON.stringify(data)}`);
  return data.id as string;
}

export async function captureOrder(orderId: string) {
  const res = await fetch(`${base}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${await token()}`, 'Content-Type': 'application/json' },
    cache: 'no-store',
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`PayPal capture ${res.status}: ${JSON.stringify(data)}`);
  const capture = data?.purchase_units?.[0]?.payments?.captures?.[0];
  return {
    status: data.status as string,
    captureId: (capture?.id as string) || '',
    amount: Number(capture?.amount?.value || 0),
    currency: (capture?.amount?.currency_code as string) || '',
  };
}

export async function getOrder(orderId: string) {
  const res = await fetch(`${base}/v2/checkout/orders/${encodeURIComponent(orderId)}`, {
    headers: { Authorization: `Bearer ${await token()}` },
    cache: 'no-store',
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`PayPal get order ${res.status}: ${JSON.stringify(data)}`);
  const capture = data?.purchase_units?.[0]?.payments?.captures?.[0];
  return {
    status: data.status as string,
    captureId: (capture?.id as string) || '',
    amount: Number(capture?.amount?.value || 0),
    currency: (capture?.amount?.currency_code as string) || '',
  };
}

/** Checks that a webhook call really comes from PayPal. */
export async function verifyWebhook(headers: Headers, event: unknown) {
  const webhookId = process.env.PAYPAL_WEBHOOK_ID;
  if (!webhookId) return false;
  const res = await fetch(`${base}/v1/notifications/verify-webhook-signature`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${await token()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      auth_algo: headers.get('paypal-auth-algo'),
      cert_url: headers.get('paypal-cert-url'),
      transmission_id: headers.get('paypal-transmission-id'),
      transmission_sig: headers.get('paypal-transmission-sig'),
      transmission_time: headers.get('paypal-transmission-time'),
      webhook_id: webhookId,
      webhook_event: event,
    }),
    cache: 'no-store',
  });
  if (!res.ok) return false;
  return (await res.json()).verification_status === 'SUCCESS';
}
