import Link from 'next/link';
import { SALES_OPEN } from '@/lib/site-config';

/** Wraps site pages (hub / apps / legal) in the Zion theme. Not used by the /music shell. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return <div className="zion-theme min-h-screen">{children}</div>;
}

export function SiteHeader() {
  return (
    <header>
      <div aria-hidden className="zion-band" />
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 px-6 py-2">
        <Link href="/" className="font-head-zion flex min-h-[44px] items-center text-xl">
          Zion Online
        </Link>
        <nav className="flex gap-6 text-[0.95rem]">
          <Link href="/music" className="flex min-h-[44px] items-center decoration-2 underline-offset-4 hover:underline">Music</Link>
          <Link href="/apps" className="flex min-h-[44px] items-center decoration-2 underline-offset-4 hover:underline">Apps</Link>
        </nav>
      </div>
    </header>
  );
}

const legalLinks: [string, string][] = [
  ...(SALES_OPEN ? [['/legal/tokushoho', '特定商取引法に基づく表記'] as [string, string]] : []),
  ['/legal/privacy', 'プライバシーポリシー'],
  ['/legal/terms', '利用規約'],
];

export function SiteFooter({ children }: { children?: React.ReactNode }) {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto max-w-5xl space-y-3 px-6 py-8 text-xs text-muted-foreground">
        {children}
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {legalLinks.map(([href, label]) => (
            <li key={href}><Link href={href} className="underline-offset-2 hover:text-foreground hover:underline">{label}</Link></li>
          ))}
        </ul>
        <p>&copy; {new Date().getFullYear()} Zion Online</p>
      </div>
    </footer>
  );
}
