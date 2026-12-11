import type { Metadata } from "next";
import Image from "next/image";
import EditorialHero from "@/components/ui/EditorialHero";
import { pageMetadata } from "@/lib/seo";

const shopUrl = "https://www.customclubs.se/";
const fittingUrl = "https://www.customclubs.se/info/boka-custom-fitting/";

export const metadata: Metadata = pageMetadata({
  title: "CustomClubs – Custom Fitting",
  description: "Custom fitting och golfbutik hos USE Golf i Nya Hovås. Ett av Europas bredaste fittingutbud med fri loft- och lie-justering i två år.",
  path: "/customclubs",
});

export default function CustomClubsPage() {
  return (
    <>
      <EditorialHero
        label="CustomClubs · Nya Hovås"
        title="Custom fitting & golfbutik."
        description="Vägg i vägg med våra simulatorer hittar du CustomClubs. Här kan du prova ut klubbor för just din sving och hitta kläder, skor och utrustning till nästa runda."
        image="/images/cc-5.jpeg"
        imageAlt="CustomClubs fittingstudio med utslagsmatta och klubbskaft längs väggen"
      >
        <a
          href={shopUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-sweep inline-flex min-h-14 items-center justify-center bg-[var(--brand-primary)] px-7 text-sm text-[var(--foreground)] transition-colors"
        >
          Besök CustomClubs
        </a>
        <a
          href={fittingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-sweep inline-flex min-h-14 items-center justify-center border border-white/60 px-7 text-sm transition-colors"
        >
          Boka custom fitting
        </a>
      </EditorialHero>

      <section aria-labelledby="butik-heading" className="mx-auto grid max-w-screen-2xl items-center gap-12 px-6 py-20 sm:px-10 md:grid-cols-2 lg:gap-20 lg:px-16 lg:py-28">
        <div data-reveal>
          <h2 id="butik-heading" className="text-balance text-4xl font-normal leading-[1.1] tracking-[-.035em] md:text-5xl">
            Golfbutiken i Nya Hovås.
          </h2>
          <div className="mt-7 max-w-lg space-y-5 text-base leading-relaxed text-[var(--foreground)]/75">
            <p>I butiken finns golfkläder, skor och utrustning från bland andra Malbon, Local Rule, G/Fore, Peter Millar, Goatlane och FootJoy.</p>
            <p>Sortimentet fylls löpande på med nya kollektioner och produkter i begränsad upplaga. Letar du efter något särskilt? Fråga teamet i butiken så hjälper de dig att hitta det.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div data-reveal="image" className="relative col-span-2 aspect-[2/1] overflow-hidden">
            <Image src="/images/cc-3.jpeg" alt="Golfbagar, kläder och skor i CustomClubs butik" fill sizes="(min-width: 1536px) 664px, (min-width: 768px) 45vw, 100vw" className="object-cover" />
          </div>
          <div data-reveal="image" className="relative aspect-[3/2] overflow-hidden">
            <Image src="/images/cc-1.jpeg" alt="Golfkläder och accessoarer på butikens visningsbord" fill sizes="(min-width: 1536px) 326px, (min-width: 768px) 22vw, 50vw" className="object-cover" />
          </div>
          <div data-reveal="image" className="relative aspect-[3/2] overflow-hidden">
            <Image src="/images/cc-2.jpeg" alt="En besökare tittar på golfskor i butiken" fill sizes="(min-width: 1536px) 326px, (min-width: 768px) 22vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section aria-labelledby="fitting-heading" className="bg-[var(--brand-olive-900)] text-[var(--brand-primary)]">
        <div className="mx-auto grid max-w-screen-2xl items-center gap-12 px-6 py-20 sm:px-10 md:grid-cols-2 lg:gap-20 lg:px-16 lg:py-28">
          <div data-reveal className="md:col-start-2 md:row-start-1">
            <h2 id="fitting-heading" className="max-w-lg text-balance text-4xl font-normal leading-[1.1] tracking-[-.035em] md:text-5xl">
              Klubbor utprovade för din sving.
            </h2>
            <div className="mt-7 max-w-lg space-y-5 text-base leading-relaxed text-white/85">
              <p>Vid en custom fitting anpassar CustomClubs utrustningen efter din sving, fysik och spelstil. Du får testa olika kombinationer av klubbhuvuden och skaft ur ett av Europas bredaste utbud.</p>
              <p>Även efter utprovningen kan du få hjälp att justera klubborna. Fri loft- och lie-justering ingår i upp till två år.</p>
            </div>
            <a
              href={fittingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-sweep mt-8 inline-flex min-h-14 items-center justify-center bg-[var(--brand-primary)] px-7 text-sm text-[var(--foreground)] transition-colors"
            >
              Boka custom fitting
            </a>
          </div>
          <div data-reveal="image" className="relative aspect-[4/3] overflow-hidden md:col-start-1 md:row-start-1">
            <Image src="/images/cc-4.jpeg" alt="En golfklubba granskas i CustomClubs fittingstudio" fill sizes="(min-width: 1536px) 664px, (min-width: 768px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
    </>
  );
}
