create table if not exists public.notion_oauth_states (state_hash text primary key, user_id uuid not null references auth.users(id) on delete cascade, expires_at timestamptz not null);
create table if not exists public.notion_connections (user_id uuid primary key references auth.users(id) on delete cascade, token_cipher text not null, workspace_name text not null);
alter table public.notion_oauth_states enable row level security;
alter table public.notion_connections enable row level security;
revoke all on public.notion_oauth_states, public.notion_connections from public, anon, authenticated;
grant select, insert, update, delete on public.notion_oauth_states, public.notion_connections to service_role;
