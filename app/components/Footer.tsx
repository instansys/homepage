import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink py-10 text-mist/60">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center space-y-5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-sea">
            System × Instantly × Instantiate
          </p>
          <div className="flex space-x-6 text-xs md:text-sm">
            <Link href="/privacy-policy" className="hover:text-mist">
              プライバシーポリシー
            </Link>
            <Link href="/tokushoho" className="hover:text-mist">
              特定商取引法に基づく表記
            </Link>
          </div>
          <p className="text-xs md:text-sm">
            &copy; 2024~ Instansys, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
