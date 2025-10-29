"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { GALLERY } from "@/lib/config";

export default function GalleryPage() {
  const [index, setIndex] = useState<number | null>(null);

  const open = (idx: number) => {
    setIndex(idx);
  };

  const close = () => setIndex(null);

  const next = () => {
    if (index === null) return;
    setIndex((prev) => ((prev ?? 0) + 1) % GALLERY.length);
  };

  const prev = () => {
    if (index === null) return;
    setIndex((prev) => (prev === null ? 0 : (prev - 1 + GALLERY.length) % GALLERY.length));
  };

  return (
    <div className="space-y-6 pb-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-[var(--color-neutral)]">Gallery</h1>
        <p className="text-sm text-[var(--color-neutral)]/70">
          Moments from the kitchen, the terrace, and our luminous dining room.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {GALLERY.map((photo, idx) => (
          <button
            key={photo.id}
            onClick={() => open(idx)}
            className="relative aspect-[4/5] overflow-hidden rounded-[26px] border border-white/60 bg-white/70"
          >
            <Image
              src={photo.image}
              alt={photo.alt}
              fill
              className="object-cover transition duration-500 hover:scale-105"
              loading="lazy"
              sizes="(min-width: 640px) 30vw, 50vw"
            />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            className="fixed inset-0 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button className="absolute inset-0 bg-black/50" onClick={close} />
            <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 flex-col items-center gap-4 sm:inset-x-16">
              <motion.div
                key={GALLERY[index].id}
                className="relative aspect-[4/5] w-full max-w-2xl overflow-hidden rounded-[32px] bg-black"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                <Image
                  src={GALLERY[index].image}
                  alt={GALLERY[index].alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  priority
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-sm text-white">
                  {GALLERY[index].alt}
                </div>
              </motion.div>
              <div className="flex items-center gap-3 text-sm text-white">
                <button
                  onClick={prev}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur"
                  aria-label="Previous"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span>
                  {index + 1} / {GALLERY.length}
                </span>
                <button
                  onClick={next}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur"
                  aria-label="Next"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <button
                onClick={close}
                className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
