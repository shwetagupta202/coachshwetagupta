import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/site/Contact";
import { Header } from "@/components/site/Header";
import { PODCASTS } from "@/components/site/content";

const title = "Podcasts | Shweta Gupta";
const description = "Watch Shweta Gupta’s podcast conversations and featured episodes.";

export const Route = createFileRoute("/podcasts")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PodcastsPage,
});

function PodcastsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="top" className="pt-24">
        <section className="border-b border-border bg-surface/40 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <p className="eyebrow">Podcasts</p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Conversations worth tuning in to</h1>
            <p className="mt-5 max-w-2xl text-muted-foreground">
              Watch Shweta’s podcast episodes below.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2 lg:grid-cols-3">
            {PODCASTS.map((podcast) => (
              <article key={podcast.video} className="panel overflow-hidden p-4">
                <div className="aspect-video overflow-hidden rounded-lg border border-border">
                  <iframe
                    src={podcast.video}
                    title={podcast.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="h-full w-full"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-1 pt-5">
                  <h2 className="font-display text-lg font-semibold">{podcast.title}</h2>
                  <a
                    href={podcast.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-base btn-outline-soft"
                  >
                    Watch on YouTube
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}