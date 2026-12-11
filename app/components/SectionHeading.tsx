interface SectionHeadingProps {
  /** 英字ラベル（例: "WORKS"） */
  eyebrow: string;
  title: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export const SectionHeading = ({
  eyebrow,
  title,
  align = "center",
  className = "",
}: SectionHeadingProps) => {
  const alignClass =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`mb-12 flex flex-col gap-3 ${alignClass} ${className}`}>
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-sea-deep dark:text-sea">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-black leading-snug text-ink md:text-4xl dark:text-mist">
        {title}
      </h2>
    </div>
  );
};
