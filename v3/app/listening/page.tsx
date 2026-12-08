import type { Metadata } from "next"
import NowPlayingCard from "@/components/now-playing-card"
import { getTopArtists, getTopTracks, formatDuration, spotifyConfigured } from "@/lib/spotify"

export const metadata: Metadata = { title: "listening" }
export const revalidate = 3600 // refresh top tracks/artists hourly

export default async function ListeningPage() {
  const [tracks, artists] = await Promise.all([getTopTracks(20), getTopArtists(10)])

  const artistCount = new Set(tracks.flatMap((t) => t.artists.split(", "))).size
  const runtimeMin = Math.round(tracks.reduce((sum, t) => sum + t.durationMs, 0) / 60000)

  return (
    <div className="pt-6">
      <div className="flex flex-col gap-8 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-serif text-3xl">Listening</h1>
          <p className="mt-2 text-sm text-muted">What I&apos;ve had on repeat over the last four weeks.</p>
        </div>
        {tracks.length > 0 && (
          <dl className="flex divide-x divide-line">
            {[
              { value: tracks.length, label: "top tracks" },
              { value: artistCount, label: "artists in them" },
              { value: runtimeMin, label: "min runtime" },
            ].map((s) => (
              <div key={s.label} className="px-5 first:pl-0 last:pr-0">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight">{s.value}</dd>
                <dd className="text-xs text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="mt-8">
        <NowPlayingCard />
      </div>

      {!spotifyConfigured() || tracks.length === 0 ? (
        <p className="mt-12 text-sm text-muted">Listening data isn&apos;t available right now.</p>
      ) : (
        <>
          <section className="mt-12">
            <h2 className="text-lg font-semibold">
              Top artists <span className="ml-1 text-xs font-normal text-muted">last four weeks</span>
            </h2>
            <ol className="mt-6 grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-5">
              {artists.map((a, i) => (
                <li key={a.url}>
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="group block text-center">
                    {a.image ? (
                      <img src={a.image} alt="" className="mx-auto aspect-square w-20 rounded-full object-cover" />
                    ) : (
                      <span className="mx-auto block aspect-square w-20 rounded-full bg-chip" />
                    )}
                    <p className="mt-2 text-sm leading-snug group-hover:text-accent">
                      <span className="text-muted">{i + 1}</span> {a.name}
                    </p>
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-14">
            <h2 className="text-lg font-semibold">
              Top tracks <span className="ml-1 text-xs font-normal text-muted">last four weeks</span>
            </h2>
            <table className="mt-4 w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs text-muted">
                  <th className="w-8 py-2 font-normal">#</th>
                  <th className="py-2 font-normal">Track</th>
                  <th className="hidden py-2 font-normal md:table-cell">Album</th>
                  <th className="py-2 text-right font-normal">Length</th>
                </tr>
              </thead>
              <tbody>
                {tracks.map((t, i) => (
                  <tr key={t.url + i} className="border-b border-line/60 last:border-0">
                    <td className="py-3 text-muted">{i + 1}</td>
                    <td className="py-3">
                      <a href={t.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3">
                        {t.image ? (
                          <img src={t.image} alt="" className="h-10 w-10 shrink-0 rounded object-cover" />
                        ) : (
                          <span className="h-10 w-10 shrink-0 rounded bg-chip" />
                        )}
                        <span className="min-w-0">
                          <span className="block truncate group-hover:text-accent">{t.title} ↗</span>
                          <span className="block truncate text-xs text-muted">{t.artists}</span>
                        </span>
                      </a>
                    </td>
                    <td className="hidden py-3 text-muted md:table-cell">{t.album}</td>
                    <td className="py-3 text-right tabular-nums text-muted">{formatDuration(t.durationMs)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </div>
  )
}
