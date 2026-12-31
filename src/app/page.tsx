import Link from 'next/link';
import type { Metadata, Viewport } from 'next';
import { SiteShell, SiteHeader, SiteFooter } from '@/components/site/site-chrome';
import { SITE_URL } from '@/lib/site-config';
import styles from './hub.module.css';

export const viewport: Viewport = { themeColor: '#fef6e7' };

export const metadata: Metadata = {
  title: { absolute: 'Zion Online｜音楽とアプリのハブ' },
  description: 'レゲエ音楽と、配信・講義の切り抜きアプリを届けるサイト',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Zion Online｜音楽とアプリのハブ',
    description: 'レゲエ音楽と、配信・講義の切り抜きアプリを届けるサイト',
    url: 'https://www.zion-online.com/',
    siteName: 'Zion Online',
    locale: 'ja_JP',
    type: 'website',
    images: [{ url: '/og/hub-lion_1200x630.jpg', width: 1200, height: 630, alt: 'Zion Online' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zion Online｜音楽とアプリのハブ',
    description: 'レゲエ音楽と、配信・講義の切り抜きアプリを届けるサイト',
    images: ['/og/hub-lion_1200x630.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Zion Online',
      url: `${SITE_URL}/`,
      description: 'レゲエ音楽と、配信・講義の切り抜きアプリを届けるサイト',
      inLanguage: 'ja',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Zion Online',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon.png`,
    },
  ],
};

const covers = [
  ['himeji-city', 'Himeji-city'],
  ['47-prefecture-shrine', '47 Prefecture Shrine'],
  ['one-love', 'One Love'],
  ['rock-away', 'Rock away'],
] as const;

/** One long recording, with the three picked moments in colour. */
const RECORDING = '...rr.....yy......gg....'.split('');
const PICKED: Record<string, string> = { r: styles.red, y: styles.yellow, g: styles.green };

/* Images here are already sized for the layout, so they skip the image optimizer. */
/* eslint-disable @next/next/no-img-element */
export default function HubPage() {
  return (
    <SiteShell>
      <link rel="preload" href="/fonts/dela-gothic-one-subset.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main className={styles.main}>
        <section className={`${styles.wrap} ${styles.hero}`}>
          <img
            src="/hub/zion-lion-1360.webp"
            srcSet="/hub/zion-lion-720.webp 720w, /hub/zion-lion-1360.webp 1360w"
            sizes="(max-width: 820px) calc(100vw - 3rem), 760px"
            width={1360}
            height={860}
            alt="Zion-online"
            fetchPriority="high"
          />
          <h1>
            <span>音楽と、</span>
            <span>音のための</span>
            <span>アプリ。</span>
          </h1>
          <p>レゲエ音楽と、配信・講義の切り抜きアプリを届けるサイトです。</p>
        </section>

        <section className={styles.music}>
          <div className={styles.wrap}>
            <h2>Music</h2>
            <p className={styles.sub}>AIで制作したレゲエの楽曲と映像を、無料で楽しめます。</p>
            <div className={styles.listen}>
              <Link href="/music/movies">
                <img src="/hub/movie-japan-tour.webp" width={960} height={540} alt="" loading="lazy" />
                <span>映像：JAPAN TOUR! - Anime Music Video</span>
              </Link>
              <ul>
                {covers.map(([file, title]) => (
                  <li key={file}>
                    <Link href="/music">
                      <img src={`/hub/cover-${file}.webp`} width={520} height={520} alt="" loading="lazy" />
                      <span>{title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/music" className={styles.btn}>曲を聴く</Link>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.apps}`}>
          <h2>Apps</h2>
          <p className={styles.sub}>音と映像を、AIで扱いやすくするアプリです。</p>
          <ul>
            <li>
              <div>
                <h3>Zion DAW</h3>
                <p className={styles.quiet}>製作中</p>
                <p>音源を分離して、差し替えて、もう一度ミックスするデスクトップDAW。</p>
                <Link href="/apps/daw" className={styles.btn}>Zion DAWを見る</Link>
              </div>
              <img
                className={styles.visual}
                src="/hub/daw-lanes-narrow.webp"
                width={540}
                height={254}
                alt="Zion DAWの画面。コード、ベース、メロディ、ドラムの4つのトラックが並んでいる"
                loading="lazy"
              />
            </li>
            <li>
              <div>
                <h3>Zion 切り抜き</h3>
                <p className={styles.state}>テスト協力者を募集中</p>
                <p>長い配信や講義を、字幕つきの縦型ショートにAIで切り抜きます。</p>
                <Link href="/apps/zion" className={`${styles.btn} ${styles.solid}`}>テストの条件を見る</Link>
              </div>
              <div className={`${styles.visual} ${styles.cut}`} role="img" aria-label="長い動画から見どころを3か所選ぶイメージ図">
                {RECORDING.map((c, i) => (
                  <i key={i} className={PICKED[c]} />
                ))}
              </div>
            </li>
          </ul>
        </section>
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
