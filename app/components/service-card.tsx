import Image from "next/image";

interface ServiceCardProps {
  englishTitle: string;
  japaneseTitle: string;
  description: string;
  imageSrc?: string;
}

export function ServiceCard({
  englishTitle,
  japaneseTitle,
  description,
  imageSrc,
}: ServiceCardProps) {
  return (
    <article className="row-span-4 grid grid-rows-subgrid gap-0 rounded-2xl bg-mist p-6 ring-1 ring-ink/5 dark:bg-pine dark:ring-mist/10">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-sea-deep dark:text-sea">
        {englishTitle}
      </p>
      <h3 className="mt-2 text-xl font-bold text-ink dark:text-mist">
        {japaneseTitle}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/70 dark:text-mist/70">
        {description}
      </p>
      <div className="mx-auto mt-5 aspect-[4/3] w-[72%] overflow-hidden rounded-full bg-white dark:bg-ink">
        {imageSrc ? (
          <div className="relative h-full w-full">
            <Image
              src={imageSrc}
              alt={japaneseTitle}
              fill
              className="object-cover"
            />
          </div>
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-xl italic text-ink/30">image</span>
          </div>
        )}
      </div>
    </article>
  );
}
