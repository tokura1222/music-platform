import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { HeroSection } from "@/components/features/hero-section"
import { TrackCard } from "@/components/features/track-card"
import { TrackRow } from "@/components/features/track-row"
import { getAllTracks } from "@/lib/tracks"
import { SITE_URL } from "@/lib/site-config"
import type { Metadata } from "next"

/** Self-canonical on /music only (not inherited by /music/* subpages). */
export const metadata: Metadata = {
  alternates: { canonical: "/music" },
}

export const dynamic = 'force-dynamic'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/music#webpage`,
      name: 'レゲエ音楽を無料で聴く｜Zion Online Music',
      url: `${SITE_URL}/music`,
      description: 'AIで制作したレゲエ楽曲・映像を無料で聴ける音楽サイト。',
      inLanguage: 'ja',
      isAccessibleForFree: true,
      isPartOf: { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'Zion Online', url: `${SITE_URL}/` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Zion Online', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Music', item: `${SITE_URL}/music` },
      ],
    },
  ],
}

export default async function HomePage() {
  const tracks = await getAllTracks()

  // Fallback if no tracks
  if (tracks.length === 0) {
    return (
      <div className="flex h-[calc(100vh-140px)] items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight">No Music Found</h2>
          <p className="text-muted-foreground mt-2">
            Upload your first track from the <a href="/manage" className="underline hover:text-primary">Manage Dashboard</a>.
          </p>
        </div>
      </div>
    )
  }

  const featuredTrack = tracks[0];
  const newReleases = tracks.slice(0, 5);
  const trending = [...tracks].sort((a, b) => b.plays - a.plays);

  return (
    <div className="h-full px-4 py-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="space-y-8">
        {/* Hero Section */}
        <section>
          <HeroSection track={featuredTrack} />
        </section>

        {/* New Releases (Horizontal List) */}
        <section>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-semibold tracking-tight">
                New Releases
              </h2>
              <p className="text-sm text-muted-foreground">
                Fresh reggae vibes for you.
              </p>
            </div>
          </div>
          <Separator className="my-4" />
          <div className="relative">
            <ScrollArea>
              <div className="flex space-x-4 pb-4">
                {newReleases.map((track) => (
                  <TrackCard key={track.id} track={track} playlist={newReleases} />
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </div>
        </section>

        {/* Trending (Vertical List) */}
        <section>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-semibold tracking-tight">
                Top Charts
              </h2>
              <p className="text-sm text-muted-foreground">
                Most played tracks this week.
              </p>
            </div>
          </div>
          <Separator className="my-4" />
          <div className="space-y-1">
            {trending.map((track, i) => (
              <TrackRow key={track.id} track={track} index={i} playlist={trending} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
