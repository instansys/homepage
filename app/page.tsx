import LunaEditorImage from "@/public/luna-editor.png";
import MoonWalkersKeyvisual from "@/public/moonwalkers-keyvisual.jpg";
import UltemistKeyvisual from "@/public/ultemist-keyvisual.jpg";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "./components/SectionHeading";
import { ServiceCard } from "./components/service-card";

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 text-sm font-bold transition-all md:text-base";
const primaryButton = `${buttonBase} bg-gradient-to-r from-leaf to-sea text-white hover:opacity-90`;
const secondaryButton = `${buttonBase} border border-ink/15 text-ink hover:border-sea-deep hover:text-sea-deep dark:border-mist/20 dark:text-mist dark:hover:border-sea dark:hover:text-sea`;

const games = [
  {
    title: "聖痕のアルテミスト",
    tagline: "攻撃力9999の主人公が、スライムに負けます",
    role: "企画・開発",
    meta: "ローグライトタワーディフェンスRPG ｜ 2026年冬予定",
    image: UltemistKeyvisual,
    officialSiteUrl: "https://ultemist.jp",
  },
  {
    title: "月と踊ろう",
    tagline: "さみしさに寄り添う群像劇ビジュアルノベル",
    role: "販売・モバイル版共同開発",
    meta: "ビジュアルノベル ｜ 2027年予定",
    image: MoonWalkersKeyvisual,
    officialSiteUrl: "https://dance-with-the-moon.com",
  },
];

const serviceList = [
  {
    englishTitle: "SYSTEM DEVELOPMENT",
    japaneseTitle: "受託システム開発",
    description:
      "要件定義から運用まで。AIを使いこなす少数精鋭が、短期間・適正価格でシステムを開発いたします。",
    imageSrc: "/top-services/system-development.svg",
  },
  {
    englishTitle: "AI & AUTOMATION",
    japaneseTitle: "業務自動化・AI導入支援",
    description:
      "手作業やExcel頼みの業務を自動化。生成AIの導入から定着まで、現場に合わせて伴走いたします。",
    imageSrc: "/top-services/ai-automation.svg",
  },
  {
    englishTitle: "TECH ADVISORY",
    japaneseTitle: "ITコンサルティング・技術顧問",
    description:
      "技術選定や開発体制づくり、既存システムの改善まで、技術面の意思決定を支援いたします。",
    imageSrc: "/top-services/tech-advisory.svg",
  },
];

