import Link from 'next/link';
import type { Metadata } from 'next';
import { LegalLayout, Clause } from '@/components/site/legal-layout';

export const metadata: Metadata = {
  title: '利用規約',
  alternates: { canonical: '/legal/terms' },
};

export default function TermsPage() {
  return (
    <LegalLayout title="利用規約" updated="2026-12-31">
      <Clause title="第1条(適用)">
        <p>Zion Online(以下「当サイト」)は、趣味で運営しているサイトです。本規約は、当サイトで公開している音楽、アプリの紹介、切り抜きのテスト(以下「本サービス」)の利用条件を定めるものです。本サービスを利用した時点で、本規約に同意したものとみなします。</p>
      </Clause>
      <Clause title="第2条(権利の帰属と利用範囲)">
        <p>当サイトの楽曲・映像・ソフトウェア・デザイン等の権利は、当方または正当な権利者に帰属します。</p>
        <p>
          楽曲の使い方は、<Link href="/music/about-us" className="underline underline-offset-2 hover:text-foreground">Music の案内ページ</Link>と各楽曲のページの記載に従ってください。楽曲以外の映像・画像・文章等を無断で転載することはできません。
        </p>
      </Clause>
      <Clause title="第3条(切り抜きのテスト)">
        <p>切り抜きのテストは、切り抜きと文字起こしの精度を確かめるためのもので、無料です。仕上がりにむらが出ることがあります。</p>
        <p>動画・音声を提供する方は、その内容について必要な権利を有していることを保証するものとします。第三者の権利を侵害するおそれのあるコンテンツはお受けできません。</p>
        <p>
          お預かりした動画の処理には、外部のAIサービスを使います。<Link href="/legal/privacy" className="underline underline-offset-2 hover:text-foreground">プライバシーポリシー</Link>をお読みのうえ、お送りください。
        </p>
      </Clause>
      <Clause title="第4条(アプリ)">
        <p>当サイトで紹介しているアプリは、製作中またはテスト中です。現在、アプリの配布は行っていません。配布を始めるときは、アプリごとに利用条件をお知らせします。</p>
      </Clause>
      <Clause title="第5条(料金)">
        <p>現在、当サイトでは有料の商品・サービスを販売していません。販売を始めるときは、料金、支払い方法、返品・返金・解約の条件を事前に表示します。</p>
      </Clause>
      <Clause title="第6条(禁止事項)">
        <ul className="list-disc pl-6">
          <li>法令または公序良俗に違反する行為</li>
          <li>本サービスの運営を妨げる行為、不正アクセス</li>
          <li>第三者の権利を侵害する行為</li>
          <li>楽曲・ソフトウェアそのものの無断での再配布、販売</li>
        </ul>
      </Clause>
      <Clause title="第7条(免責・提供の変更)">
        <p>本サービスは現状有姿で提供します。AI を利用した処理(音源分離、文字起こし、切り抜きの選定等)の結果について、完全性・正確性・特定目的への適合性は保証しません。開発中のアプリは、仕様や提供時期が変わること、開発を中止することがあります。当方は、法令で認められる範囲で、本サービスの利用により生じた損害について責任を負いません。</p>
      </Clause>
      <Clause title="第8条(規約の変更・準拠法)">
        <p>本規約は必要に応じて変更することがあります。本規約は日本法に準拠し、紛争が生じた場合は、当方の所在地を管轄する裁判所を第一審の専属的合意管轄とします。</p>
      </Clause>
    </LegalLayout>
  );
}
