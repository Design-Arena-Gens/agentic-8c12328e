import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { BRAND, SPECIALS } from "@/lib/config";
import { formatWhatsAppLink } from "@/lib/utils";

const whatsappOrderLink = formatWhatsAppLink(
  BRAND.ownerPhone,
  `Hola ${BRAND.businessName}! I'd love to place an order for pickup.`
);

const whatsappBookingLink = formatWhatsAppLink(
  BRAND.ownerPhone,
  `Hola ${BRAND.businessName}! I'd love to book a table for today.`
);

export default function Home() {
  return (
    <div className="space-y-16 pb-12">
      <section className="relative overflow-hidden rounded-[36px] bg-white/80 shadow-[0_36px_80px_rgba(32,23,16,0.16)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(127,209,200,0.24),transparent_66%),radial-gradient(circle_at_80%_20%,rgba(107,78,255,0.18),transparent_62%)]" />
        <div className="relative flex flex-col gap-10 p-8 sm:flex-row sm:p-12">
          <div className="flex-1 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-neutral)]/80">
              <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" />
              {BRAND.businessType}
            </span>
            <h1 className="text-3xl font-semibold leading-tight text-[var(--color-neutral)] sm:text-4xl">
              {BRAND.headline}
            </h1>
            <p className="max-w-xl text-base text-[var(--color-neutral)]/80">
              {BRAND.summary}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild className="w-full sm:w-auto">
                <Link href="/book">Book Now</Link>
              </Button>
              <Button asChild variant="secondary" className="w-full sm:w-auto">
                <Link href="/menu">Order Pickup</Link>
              </Button>
            </div>
            <div className="flex items-center gap-4 text-sm text-[var(--color-neutral)]/70">
              <a
                href={whatsappBookingLink}
                target="_blank"
                rel="noreferrer"
                className="underline-offset-4 hover:text-[var(--color-primary)] hover:underline"
              >
                Chat to reserve via WhatsApp
              </a>
              <span className="hidden h-1 w-1 rounded-full bg-[var(--color-neutral)]/40 sm:block" />
              <Link href="/gallery" className="hidden text-[var(--color-neutral)]/70 underline-offset-4 hover:text-[var(--color-primary)] hover:underline sm:inline">
                Explore the space
              </Link>
            </div>
          </div>
          <div className="relative flex-1 overflow-hidden rounded-[30px] border border-white/50">
            <Image
              src={BRAND.heroImage}
              alt={`${BRAND.businessName} interior`}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/80 p-4 text-xs font-medium text-[var(--color-neutral)] shadow-lg">
              <div className="flex items-center justify-between">
                <span>{BRAND.location}</span>
                <span>Open today • 08:00 – 23:00</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-[var(--color-neutral)]">Today&apos;s curated experiences</h2>
            <p className="text-sm text-[var(--color-neutral)]/70">
              Seasonal signatures crafted for Palma&apos;s golden hours.
            </p>
          </div>
          <Button asChild variant="ghost" className="self-start px-4">
            <Link href="/menu">View full {BRAND.menuLabel}</Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {SPECIALS.map((special) => (
            <article
              key={special.title}
              className="card-lift group relative overflow-hidden rounded-[28px] border border-white/60 bg-white/75 p-4 shadow-sm hover:border-white"
            >
              <div className="relative h-40 overflow-hidden rounded-2xl">
                <Image
                  src={special.image}
                  alt={special.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 640px) 33vw, 100vw"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[var(--color-accent-2)]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-neutral)]">
                  {special.tag}
                </span>
              </div>
              <div className="mt-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-[var(--color-neutral)]">
                    {special.title}
                  </h3>
                  <span className="rounded-full bg-[var(--color-primary)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
                    {special.price}
                  </span>
                </div>
                <p className="text-sm text-[var(--color-neutral)]/70">
                  {special.description}
                </p>
                <Button variant="secondary" size="compact" className="w-full" asChild>
                  <a href={whatsappOrderLink} target="_blank" rel="noreferrer">
                    Add for pickup
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-[32px] bg-white/85 p-6 shadow-[0_18px_40px_rgba(31,23,14,0.1)] sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-[var(--color-neutral)]">
              Your table, your moment
            </h3>
            <p className="text-sm text-[var(--color-neutral)]/70">
              Glide into Palma&apos;s most loved dining room with a booking in seconds.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild className="w-full sm:w-auto">
              <Link href="/book">Reserve a table</Link>
            </Button>
            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <a href={whatsappBookingLink} target="_blank" rel="noreferrer">
                WhatsApp concierge
              </a>
            </Button>
          </div>
        </div>
      </section>

      <footer className="flex flex-col items-center justify-between gap-4 rounded-[28px] bg-white/70 px-6 py-5 text-sm text-[var(--color-neutral)]/70 shadow-inner sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-4">
          <span className="font-semibold text-[var(--color-neutral)]">{BRAND.businessName}</span>
          <span>{BRAND.address}</span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={whatsappOrderLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[var(--color-primary)]/10 px-4 py-2 text-sm font-semibold text-[var(--color-primary)]"
          >
            WhatsApp Orders
          </a>
          <a href={`tel:${BRAND.ownerPhone}`} className="hover:text-[var(--color-primary)]">
            {BRAND.ownerPhone}
          </a>
        </div>
      </footer>
    </div>
  );
}
