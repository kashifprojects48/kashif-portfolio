-- Portfolio backend schema: inquiries + published portfolio projects
create extension if not exists pgcrypto;

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  reach text not null check (char_length(trim(reach)) between 3 and 160),
  project_type text not null check (project_type in ('Web', 'Mobile App', 'Shopify', 'Other')),
  timeline text not null check (char_length(trim(timeline)) between 1 and 60),
  budget text not null check (char_length(trim(budget)) between 1 and 60),
  follow_up text not null check (follow_up in ('call', 'text')),
  slot text,
  notes text check (notes is null or char_length(notes) <= 2000),
  status text not null default 'new' check (status in ('new', 'contacted', 'scheduled', 'archived')),
  created_at timestamptz not null default now(),
  constraint inquiries_call_slot_check check (
    follow_up = 'text' or (slot is not null and char_length(trim(slot)) between 1 and 80)
  )
);

alter table public.inquiries enable row level security;

drop policy if exists "Anyone can submit an inquiry" on public.inquiries;
create policy "Anyone can submit an inquiry"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (
    status = 'new'
  );

create index if not exists idx_inquiries_created_at on public.inquiries (created_at desc);
create index if not exists idx_inquiries_call_slot on public.inquiries (slot) where follow_up = 'call';

-- Public-safe RPC returning only booked call slots (no PII exposed)
create or replace function public.get_booked_slots()
returns table (slot text)
language sql
security definer
set search_path = public
as $$
  select distinct i.slot
  from public.inquiries i
  where i.follow_up = 'call'
    and i.slot is not null
    and i.status <> 'archived'
    and i.created_at > now() - interval '30 days';
$$;

revoke all on function public.get_booked_slots() from public;
grant execute on function public.get_booked_slots() to anon, authenticated;

-- Portfolio projects / case studies
create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  kind text not null,
  title text not null,
  summary text not null,
  challenge text not null,
  solution text not null,
  result text not null,
  result_label text not null,
  tags text[] not null default '{}',
  image_url text not null,
  image_alt text not null,
  live_url text,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.portfolio_projects enable row level security;

drop policy if exists "Public can view published portfolio projects" on public.portfolio_projects;
create policy "Public can view published portfolio projects"
  on public.portfolio_projects
  for select
  to anon, authenticated
  using (is_published = true);

insert into public.portfolio_projects (
  slug,
  kind,
  title,
  summary,
  challenge,
  solution,
  result,
  result_label,
  tags,
  image_url,
  image_alt,
  live_url,
  sort_order
)
values
  (
    'shopify-skincare-redesign',
    'E-Commerce · Shopify Store Redesign',
    'A skincare brand’s storefront, rebuilt for speed and checkout.',
    'Full theme redesign on Shopify 2.0 with a custom product builder, bundled offers and a trimmed checkout path. Page loads dropped under 1.5s on mobile.',
    'The legacy theme relied on heavy third-party apps that slowed mobile LCP past 4.8s and caused high cart abandonment before checkout.',
    'Rebuilt the storefront on Online Store 2.0 with native Liquid sections, an integrated routine bundle builder, deferred media loading, and streamlined slide-out cart upsells.',
    '+38%',
    'conversion rate in 60 days',
    array['Shopify', 'E-Commerce', 'UI/UX'],
    'https://cdn.magicpatterns.com/patterns/generated-images/7cd7b73c-e09b-4306-9188-d4e54e09a2db.jpg',
    'Amber serum bottles on a stone plinth — product photography from the redesigned store',
    null,
    1
  ),
  (
    'cross-platform-community-app',
    'Cross-Platform Mobile & Community App',
    'A members’ community app for iOS, Android and web from one codebase.',
    'React Native app with a shared Next.js web client: profiles, feeds, events and in-app messaging, backed by a real-time Supabase API.',
    'The founder needed synchronized iOS, Android, and desktop web experiences on a tight launch window without maintaining three separate codebases.',
    'Architected a shared TypeScript core powering React Native mobile apps and Next.js web, backed by Supabase Auth, Postgres RLS, and Realtime subscriptions.',
    '12k',
    'active members in launch quarter',
    array['Mobile App', 'React', 'Full-Stack'],
    'https://cdn.magicpatterns.com/patterns/generated-images/a426eab3-c37c-46bc-ab57-b8626885d7dc.jpg',
    'Two phones showing the community app feed',
    null,
    2
  ),
  (
    'shopify-upsell-analytics-app',
    'Custom Shopify Conversion App & Dashboard',
    'An embedded Shopify app for upsell banners, with a merchant analytics dashboard.',
    'Node.js and Prisma app using checkout UI extensions and theme app blocks, with a dashboard that tracks every banner’s revenue impact.',
    'Existing upsell plugins lacked checkout extensibility support and gave merchants no clear attribution on which banner placements actually generated profit.',
    'Built an embedded Remix/Node.js Shopify App using App Bridge, Theme App Extensions, Checkout UI Extensions, and webhook-driven attribution stored in PostgreSQL.',
    '$410k',
    'attributed upsell revenue',
    array['Shopify App', 'Node.js', 'Prisma'],
    'https://cdn.magicpatterns.com/patterns/generated-images/a71f27bc-2c4b-4c82-a3ac-d9bc3856aeaa.jpg',
    'Laptop showing the merchant analytics dashboard',
    null,
    3
  )
on conflict (slug) do nothing;
