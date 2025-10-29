"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, CheckCircle, Clock, MapPin, UsersRound, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BRAND, BOOKING_SERVICES } from "@/lib/config";
import { cn, createCalendarLink, formatWhatsAppLink } from "@/lib/utils";

type BookingPayload = {
  id: string;
  name: string;
  contact: string;
  serviceId: string;
  date: string;
  time: string;
  partySize: number;
  seating: "indoor" | "outdoor";
  notes?: string;
  createdAt: string;
};

type BookingFormState = {
  name: string;
  contact: string;
  serviceId: string;
  date: string;
  time: string;
  partySize: number;
  seating: "indoor" | "outdoor";
  notes: string;
};

const initialForm: BookingFormState = {
  name: "",
  contact: "",
  serviceId: BOOKING_SERVICES[0]?.id ?? "",
  date: new Date().toISOString().split("T")[0],
  time: "19:00",
  partySize: 2,
  seating: "indoor",
  notes: "",
};

const TIMESLOTS = [
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
];

export default function BookPage() {
  const [form, setForm] = useState<BookingFormState>(initialForm);
  const [bookings, setBookings] = useLocalBookings();
  const [pendingBooking, setPendingBooking] = useState<BookingPayload | null>(null);
  const [editingBooking, setEditingBooking] = useState<BookingPayload | null>(null);

  const availability = useMemo(() => generateAvailability(bookings, form.date), [bookings, form.date]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const booking: BookingPayload = {
      id: crypto.randomUUID().slice(0, 8).toUpperCase(),
      name: form.name,
      contact: form.contact,
      serviceId: form.serviceId,
      date: form.date,
      time: form.time,
      partySize: form.partySize,
      seating: form.seating,
      notes: form.notes?.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [...prev, booking]);
    setPendingBooking(booking);
    setForm(initialForm);
  };

  const handleCancel = (id: string) => {
    setBookings((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleReschedule = (booking: BookingPayload) => {
    setEditingBooking(booking);
    setForm({
      name: booking.name,
      contact: booking.contact,
      serviceId: booking.serviceId,
      date: booking.date,
      time: booking.time,
      partySize: booking.partySize,
      seating: booking.seating,
      notes: booking.notes ?? "",
    });
  };

  const confirmReschedule = () => {
    if (!editingBooking) return;
    const updated: BookingPayload = {
      ...editingBooking,
      ...form,
      id: editingBooking.id,
    };
    setBookings((prev) => prev.map((entry) => (entry.id === editingBooking.id ? updated : entry)));
    setEditingBooking(null);
    setPendingBooking(updated);
    setForm(initialForm);
  };

  const selectedService = BOOKING_SERVICES.find((service) => service.id === form.serviceId);

  const whatsappLink = formatWhatsAppLink(
    BRAND.ownerPhone,
    buildWhatsappMessage({
      ...form,
      serviceName: selectedService?.name ?? "",
    })
  );

  return (
    <div className="space-y-12 pb-10">
      <section className="rounded-[32px] bg-white/85 p-6 shadow-[0_18px_40px_rgba(31,23,14,0.12)] sm:p-10">
        <header className="mb-6 flex flex-col gap-2">
          <h1 className="text-2xl font-semibold text-[var(--color-neutral)]">Book your table</h1>
          <p className="text-sm text-[var(--color-neutral)]/70">
            Warm, attentive service matched with handcrafted cuisine. Tap a time to reserve.
          </p>
        </header>

        <form onSubmit={editingBooking ? confirmReschedule : handleSubmit} className="grid gap-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" required>
              <input
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                className="w-full rounded-2xl border border-white/60 bg-white/90 px-4 py-3 text-sm text-[var(--color-neutral)] shadow-inner outline-none transition focus:border-[var(--color-primary)]/30"
                placeholder="Your full name"
                required
              />
            </Field>
            <Field label="Contact" description="Email or WhatsApp" required>
              <input
                value={form.contact}
                onChange={(event) => setForm((prev) => ({ ...prev, contact: event.target.value }))}
                className="w-full rounded-2xl border border-white/60 bg-white/90 px-4 py-3 text-sm text-[var(--color-neutral)] shadow-inner outline-none transition focus:border-[var(--color-primary)]/30"
                placeholder="hola@email.com"
                required
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Experience">
              <div className="grid gap-2">
                {BOOKING_SERVICES.map((service) => {
                  const active = form.serviceId === service.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, serviceId: service.id }))}
                      className={cn(
                        "flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition",
                        active
                          ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5"
                          : "border-white/60 bg-white/80"
                      )}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[var(--color-neutral)]">{service.name}</p>
                        <p className="text-xs text-[var(--color-neutral)]/60">{service.description}</p>
                      </div>
                      <span className="rounded-full bg-[var(--color-accent-2)]/30 px-3 py-1 text-xs font-semibold text-[var(--color-neutral)]/70">
                        {service.duration}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Field>

            <Field label="Date">
              <input
                type="date"
                value={form.date}
                min={new Date().toISOString().split("T")[0]}
                onChange={(event) => setForm((prev) => ({ ...prev, date: event.target.value }))}
                className="w-full rounded-2xl border border-white/60 bg-white/90 px-4 py-3 text-sm text-[var(--color-neutral)] shadow-inner outline-none transition focus:border-[var(--color-primary)]/30"
              />
              <div className="mt-2 flex items-center gap-2 text-xs text-[var(--color-neutral)]/60">
                <CalendarDays className="h-4 w-4" />
                Availability refreshed daily at 08:00.
              </div>
            </Field>

            <Field label="Party">
              <div className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/90 px-4 py-3 shadow-inner">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-full bg-[var(--color-neutral)]/4"
                  onClick={() => setForm((prev) => ({ ...prev, partySize: Math.max(1, prev.partySize - 1) }))}
                >
                  -
                </Button>
                <span className="text-base font-semibold text-[var(--color-neutral)]">
                  {form.partySize}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-full bg-[var(--color-neutral)]/4"
                  onClick={() => setForm((prev) => ({ ...prev, partySize: Math.min(10, prev.partySize + 1) }))}
                >
                  +
                </Button>
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs text-[var(--color-neutral)]/60">
                <UsersRound className="h-4 w-4" />
                For groups of 10+, contact our concierge directly.
              </div>
            </Field>
          </div>

          <Field label="Preferred setting">
            <div className="flex gap-3">
              {["indoor", "outdoor"].map((option) => {
                const active = form.seating === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, seating: option as "indoor" | "outdoor" }))}
                    className={cn(
                      "rounded-2xl border px-4 py-2 text-sm font-semibold capitalize transition",
                      active
                        ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                        : "border-white/60"
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </Field>

          <Field label="Notes" description="Allergies, celebrations, little requests">
            <textarea
              value={form.notes}
              onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
              rows={4}
              className="w-full rounded-3xl border border-white/60 bg-white/90 px-4 py-3 text-sm text-[var(--color-neutral)] shadow-inner outline-none transition focus:border-[var(--color-primary)]/30"
              placeholder="We&apos;re celebrating..."
            />
          </Field>

          <Field label="Availability">
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              {TIMESLOTS.map((slot) => {
                const status = availability[slot];
                const active = form.time === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={status === "full"}
                    onClick={() => setForm((prev) => ({ ...prev, time: slot }))}
                    className={cn(
                      "rounded-2xl border px-4 py-3 text-sm font-semibold transition",
                      active && "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-primary)]",
                      status === "low" && !active && "border-[var(--color-accent-1)]/70 text-[var(--color-neutral)]",
                      status === "full" && "cursor-not-allowed border-white/40 text-[var(--color-neutral)]/40"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span>{slot}</span>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.26em]">
                        {status === "full" ? "Full" : status === "low" ? "Few" : "Open"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </Field>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit" className="w-full sm:w-auto">
              {editingBooking ? "Confirm new time" : "Book this table"}
            </Button>
            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                Open WhatsApp concierge
              </a>
            </Button>
          </div>
        </form>
      </section>

      <BookingsPanel
        bookings={bookings}
        onCancel={handleCancel}
        onReschedule={handleReschedule}
      />

      <ConfirmationModal booking={pendingBooking} onClose={() => setPendingBooking(null)} />
    </div>
  );
}

const Field = ({
  label,
  description,
  children,
  required,
}: {
  label: string;
  description?: string;
  children: React.ReactNode;
  required?: boolean;
}) => (
  <label className="block space-y-2">
    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[var(--color-neutral)]/60">
      {label}
      {required && <span className="rounded-full bg-[var(--color-primary)]/20 px-2 py-0.5 text-[10px] font-semibold text-[var(--color-primary)]">Required</span>}
    </div>
    {children}
    {description && <p className="text-xs text-[var(--color-neutral)]/60">{description}</p>}
  </label>
);

const useLocalBookings = () => {
  const [bookings, setBookings] = useState<BookingPayload[]>(() => {
    if (typeof window === "undefined") return [];
    const stored = window.localStorage.getItem("aurora-bookings");
    return stored ? (JSON.parse(stored) as BookingPayload[]) : [];
  });

  useEffect(() => {
    window.localStorage.setItem("aurora-bookings", JSON.stringify(bookings));
  }, [bookings]);

  return [bookings, setBookings] as const;
};

const generateAvailability = (bookings: BookingPayload[], date: string) => {
  const map: Record<string, "open" | "low" | "full"> = {};
  TIMESLOTS.forEach((slot) => {
    const demand = bookings.filter((booking) => booking.date === date && booking.time === slot).reduce((acc, curr) => acc + curr.partySize, 0);
    if (demand >= 12) map[slot] = "full";
    else if (demand >= 6) map[slot] = "low";
    else map[slot] = "open";
  });
  return map;
};

const buildWhatsappMessage = (payload: {
  name: string;
  contact: string;
  serviceName: string;
  date: string;
  time: string;
  partySize: number;
  seating: "indoor" | "outdoor";
  notes?: string;
}) => {
  return `Hola ${BRAND.businessName}!\n\nBooking request:\n• Name: ${payload.name}\n• Experience: ${payload.serviceName}\n• Date: ${payload.date}\n• Time: ${payload.time}\n• Guests: ${payload.partySize}\n• Seating: ${payload.seating}\n• Notes: ${payload.notes || "None"}\n\nGracias!`;
};

const BookingsPanel = ({
  bookings,
  onCancel,
  onReschedule,
}: {
  bookings: BookingPayload[];
  onCancel: (id: string) => void;
  onReschedule: (booking: BookingPayload) => void;
}) => {
  if (!bookings.length) {
    return (
      <div className="rounded-[28px] border border-dashed border-[var(--color-primary)]/30 bg-white/60 p-8 text-center text-sm text-[var(--color-neutral)]/60">
        Once you book, your reservations live here for easy changes.
      </div>
    );
  }

  const sorted = [...bookings].sort((a, b) => new Date(a.date + " " + a.time).getTime() - new Date(b.date + " " + b.time).getTime());

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-[var(--color-neutral)]">My bookings</h2>
      <div className="grid gap-4">
        {sorted.map((booking) => {
          const service = BOOKING_SERVICES.find((entry) => entry.id === booking.serviceId);
          const message = buildWhatsappMessage({
            name: booking.name,
            contact: booking.contact,
            serviceName: service?.name ?? "",
            date: booking.date,
            time: booking.time,
            partySize: booking.partySize,
            seating: booking.seating,
            notes: booking.notes,
          });
          const whatsappLink = formatWhatsAppLink(BRAND.ownerPhone, message);
          return (
            <article key={booking.id} className="rounded-[26px] border border-white/60 bg-white/75 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-neutral)]/50">
                    Booking ID {booking.id}
                  </p>
                  <p className="text-base font-semibold text-[var(--color-neutral)]">
                    {service?.name}
                  </p>
                </div>
                <span className="rounded-full bg-[var(--color-accent-2)]/40 px-3 py-1 text-xs font-semibold text-[var(--color-neutral)]/70">
                  {booking.partySize} guests
                </span>
              </div>
              <div className="mt-3 grid gap-2 text-sm text-[var(--color-neutral)]/70 sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {booking.date} at {booking.time}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {booking.seating} lounge
                </div>
              </div>
              {booking.notes && <p className="mt-2 text-sm text-[var(--color-neutral)]/60">“{booking.notes}”</p>}
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Button variant="secondary" asChild className="w-full sm:w-auto">
                  <a href={whatsappLink} target="_blank" rel="noreferrer">
                    Chat on WhatsApp
                  </a>
                </Button>
                <Button variant="ghost" className="w-full sm:w-auto" onClick={() => onReschedule(booking)}>
                  Reschedule
                </Button>
                <Button
                  variant="ghost"
                  className="w-full sm:w-auto text-red-500 hover:text-red-600"
                  onClick={() => onCancel(booking.id)}
                >
                  Cancel
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

const ConfirmationModal = ({
  booking,
  onClose,
}: {
  booking: BookingPayload | null;
  onClose: () => void;
}) => {
  if (!booking) return null;

  const service = BOOKING_SERVICES.find((entry) => entry.id === booking.serviceId);
  const start = new Date(`${booking.date}T${booking.time}:00`);
  const end = new Date(start.getTime() + 90 * 60 * 1000);
  const calendarLink = createCalendarLink({
    title: `${BRAND.businessName} · ${service?.name ?? "Reservation"}`,
    description: booking.notes ?? "Reservation confirmed via Aurora Botanica",
    start,
    end,
    location: BRAND.address,
  });
  const whatsappLink = formatWhatsAppLink(
    BRAND.ownerPhone,
    buildWhatsappMessage({
      name: booking.name,
      contact: booking.contact,
      serviceName: service?.name ?? "",
      date: booking.date,
      time: booking.time,
      partySize: booking.partySize,
      seating: booking.seating,
      notes: booking.notes,
    })
  );

  return (
    <AnimatePresence>
      <motion.div
        key={booking.id}
        className="fixed inset-0 z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <button className="absolute inset-0 bg-black/40" onClick={onClose} />
        <motion.div
          className="absolute inset-x-4 top-1/2 -translate-y-1/2 rounded-[32px] bg-white p-6 shadow-2xl sm:inset-x-auto sm:left-1/2 sm:w-[420px] sm:-translate-x-1/2"
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-primary)]">
                <CheckCircle className="h-4 w-4" />
                Reserved
              </p>
              <h3 className="mt-1 text-xl font-semibold text-[var(--color-neutral)]">
                {service?.name}
              </h3>
              <p className="text-sm text-[var(--color-neutral)]/70">
                Booking ID {booking.id}
              </p>
            </div>
            <button onClick={onClose} className="rounded-full bg-[var(--color-neutral)]/6 p-2">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 space-y-2 rounded-[26px] bg-[var(--color-primary)]/6 p-4 text-sm text-[var(--color-neutral)]">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {booking.date} · {booking.time}
            </div>
            <div className="flex items-center gap-2">
              <UsersRound className="h-4 w-4" />
              {booking.partySize} guests · {booking.seating}
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {BRAND.address}
            </div>
          </div>

          <div className="mt-6 grid gap-3">
            <Button asChild>
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                Share on WhatsApp
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href={calendarLink} download={`booking-${booking.id}.ics`}>
                Add to calendar
              </a>
            </Button>
            <Button asChild variant="ghost">
              <a href="/contact">Open map & directions</a>
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
