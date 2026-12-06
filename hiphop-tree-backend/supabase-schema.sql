-- HipHopTree · Supabase schema
-- The only table the backend uses: artist_cache (see cache.js). graph.json stays the source of truth
-- for artists and relationships; Supabase only caches external API responses.
-- Run in the Supabase SQL editor. The backend connects with a secret key, which bypasses RLS.

create table if not exists public.artist_cache (
  id           text primary key,                      -- cache key: artist id or lowercased name
  name         text,                                  -- display name
  image_url    text,                                  -- /api/wiki-image-batch and npm run cache-artist-images
  bio          text,                                  -- /api/wiki-bio
  wikidata     jsonb,                                 -- /api/wikidata/artist grouped claims
  wikidata_id  text,                                  -- QID the wikidata column came from
  updated_at   timestamptz not null default now(),    -- last write
  stale_at     timestamptz not null default (now() + interval '7 days')  -- refresh in background after this
);

-- Row Level Security on, with no policies: anon and publishable keys can neither read nor write.
alter table public.artist_cache enable row level security;

comment on table public.artist_cache is
  'HipHopTree backend cache (bio, Wikidata claims, image URLs). Backend-only; accessed with the secret key.';