const tagChip =
  "inline-flex items-center rounded-full bg-sea/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-sea-deep dark:bg-sea/15 dark:text-sea";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-ink">
      {/* ヒーロー */}
      <section className="relative overflow-hidden bg-[#d8ecf3] dark:bg-ink">
        <Image
          src="/top-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right dark:opacity-25"
          aria-hidden="true"
        />
        {/* 左側のテキストゾーンを確保するオーバーレイ */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#d8ecf3] via-[#d8ecf3]/70 to-transparent dark:from-ink dark:via-ink/70"
          aria-hidden="true"
        />
        <div className="container relative pb-24 pt-40 md:pb-32 md:pt-48">
          <p className="rise rise-1 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-ink/50 md:text-xs dark:text-mist/50">
            Instansys = System × Instantly × Instantiate
          </p>
          <h1 className="rise rise-2 mt-6 text-4xl font-black leading-snug text-ink md:text-6xl md:leading-snug dark:text-mist">
            アイデアを、瞬時に、
            <br />
            <span className="relative inline-block">
              <span className="outline-text">かたちに。</span>
              <span className="fill-text absolute inset-0" aria-hidden="true">
                かたちに。
              </span>
            </span>
          </h1>
          <p className="rise rise-3 mt-6 max-w-xl leading-loose text-ink/70 dark:text-mist/70">
            思いついたら、すぐ動くものにする。Instansysは、ゲームから業務システムまでを一つのチームでつくる開発スタジオです。
          </p>
          <div className="rise rise-4 mt-10 flex flex-wrap gap-4">
            <a href="#works" className={primaryButton}>
              つくっているものを見る
            </a>
            <a href="#contact" className={secondaryButton}>
              開発の相談をする
            </a>
          </div>
        </div>
      </section>

      {/* つくっているもの */}
      <section id="works" className="bg-mist py-20 md:py-28 dark:bg-[#1B2823]">
        <div className="container">
          <SectionHeading
            align="left"
            eyebrow="Works"
            title="つくっているもの"
          />
          <p className="-mt-6 mb-12 max-w-2xl leading-loose text-ink/70 dark:text-mist/70">
            ジャンルが違っても、やることは同じ。思いついたアイデアを、遊べるもの・使えるものにしています。
          </p>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {games.map((game) => (
              <article
                key={game.title}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5 transition-shadow hover:shadow-lg dark:bg-pine dark:ring-mist/10"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={game.image}
                    alt={`${game.title} キービジュアル`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={tagChip}>Game</span>
                    <span className="inline-flex items-center rounded-full bg-ink/5 px-3 py-1 text-[11px] font-bold text-ink/70 dark:bg-mist/10 dark:text-mist/70">
                      {game.role}
                    </span>
                    <p className="text-xs text-ink/50 dark:text-mist/50">
                      {game.meta}
                    </p>
                  </div>
                  <h3 className="mt-3 text-2xl font-bold text-ink dark:text-mist">
                    {game.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70 dark:text-mist/70">
                    {game.tagline}
                  </p>
                  <a
                    href={game.officialSiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 font-mono text-sm font-bold text-sea-deep underline decoration-transparent underline-offset-4 hover:decoration-current dark:text-sea"
                  >
                    公式サイト
                    <svg
                      className="h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 17L17 7M17 7H8M17 7V16"
                      />
                    </svg>
                  </a>
                </div>
              </article>
            ))}

            {/* Luna Editor */}
            <article className="grid grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5 transition-shadow hover:shadow-lg md:col-span-2 md:grid-cols-2 dark:bg-pine dark:ring-mist/10">
              <div className="flex items-center bg-ink/[0.03] p-6 md:p-10 dark:bg-ink/40">
                <Image
                  src={LunaEditorImage}
                  alt="Luna Editor の画面"
                  className="h-auto w-full rounded-lg shadow-sm"
                />
              </div>
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className={tagChip}>Tool</span>
                  <span className="inline-flex items-center rounded-full bg-ink/5 px-3 py-1 text-[11px] font-bold text-ink/70 dark:bg-mist/10 dark:text-mist/70">
                    自社開発
                  </span>
                  <p className="text-xs text-ink/50 dark:text-mist/50">
                    ゲームシナリオエディタ ｜ 法人向け
                  </p>
                </div>
                <h3 className="mt-3 text-2xl font-bold text-ink dark:text-mist">
                  Luna Editor
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70 dark:text-mist/70">
                  自社のゲーム開発の現場から生まれた、シナリオ制作のためのオーダーメイドエディタ。高機能なゲームのシナリオを、これひとつで書き上げられます。
                </p>
                <p className="mt-3 text-xs text-ink/50 dark:text-mist/50">
                  現在は法人のお客様向けに開発しています。詳しくはお問い合わせください。
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 font-mono text-sm font-bold text-sea-deep underline decoration-transparent underline-offset-4 hover:decoration-current dark:text-sea"
                >
                  お問い合わせ
                </a>
              </div>
            </article>
          </div>

          <div className="mt-12 text-center">
            <Link href="/games" className={secondaryButton}>
              ゲーム作品について詳しく
            </Link>
          </div>
        </div>
      </section>

      {/* サービス */}
      <section id="services" className="bg-white py-20 md:py-28 dark:bg-ink">
        <div className="container">
          <SectionHeading
            eyebrow="Services"
            title="つくる力を、そのまま提供する"
          />
          <p className="-mt-6 mb-12 text-center leading-loose text-ink/70 dark:text-mist/70">
            ゲーム開発で磨いた技術力とAI活用のノウハウを、お客様のシステム開発にも同じ速度で。
            <br className="hidden md:block" />
            少数精鋭だからこそ、余計な時間もコストもかけません。
          </p>
          <div className="mx-auto max-w-5xl">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:grid-rows-[repeat(4,auto)]">
              {serviceList.map((service) => (
                <ServiceCard key={service.englishTitle} {...service} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 会社概要 */}
      <section id="about" className="bg-mist py-20 md:py-28 dark:bg-[#1B2823]">
        <div className="container">
          <SectionHeading eyebrow="Company" title="会社概要" />
          <dl className="mx-auto max-w-2xl">
            {[
              ["会社名", "合同会社Instansys"],
              ["設立日", "2024年11月13日"],
              ["代表者", "松尾 弥玖人"],
              ["役員", "松尾 弥玖人\nフォーデザイン合同会社"],
              ["所在地", "〒153-0065 東京都目黒区中町1-8-22"],
              ["資本金", "1,000,000円"],
              [
                "事業内容",
                "ゲームの企画・開発\nシステム開発\nITコンサルティング\nDX、自動化支援\n声優事務所",
              ],
            ].map(([term, description]) => (
              <div
                key={term}
                className="grid grid-cols-[7rem_1fr] gap-4 border-b border-ink/10 py-4 text-sm text-ink md:text-base dark:border-mist/10 dark:text-mist"
              >
                <dt className="font-bold">{term}</dt>
                <dd className="whitespace-pre-line text-ink/70 dark:text-mist/70">
                  {description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 代表者略歴 */}
      <section className="bg-white py-20 md:py-28 dark:bg-ink">
        <div className="container">
          <SectionHeading eyebrow="Founder" title="代表者略歴" />
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col items-start gap-10 md:flex-row">
              <div className="flex flex-col gap-4 text-ink md:w-2/3 dark:text-mist">
                <p className="text-sm text-ink/60 dark:text-mist/60">
                  代表社員
                </p>
                <h3 className="text-2xl font-black">松尾 弥玖人</h3>
                <p className="text-base font-bold leading-relaxed md:text-lg">
                  AIで、開発の速度は変わりました
                  <br />
                  次は「何をつくるか」で勝負する時代です
                </p>
                <p className="text-sm leading-relaxed text-ink/70 md:text-base dark:text-mist/70">
                  2019年、大学在籍中に株式会社CysharpのインターンでOSS開発とゲームエンジン向けツールの開発を経験。同時にフリーランスとして、中小企業のDX支援や社内システムの開発を一手に担う。2022年よりトヨクモ株式会社で大規模な認証基盤の開発に、2023年10月よりMiletos株式会社のシニアエンジニアとして大手企業向け経費精算システムの開発に、インフラからフロントエンドまで幅広く携わる。
                  2024年11月、合同会社Instansysを設立。AIを使いこなす開発力を武器に、受託システム開発と並行して自社ゲームの企画・開発を進めている。
                  小学生にプログラミングを教えたり、声優学校に通っていたりという一面も。
                </p>
              </div>
              <div className="relative aspect-[4/5] w-full md:w-1/3">
                <Image
                  src="/mikuto-matsuo.jpg"
                  alt="松尾 弥玖人"
                  className="rounded-2xl object-cover object-top antialiased"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* お問い合わせ */}
      <section
        id="contact"
        className="bg-mist py-20 md:py-28 dark:bg-[#1B2823]"
      >
        <div className="container">
          <div className="mx-auto max-w-3xl rounded-3xl bg-ink px-6 py-14 text-center text-mist md:px-14">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-sea">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              まずは、話してみませんか
            </h2>
            <p className="mt-5 leading-loose text-mist/70">
              お仕事のご相談・ご質問は、以下のメールアドレスまでお気軽にご連絡ください。
            </p>
            <a
              href="mailto:mikuto.matsuo@instansys.co.jp"
              className={`${primaryButton} mt-8`}
            >
              メールを送る
            </a>
            <p className="mt-6 break-all font-mono text-sm text-mist/60">
              mikuto.matsuo@instansys.co.jp
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
