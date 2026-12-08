// Spotify Web API helpers. Server-only: these use your client secret.
// Required env vars (see .env.example):
//   SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN
// Get the refresh token once with: node scripts/spotify-token.mjs

const TOKEN_URL = "https://accounts.spotify.com/api/token"
const API = "https://api.spotify.com/v1"

export type Track = {
  title: string
  artists: string
  album: string
  image?: string
  url: string
  durationMs: number
}

export type Artist = {
  name: string
  image?: string
  url: string
}

export type NowPlaying = { isPlaying: false } | ({ isPlaying: true } & Track)

export function spotifyConfigured() {
  return Boolean(
    process.env.SPOTIFY_CLIENT_ID && process.env.SPOTIFY_CLIENT_SECRET && process.env.SPOTIFY_REFRESH_TOKEN,
  )
}

async function getAccessToken(): Promise<string | null> {
  if (!spotifyConfigured()) return null
  const basic = Buffer.from(`${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`).toString("base64")
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { Authorization: `Basic ${basic}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: process.env.SPOTIFY_REFRESH_TOKEN! }),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  }).catch(() => null)
  if (!res?.ok) return null
  const data = await res.json()
  return data.access_token ?? null
}

async function spotifyGet(path: string, revalidate: number | false) {
  const token = await getAccessToken()
  if (!token) return null
  const res = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    ...(revalidate === false ? { cache: "no-store" as const } : { next: { revalidate } }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null)
  if (!res || res.status === 204 || !res.ok) return null
  return res.json()
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toTrack(item: any): Track {
  return {
    title: item.name,
    artists: item.artists.map((a: { name: string }) => a.name).join(", "),
    album: item.album?.name ?? "",
    image: item.album?.images?.at(-2)?.url ?? item.album?.images?.[0]?.url,
    url: item.external_urls?.spotify ?? "#",
    durationMs: item.duration_ms ?? 0,
  }
}

export async function getNowPlaying(): Promise<NowPlaying> {
  const data = await spotifyGet("/me/player/currently-playing", false)
  if (!data?.item || !data.is_playing || data.currently_playing_type !== "track") return { isPlaying: false }
  return { isPlaying: true, ...toTrack(data.item) }
}

// medium_term = roughly the last six months.
export async function getTopTracks(limit = 20): Promise<Track[]> {
  const data = await spotifyGet(`/me/top/tracks?time_range=medium_term&limit=${limit}`, 3600)
  return (data?.items ?? []).map(toTrack)
}

export async function getTopArtists(limit = 10): Promise<Artist[]> {
  const data = await spotifyGet(`/me/top/artists?time_range=medium_term&limit=${limit}`, 3600)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (data?.items ?? []).map((a: any) => ({
    name: a.name,
    image: a.images?.at(-2)?.url ?? a.images?.[0]?.url,
    url: a.external_urls?.spotify ?? "#",
  }))
}

export function formatDuration(ms: number) {
  const s = Math.round(ms / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}
