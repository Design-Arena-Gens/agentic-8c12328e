import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/config";
import { formatWhatsAppLink } from "@/lib/utils";

const whatsappLink = formatWhatsAppLink(
  BRAND.ownerPhone,
  `Hola ${BRAND.businessName}! I\'d love to chat about a reservation.`
);

export default function ContactPage() {
  return (
    <div className="space-y-8 pb-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-[var(--color-neutral)]">Contact</h1>
        <p className="text-sm text-[var(--color-neutral)]/70">
          Our concierge team replies promptly via WhatsApp, email, or phone.
        </p>
      </header>

      <section className="grid gap-6 rounded-[30px] bg-white/85 p-6 shadow-[0_18px_40px_rgba(31,23,14,0.12)] sm:grid-cols-2 sm:p-10">
        <div className="space-y-5">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-primary)]">Visit</p>
            <h2 className="text-xl font-semibold text-[var(--color-neutral)]">{BRAND.address}</h2>
            <p className="mt-2 text-sm text-[var(--color-neutral)]/70">Palma&apos;s sunniest corner—steps from the cathedral.</p>
          </div>
          <div className="grid gap-2 text-sm text-[var(--color-neutral)]/70">
            <p><span className="font-semibold text-[var(--color-neutral)]">Phone:</span> <a href={`tel:${BRAND.ownerPhone}`} className="hover:text-[var(--color-primary)]">{BRAND.ownerPhone}</a></p>
            <p><span className="font-semibold text-[var(--color-neutral)]">Email:</span> <a href="mailto:reservations@aurorabotanica.es" className="hover:text-[var(--color-primary)]">reservations@aurorabotanica.es</a></p>
            <p><span className="font-semibold text-[var(--color-neutral)]">Hours:</span> Mon–Sun · 08:00 – 23:30</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild className="w-full sm:w-auto">
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
            </Button>
            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <a href="https://maps.app.goo.gl/FakeAurora" target="_blank" rel="noreferrer">
                Open in Maps
              </a>
            </Button>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[28px] border border-white/60">
          <iframe
            src={BRAND.mapEmbed}
            title="Aurora Botanica map"
            loading="lazy"
            className="h-72 w-full rounded-[28px] border-0"
            allowFullScreen
          />
        </div>
      </section>

      <section className="rounded-[28px] border border-white/40 bg-white/70 p-6 text-sm text-[var(--color-neutral)]/70 shadow-inner">
        <h3 className="text-base font-semibold text-[var(--color-neutral)]">Direct WhatsApp</h3>
        <p className="mt-2">
          The floating WhatsApp button follows you on every screen for instant pickup orders, bookings, and updates. We typically reply within five minutes.
        </p>
      </section>
    </div>
  );
}
