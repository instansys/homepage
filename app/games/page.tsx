import MoonWalkersKeyvisual from "@/public/moonwalkers-keyvisual.jpg";
import UltemistKeyvisual from "@/public/ultemist-keyvisual.jpg";
import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import PageTitleSection from "../components/PageTitleSection";

interface GameCardProps {
  title: string;
  tagline: string;
  imageUrl?: StaticImageData;
  imageAspect?: "4/3" | "16/9";
  specs: Record<string, string>;
  officialSiteUrl?: string;
}

const GameCard = ({
  title,
  tagline,
  imageUrl,
  imageAspect = "4/3",
  specs,
  officialSiteUrl,
}: GameCardProps) => {
  return (
    <div className="flex flex-col gap-8 border-t border-ink/10 py-14 first:border-t-0 first:pt-0 dark:border-mist/10">
      <div>
        <h3 className="mb-2 text-2xl font-black text-ink md:text-3xl dark:text-mist">
          {title}
        </h3>
        <div className="h-1 w-16 rounded-full bg-gradient-to-r from-leaf to-sea" />
      </div>
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
        {/* Game Image */}
        <div className="w-full flex-shrink-0 md:w-1/2">
          <div
            className={`flex h-auto max-w-[420px] items-center justify-center overflow-hidden rounded-xl shadow-sm ring-1 ring-ink/5 dark:ring-mist/10 ${
              imageAspect === "16/9" ? "aspect-[16/9]" : "aspect-[4/3]"
            }`}
          >
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={`${title} キービジュアル`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="text-sm text-ink/40 dark:text-mist/40">
                画像準備中
              </div>
            )}
          </div>
        </div>

        {/* Game Info */}
        <div className="w-full md:w-1/2">
          <p className="mb-4 text-lg font-bold text-ink md:text-xl dark:text-mist">
            {tagline}
          </p>

          {/* Specs Table */}
          <div className="mb-6">
            <table className="w-full text-xs">
              <tbody>
                {Object.entries(specs).map(([key, value]) => (
                  <tr
                    key={key}
                    className="border-b border-ink/10 dark:border-mist/10"
                  >
                    <td className="w-28 py-2 align-top text-ink/50 dark:text-mist/50">
                      {key}
                    </td>
                    <td className="py-2 text-ink dark:text-mist">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {officialSiteUrl && (
            <div>
              <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/40 dark:text-mist/40">
                Official Site
              </p>
              <a
                href={officialSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-mono text-sm font-bold text-sea-deep underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current sm:text-base dark:text-sea"
              >
                {officialSiteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                <svg
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
          )}
        </div>
      </div>
    </div>
  );
};

const GamesPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-ink">
      <div className="pb-20 pt-24">
        <PageTitleSection title="ゲーム事業" eyebrow="Games" />
        <p className="mx-auto max-w-2xl px-4 text-center leading-loose text-ink/70 md:px-8 dark:text-mist/70">
          Instansysでは挑戦事業として、2026年リリース開始を目指し、ゲーム開発を精力的に進めています。
        </p>
        <div className="mx-auto mt-16 max-w-4xl px-4 md:px-8">
          <GameCard
            title="聖痕のアルテミスト"
            tagline="攻撃力9999の主人公が、スライムに負けます"
            imageUrl={UltemistKeyvisual}
            imageAspect="16/9"
            officialSiteUrl="https://ultemist.jp"
            specs={{
              プラットフォーム: "iOS / Android",
              ジャンル: "ローグライトタワーディフェンスRPG／ハクスラ",
              "企画・開発": "合同会社Instansys",
              発売: "2026年冬予定",
              価格: "基本プレイ無料",
            }}
          />

          <GameCard
            title="月と踊ろう"
            tagline="さみしさに寄り添う群像劇ビジュアルノベル"
            imageUrl={MoonWalkersKeyvisual}
            officialSiteUrl="https://dance-with-the-moon.com"
            specs={{
              プラットフォーム: "iOS / Android / Steam(Windows)",
              ジャンル: "ビジュアルノベル",
              "企画・シナリオ・ディレクション": "遊木さく",
              開発: "ハミングウェイ（モバイル版は合同会社Instansysと共同開発）",
              販売: "合同会社Instansys",
              発売: "2027年予定",
              価格: "未定",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const metadata: Metadata = {
  title: "GAMES | Instansys",
  description: "Instansysが開発するゲーム作品一覧",
};

export default GamesPage;
