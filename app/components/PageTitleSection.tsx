export default function PageTitle({
  title,
  eyebrow,
}: {
  title: string;
  eyebrow?: string;
}) {
  return (
    <section className="flex flex-col items-center gap-3 py-16 md:py-20">
      {eyebrow && (
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-sea-deep dark:text-sea">
          {eyebrow}
        </p>
      )}
      <h1 className="text-4xl font-black text-ink md:text-5xl dark:text-mist">
        {title}
      </h1>
    </section>
  );
}
