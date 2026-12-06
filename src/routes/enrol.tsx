import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/components/site/content";

const title = "Enrol in the Paid Program | Shweta Gupta";
const description =
  "Message Shweta Gupta on WhatsApp to ask about joining the paid program.";

export const Route = createFileRoute("/enrol")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: EnrolPage,
});

function EnrolPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Link to="/" className="font-display text-sm font-semibold text-foreground">
            Shweta Gupta
          </Link>
          <Link to="/" className="text-sm text-muted-foreground transition-colors hover:text-primary">
            Back to website
          </Link>
        </div>
      </header>

      <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-5 py-20">
        <p className="eyebrow">Paid Program</p>
        <h1 className="mt-4 text-4xl font-bold">Enrol to Paid Program</h1>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          Message me on WhatsApp to ask about joining the paid program.
        </p>

        <div className="mt-10">
          <Button asChild className="btn-base btn-cyan">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
              <MessageCircle aria-hidden="true" />
            </a>
          </Button>
        </div>
      </section>
    </main>
  );
}