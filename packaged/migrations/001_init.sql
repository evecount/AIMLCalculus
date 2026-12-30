create table if not exists orders (
  id text primary key,
  created_at text not null,
  plan_json text not null,
  status text not null,
  stripe_session_id text,
  stripe_payment_intent text,
  amount_total integer,
  currency text,
  customer_email text,
  download_revoked integer not null default 0,
  fulfilled_at text,
  refunded_at text
);

create table if not exists processed_events (
  event_id text primary key,
  processed_at text not null
);

create table if not exists app_secrets (
  name text primary key,
  value text not null
);

create index if not exists orders_stripe_session_id_idx on orders (stripe_session_id);
create index if not exists orders_stripe_payment_intent_idx on orders (stripe_payment_intent);
