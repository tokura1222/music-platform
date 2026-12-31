import type { Metadata } from 'next';
import { LegalLayout, Clause } from '@/components/site/legal-layout';
import { CONTACT_EMAIL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'プライバシーポリシー',
  alternates: { canonical: '/legal/privacy' },
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="プライバシーポリシー" updated="2026-12-31">
      <Clause title="1. 取得する情報">
        <p>Zion Online(以下「当サイト」)では、次の情報を取得することがあります。</p>
        <ul className="list-disc pl-6">
          <li>切り抜きのテストに申し込むときにご入力いただく情報(お名前か活動名、X のアカウントかメールアドレス、動画の種類や長さなど)</li>
          <li>切り抜きのテストのためにお預かりする動画・音声</li>
          <li>お問い合わせのメールアドレスと内容</li>
          <li>アクセス情報(閲覧ページ、端末の種類、おおよその地域、リンク元のサイト、楽曲の再生・ダウンロード・「いいね」の回数、Cookie 等)</li>
        </ul>
        <p>「いいね」した曲の一覧は、お使いのブラウザの中に保存されます。</p>
      </Clause>
      <Clause title="2. 利用目的">
        <ul className="list-disc pl-6">
          <li>切り抜きのテストのご連絡、切り抜きと投稿文の下書きの作成、お渡し</li>
          <li>切り抜きと文字起こしの精度の確認</li>
          <li>お問い合わせへの返信</li>
          <li>サイトの利用状況の分析と改善</li>
        </ul>
        <p>テストの申込フォームの回答は、テストのご連絡にだけ使います。</p>
      </Clause>
      <Clause title="3. 外部サービスの利用">
        <p>当サイトは、次の外部サービスを利用しています。それぞれのサービスのプライバシーポリシーに従って情報が取り扱われます。</p>
        <ul className="list-disc pl-6">
          <li>Google Analytics(アクセス解析)</li>
          <li>Vercel / Upstash(サイトの配信、再生回数などの保存)</li>
          <li>Notion(テストの申込フォーム)</li>
          <li>YouTube(映像の再生)</li>
          <li>Ko-fi(サイトへの支援。お支払いは Ko-fi のサイトで行われ、カード番号が当サイトに届くことはありません)</li>
        </ul>
        <p>切り抜きのテストでは、お預かりした動画の処理に、次の外部のAIサービスを使います。</p>
        <ul className="list-disc pl-6">
          <li>
            <a href="https://elevenlabs.io/privacy-policy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">ElevenLabs</a>(文字起こし。動画または音声のファイルを送ります)
          </li>
          <li>
            Google の <a href="https://ai.google.dev/gemini-api/terms" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">Gemini API</a>(投稿文の下書き。文字起こしの文章を送ります)
          </li>
        </ul>
        <p>どちらも米国の会社のサービスで、送った情報は、米国など日本の外で保存・処理されることがあります。</p>
      </Clause>
      <Clause title="4. 第三者提供">
        <p>法令に基づく場合を除き、本人の同意なく個人情報を第三者に提供しません。ただし、上記の外部サービスを、このページに書いた目的で使う場合を除きます。</p>
      </Clause>
      <Clause title="5. お預かりした動画の扱い">
        <p>当サイトでは、お預かりした動画・音声と文字起こしを、切り抜きと投稿文の下書きの作成、精度の確認のためにのみ使用し、お渡しの後、合理的な期間内に削除します。外部のAIサービスに送った情報の保存期間は、各サービスの定めによります。事例として公開する場合は、事前にご本人の許可を得ます。</p>
      </Clause>
      <Clause title="6. 開示・訂正・削除の請求">
        <p>ご本人からの開示・訂正・削除等のご請求は、下記の窓口で受け付けます。</p>
        <p>
          お問い合わせ: <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2 hover:text-foreground">{CONTACT_EMAIL}</a>
        </p>
      </Clause>
      <Clause title="7. 改定">
        <p>本ポリシーは、必要に応じて改定します。重要な変更は当サイト上でお知らせします。</p>
      </Clause>
    </LegalLayout>
  );
}
