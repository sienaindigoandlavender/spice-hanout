-- Spice Hanout: pay online with PayPal (card or PayPal account) next to cash on delivery. Run once in Supabase (Riad di Siena project).
alter table shop_orders add column if not exists payment text not null default 'cod';   -- 'cod' or 'paypal'
alter table shop_orders add column if not exists paypal_order_id text;
alter table shop_orders add column if not exists paypal_capture_id text;
alter table shop_orders add column if not exists paid_amount numeric;                   -- what PayPal captured
alter table shop_orders add column if not exists paid_currency text;                    -- EUR (PayPal does not take dirhams)
