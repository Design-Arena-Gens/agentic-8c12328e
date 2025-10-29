"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Timer, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BRAND, MENU, type MenuItem } from "@/lib/config";
import { cn, formatWhatsAppLink } from "@/lib/utils";

type CartItem = {
  item: MenuItem;
  quantity: number;
  variant?: string | null;
  addOns?: string[];
};

const flattenMenu = Object.values(MENU).flat();

export default function MenuPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(Object.keys(MENU)[0]);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    const scopedItems = query
      ? flattenMenu.filter(
          (item) =>
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
        )
      : MENU[selectedCategory];
    return scopedItems ?? [];
  }, [search, selectedCategory]);

  const handleQuickAdd = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: Math.min(entry.quantity + 1, 10) }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const totalItems = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div className="space-y-10 pb-10">
      <header className="flex flex-col gap-4 rounded-[28px] bg-white/80 p-6 shadow-[0_18px_40px_rgba(31,23,14,0.12)] sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-[var(--color-neutral)]">{BRAND.menuLabel}</h1>
          <p className="text-sm text-[var(--color-neutral)]/70">
            Search, tap, and send your order for a punctual pickup.
          </p>
        </div>
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-neutral)]/40" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search dishes, ingredients, or vibes"
            className="w-full rounded-2xl border border-white/60 bg-white/90 py-3 pl-12 pr-4 text-sm text-[var(--color-neutral)] shadow-inner outline-none transition focus:border-[var(--color-primary)]/30"
          />
        </div>
      </header>

      {!search && (
        <nav className="flex overflow-x-auto rounded-[24px] bg-white/60 p-1 text-sm text-[var(--color-neutral)]/70 shadow-inner">
          {Object.keys(MENU).map((category) => {
            const active = category === selectedCategory;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "card-lift mr-2 whitespace-nowrap rounded-2xl px-4 py-2 transition",
                  active
                    ? "bg-[var(--color-primary)] text-white shadow-[0_8px_20px_rgba(107,78,255,0.2)]"
                    : "bg-transparent"
                )}
              >
                {category}
              </button>
            );
          })}
        </nav>
      )}

      <section className="grid gap-4 sm:grid-cols-2">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="group flex items-start gap-4 rounded-[26px] border border-white/60 bg-white/75 p-4 shadow-sm transition hover:border-[var(--color-primary)]/20 hover:shadow-lg"
          >
            <button
              className="relative h-28 w-28 overflow-hidden rounded-3xl"
              onClick={() => setSelectedItem(item)}
              aria-label={`View ${item.name}`}
            >
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="112px"
              />
            </button>
            <div className="flex-1 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-[var(--color-neutral)]">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[var(--color-neutral)]/70 [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden">
                    {item.description}
                  </p>
                </div>
                <span className="rounded-full bg-[var(--color-primary)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
                  {item.price}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[var(--color-neutral)]/60">
                <Timer className="h-4 w-4" />
                {item.prepTime}
                {item.spiceLevel && (
                  <span className="rounded-full bg-[var(--color-accent-2)]/40 px-2 py-1 font-semibold uppercase tracking-wide text-[var(--color-neutral)]/80">
                    {item.spiceLevel}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <Button size="compact" onClick={() => handleQuickAdd(item)}>
                  Quick add
                </Button>
                <button
                  className="text-sm font-medium text-[var(--color-neutral)]/70 underline-offset-4 hover:text-[var(--color-primary)] hover:underline"
                  onClick={() => setSelectedItem(item)}
                >
                  Details
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {totalItems > 0 && (
        <motion.div
          className="fixed bottom-24 left-1/2 z-40 w-[min(420px,92%)] -translate-x-1/2 rounded-3xl bg-[var(--color-primary)] text-white shadow-[0_22px_50px_rgba(107,78,255,0.35)]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between gap-4 px-5 py-4 text-sm">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-white/80">
                Order tray
              </p>
              <p className="text-base font-semibold">
                {totalItems} item{totalItems > 1 ? "s" : ""} ready to send
              </p>
            </div>
            <Button
              asChild
              size="compact"
              variant="secondary"
              className="bg-white text-[var(--color-primary)]"
            >
              <a href={formatWhatsAppLink(BRAND.ownerPhone, buildOrderMessage(cart))}>Send</a>
            </Button>
          </div>
        </motion.div>
      )}

      <ItemDrawer
        key={selectedItem?.id ?? "drawer"}
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAdd={handleQuickAdd}
      />
    </div>
  );
}

const buildOrderMessage = (items: CartItem[]) => {
  const lines = [
    `Hola ${BRAND.businessName}! I'd love to order:`,
    ...items.map((entry) => {
      const extras = [
        entry.variant ? `variant: ${entry.variant}` : null,
        entry.addOns && entry.addOns.length ? `add-ons: ${entry.addOns.join(", ")}` : null,
      ]
        .filter(Boolean)
        .join(" · ");
      return `• ${entry.quantity} × ${entry.item.name} (${entry.item.price})${extras ? ` — ${extras}` : ""}`;
    }),
    "Gracias!",
  ];
  return lines.join("\n");
};

const ItemDrawer = ({
  item,
  onClose,
  onAdd,
}: {
  item: MenuItem | null;
  onClose: () => void;
  onAdd: (item: MenuItem) => void;
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [addons, setAddons] = useState<string[]>([]);

  const reset = () => {
    setQuantity(1);
    setSelectedVariant(null);
    setAddons([]);
  };

  if (!item) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={item.id}
        className="fixed inset-0 z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <button
          className="absolute inset-0 bg-black/30"
          onClick={() => {
            reset();
            onClose();
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-[36px] bg-white p-6 shadow-2xl"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", stiffness: 240, damping: 26 }}
        >
          <header className="mb-4 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-[var(--color-neutral)]">
                {item.name}
              </h2>
              <p className="text-sm text-[var(--color-neutral)]/70">{item.description}</p>
            </div>
            <button
              className="rounded-full bg-[var(--color-neutral)]/6 p-2"
              onClick={() => {
                reset();
                onClose();
              }}
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="relative mb-4 h-48 overflow-hidden rounded-[28px]">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
              sizes="(min-width: 640px) 40vw, 100vw"
            />
          </div>

          <div className="space-y-4 text-sm text-[var(--color-neutral)]/80">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-[var(--color-neutral)]/60">
              <Timer className="h-4 w-4" />
              {item.prepTime} prep
            </div>
            {item.variants && (
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-neutral)]/60">
                  Select size
                </p>
                <div className="flex gap-3">
                  {item.variants.map((variant) => {
                    const active = selectedVariant === variant;
                    return (
                      <button
                        key={variant}
                        onClick={() => setSelectedVariant(variant)}
                        className={cn(
                          "rounded-2xl border px-4 py-2 text-sm font-semibold transition",
                          active
                            ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                            : "border-white/60"
                        )}
                      >
                        {variant}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {item.addOns && (
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-neutral)]/60">
                  Add-ons
                </p>
                <div className="grid gap-2">
                  {item.addOns.map((extra) => {
                    const active = addons.includes(extra.label);
                    return (
                      <button
                        key={extra.label}
                        onClick={() =>
                          setAddons((prev) =>
                            active
                              ? prev.filter((addon) => addon !== extra.label)
                              : [...prev, extra.label]
                          )
                        }
                        className={cn(
                          "flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition",
                          active
                            ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5"
                            : "border-white/60"
                        )}
                      >
                        <span>{extra.label}</span>
                        <span className="text-xs text-[var(--color-neutral)]/60">{extra.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between rounded-[26px] bg-white/70 p-4">
              <div className="flex items-center gap-3">
                <button
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-neutral)]/8 text-lg"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                >
                  -
                </button>
                <span className="text-base font-semibold">{quantity}</span>
                <button
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-neutral)]/8 text-lg"
                  onClick={() => setQuantity((prev) => Math.min(10, prev + 1))}
                >
                  +
                </button>
              </div>
              <Button
                onClick={() => {
                  Array.from({ length: quantity }).forEach(() => onAdd(item));
                  const message = buildOrderMessage(
                    [{ item, quantity }] as CartItem[]
                  );
                  window.open(formatWhatsAppLink(BRAND.ownerPhone, message), "_blank");
                  reset();
                  onClose();
                }}
              >
                Add & send
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
