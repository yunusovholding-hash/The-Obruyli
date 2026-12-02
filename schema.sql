-- The Obruyli database schema. Run in Supabase SQL Editor.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  body text not null check (char_length(body) between 1 and 1000),
  author text,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.quotes enable row level security;

create policy "Users can read their profile" on public.profiles
for select to authenticated using (auth.uid() = id);
create policy "Users can read quotes" on public.quotes
for select to authenticated using (true);
create policy "Only admins insert quotes" on public.quotes
for insert to authenticated with check (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin = true)
);
create policy "Only admins update quotes" on public.quotes
for update to authenticated using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin = true)
) with check (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin = true)
);
create policy "Only admins delete quotes" on public.quotes
for delete to authenticated using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin = true)
);

-- New accounts automatically get a non-admin profile.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, is_admin) values (new.id, false);
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

-- After creating your account, promote YOUR user to admin manually in SQL Editor:
-- update public.profiles set is_admin = true where id = 'YOUR-AUTH-USER-UUID';
