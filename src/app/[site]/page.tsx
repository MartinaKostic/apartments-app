import { notFound } from "next/navigation";
import { isSiteKey, SITES } from "@/config/sites";

interface HomePageProps {
  params: Promise<{ site: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { site } = await params;
  if (!isSiteKey(site)) notFound();
  const config = SITES[site];

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-5 bg-brand-soft px-6 text-center">
      <span className="rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-brand-dark">
        {config.location}
      </span>
      <h1 className="text-4xl font-bold tracking-tight text-brand-dark sm:text-6xl">
        {config.name}
      </h1>
      <p className="max-w-xl text-lg text-brand sm:text-xl">{config.tagline}</p>
      <p className="mt-8 text-sm text-foreground/50">
        🚧 Stranica u izradi — multi-site temelj radi!
      </p>
    </main>
  );
}
