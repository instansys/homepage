"use client";
import DarkLogo from "@/public/logo-dark.svg";
import LightLogo from "@/public/logo-light.svg";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "ゲーム", href: "/games" },
  { label: "自社ツール", anchor: "#works" },
  { label: "サービス", anchor: "#services" },
  { label: "会社概要", anchor: "#about" },
  { label: "お問い合わせ", anchor: "#contact" },
] as const;

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = (sectionId: string) => {
    setIsMenuOpen(false);

    // 現在のパスがホームページでない場合は、ホームページに遷移してからスクロール
    if (window.location.pathname !== "/") {
      window.location.href = `/${sectionId}`;
      return;
    }

    // ホームページにいる場合は通常のスクロール
    const element = document.querySelector(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const linkClass =
    "font-medium text-ink/70 transition-colors hover:text-sea-deep dark:text-mist/70 dark:hover:text-sea";

  return (
    <header className="nav fixed left-0 right-0 top-0 z-50 rounded-full bg-white/75 py-1 shadow-sm ring-1 ring-ink/10 backdrop-blur-md dark:bg-ink/80 dark:ring-mist/10">
      <div className="mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="block w-[100px] md:w-[130px]">
          <div className="dark:hidden">
            <Image
              src={LightLogo}
              alt="Instansys"
              height={50}
              className="h-auto w-full"
            />
          </div>
          <div className="hidden dark:block">
            <Image
              src={DarkLogo}
              alt="Instansys"
              height={50}
              className="h-auto w-full"
            />
          </div>
        </Link>

        {/* ハンバーガーメニューボタン（モバイル用） */}
        <button
          type="button"
          className="text-ink/70 hover:text-ink lg:hidden dark:text-mist/70 dark:hover:text-mist"
          onClick={toggleMenu}
          aria-label="メニューを開閉"
          aria-expanded={isMenuOpen}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
            role="img"
          >
            <title>メニューアイコン</title>
            {isMenuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* デスクトップ用ナビゲーション */}
        <nav className="hidden lg:block">
          <ul className="flex items-center space-x-8 text-[15px]">
            {navItems.map((item) => (
              <li key={item.label}>
                {"href" in item ? (
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.anchor)}
                    className={linkClass}
                  >
                    {item.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* モバイル用ナビゲーション */}
        {isMenuOpen && (
          <nav className="absolute left-0 right-0 top-full mt-2 rounded-3xl bg-white/95 py-4 shadow-lg ring-1 ring-ink/10 backdrop-blur-md lg:hidden dark:bg-ink/95 dark:ring-mist/10">
            <ul className="flex flex-col space-y-2 px-6">
              {navItems.map((item) => (
                <li key={item.label}>
                  {"href" in item ? (
                    <Link
                      href={item.href}
                      className={`block w-full py-2 text-left ${linkClass}`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.anchor)}
                      className={`block w-full py-2 text-left ${linkClass}`}
                    >
                      {item.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
};
