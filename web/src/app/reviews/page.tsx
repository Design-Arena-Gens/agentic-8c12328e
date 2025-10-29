"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BRAND, REVIEWS } from "@/lib/config";
import { cn } from "@/lib/utils";

type Review = (typeof REVIEWS)[number] & { photo?: string; status?: "published" | "hidden" };

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>(
    REVIEWS.map((review) => ({ ...review, status: "published" }))
  );
  const [form, setForm] = useState({ name: "", text: "", rating: 5, photo: null as File | null });
  const [moderateHidden, setModerateHidden] = useState(false);

  const summary = useMemo(() => {
    const published = reviews.filter((review) => review.status !== "hidden");
    const score =
      published.reduce((acc, curr) => acc + curr.rating, 0) /
      Math.max(published.length, 1);
    return {
      average: score,
      count: published.length,
    };
  }, [reviews]);

  const displayedReviews = moderateHidden
    ? reviews
    : reviews.filter((review) => review.status !== "hidden");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const id = crypto.randomUUID().slice(0, 8);
    const photoUrl = form.photo ? URL.createObjectURL(form.photo) : undefined;
    setReviews((prev) => [
      {
        id,
        name: form.name || "Guest",
        rating: form.rating,
        date: "Just now",
        content: form.text,
        photo: photoUrl,
        status: "published",
      },
      ...prev,
    ]);
    setForm({ name: "", text: "", rating: 5, photo: null });
  };

  const toggleVisibility = (id: string) => {
    setReviews((prev) =>
      prev.map((review) =>
        review.id === id
          ? {
              ...review,
              status: review.status === "hidden" ? "published" : "hidden",
            }
          : review
      )
    );
  };

  return (
    <div className="space-y-10 pb-10">
      <section className="rounded-[30px] bg-white/85 p-6 shadow-[0_18px_40px_rgba(31,23,14,0.12)] sm:flex sm:items-center sm:justify-between sm:p-10">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-primary)]">
            Reviews
          </p>
          <h1 className="text-3xl font-semibold text-[var(--color-neutral)]">
            Guests adore {BRAND.businessName}
          </h1>
          <p className="text-sm text-[var(--color-neutral)]/70">
            Share your table story after you dine. We moderate swiftly to keep things kind.
          </p>
        </div>
        <div className="rounded-[28px] bg-[var(--color-primary)]/10 px-6 py-5 text-center text-[var(--color-neutral)]">
          <div className="flex items-center justify-center gap-1 text-3xl font-semibold">
            {summary.average.toFixed(1)}
            <Star className="h-6 w-6 fill-current text-[var(--color-primary)]" />
          </div>
          <p className="text-xs uppercase tracking-[0.26em] text-[var(--color-neutral)]/60">
            {summary.count} glowing voices
          </p>
        </div>
      </section>

      <ReviewForm
        form={form}
        onChange={setForm}
        onSubmit={handleSubmit}
      />

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[var(--color-neutral)]">Latest notes</h2>
        <label className="flex items-center gap-2 text-xs text-[var(--color-neutral)]/60">
          <input
            type="checkbox"
            checked={moderateHidden}
            onChange={(event) => setModerateHidden(event.target.checked)}
          />
          Show moderated
        </label>
      </div>

      <div className="grid gap-4">
        {displayedReviews.map((review) => (
          <article
            key={review.id}
            className={cn(
              "rounded-[26px] border border-white/60 bg-white/75 p-5 shadow-sm transition",
              review.status === "hidden" && "opacity-60 grayscale"
            )}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-[var(--color-neutral)]">
                  {review.name}
                </h3>
                <p className="text-xs text-[var(--color-neutral)]/60">{review.date}</p>
              </div>
              <div className="flex items-center gap-1 text-[var(--color-primary)]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={cn(
                      "h-4 w-4",
                      idx < review.rating && "fill-current"
                    )}
                  />
                ))}
              </div>
            </div>
            <p className="mt-3 text-sm text-[var(--color-neutral)]/70">{review.content}</p>
            {review.photo && (
              <div className="mt-3 overflow-hidden rounded-2xl">
                <Image
                  src={review.photo}
                  alt={`guest photo ${review.id}`}
                  width={600}
                  height={400}
                  className="h-auto w-full object-cover"
                />
              </div>
            )}
            <div className="mt-4 flex flex-col gap-2 text-xs text-[var(--color-neutral)]/60 sm:flex-row sm:items-center sm:justify-between">
              <span>Booking guests can share follow-ups via WhatsApp.</span>
              <button
                className="text-sm font-semibold text-[var(--color-primary)] underline-offset-4 hover:underline"
                onClick={() => toggleVisibility(review.id)}
              >
                {review.status === "hidden" ? "Publish" : "Hide"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

const ReviewForm = ({
  form,
  onChange,
  onSubmit,
}: {
  form: { name: string; text: string; rating: number; photo: File | null };
  onChange: (next: { name: string; text: string; rating: number; photo: File | null }) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[28px] bg-white/80 p-6 shadow-[0_18px_40px_rgba(31,23,14,0.12)] sm:p-8"
    >
      <h2 className="text-lg font-semibold text-[var(--color-neutral)]">
        Share a review
      </h2>
      <p className="text-sm text-[var(--color-neutral)]/60">
        After your visit, capture the mood in a few warm words. Optional photo welcome.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm">
          <span className="text-xs uppercase tracking-[0.22em] text-[var(--color-neutral)]/60">
            Name
          </span>
          <input
            value={form.name}
            onChange={(event) => onChange({ ...form, name: event.target.value })}
            className="w-full rounded-2xl border border-white/60 bg-white/90 px-4 py-3 text-sm text-[var(--color-neutral)] shadow-inner outline-none"
            placeholder="Your name"
          />
        </label>
        <label className="space-y-2 text-sm">
          <span className="text-xs uppercase tracking-[0.22em] text-[var(--color-neutral)]/60">
            Rating
          </span>
          <div className="flex gap-2">
            {Array.from({ length: 5 }).map((_, idx) => {
              const value = idx + 1;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => onChange({ ...form, rating: value })}
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-2xl border",
                    form.rating >= value
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                      : "border-white/60 text-[var(--color-neutral)]/50"
                  )}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </label>
      </div>

      <label className="mt-4 block space-y-2 text-sm">
        <span className="text-xs uppercase tracking-[0.22em] text-[var(--color-neutral)]/60">
          Story
        </span>
        <textarea
          value={form.text}
          onChange={(event) => onChange({ ...form, text: event.target.value })}
          className="w-full rounded-3xl border border-white/60 bg-white/90 px-4 py-3 text-sm text-[var(--color-neutral)] shadow-inner outline-none"
          placeholder="Tell us about the flavors, the lighting, the company..."
          rows={4}
          required
        />
      </label>

      <label className="mt-4 flex h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-[24px] border border-dashed border-[var(--color-primary)]/40 bg-[var(--color-primary)]/5 text-xs uppercase tracking-[0.22em] text-[var(--color-neutral)]/60">
        <input
          type="file"
          accept="image/*"
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            onChange({ ...form, photo: file });
          }}
        />
        {form.photo ? "Photo ready" : "Add optional photo"}
      </label>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button type="submit" className="w-full sm:w-auto">
          Submit review
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="w-full sm:w-auto"
          onClick={() => onChange({ name: "", text: "", rating: 5, photo: null })}
        >
          Reset
        </Button>
      </div>
    </form>
  );
};
