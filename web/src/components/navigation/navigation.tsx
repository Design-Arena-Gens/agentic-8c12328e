"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, PhoneCall, Sparkles, Star, UtensilsCrossed, Images, CalendarClock } from "lucide-react";

import { BRAND } from "@/lib/config";
import { Button } from "@/components/ui/button";
import { cn, formatWhatsAppLink } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: Sparkles },
  { href: "/menu", label: BRAND.menuLabel, icon: UtensilsCrossed },
  { href: "/book", label: "Book", icon: CalendarClock },
  { href: "/gallery", label: "Gallery", icon: Images },
  { href: "/reviews", label: "Reviews", icon: Star },
  { href: "/contact", label: "Contact", icon: PhoneCall },
];

export const NavigationChrome = () => {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const primaryLinks = useMemo(() => NAV_LINKS.slice(0, 4), []);
  const secondaryLinks = useMemo(() => NAV_LINKS.slice(4), []);

  return (
    <>
      <header className="sticky top-0 z-30 mx-auto w-full max-w-5xl px-4 pt-4 sm:pt-6">
        <div className="glass-surface relative flex items-center justify-between rounded-[28px] px-4 py-3 shadow-lg sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/80 text-[var(--color-primary)] shadow-inner">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-[var(--color-neutral)]/70">
                {BRAND.location}
              </p>
              <p className="text-lg font-semibold text-gradient">
                {BRAND.logoWordmark}
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            {NAV_LINKS.filter((item) => item.href !== "/").map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-2xl px-3 py-2 text-sm font-medium text-[var(--color-neutral)] transition",
                  pathname === item.href && "bg-white/80 text-[var(--color-primary)] shadow-sm"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Button
              size="compact"
              onClick={() => {
                const message = `Hola! I'd love to reserve a table at ${BRAND.businessName}.`;
                window.open(formatWhatsAppLink(BRAND.ownerPhone, message), "_blank");
              }}
            >
              Book Now
            </Button>
          </div>

          <Button
            size="icon"
            variant="secondary"
            className="md:hidden"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        pathname={pathname}
        primaryLinks={primaryLinks}
        secondaryLinks={secondaryLinks}
      />
      <BottomNav pathname={pathname} />
    </>
  );
};

const MobileDrawer = ({
  open,
  onOpenChange,
  pathname,
  primaryLinks,
  secondaryLinks,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pathname: string;
  primaryLinks: Array<(typeof NAV_LINKS)[number]>;
  secondaryLinks: Array<(typeof NAV_LINKS)[number]>;
}) => {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            className="absolute inset-0 bg-black/20"
            onClick={() => onOpenChange(false)}
            aria-label="Close navigation"
          />

          <motion.nav
            className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-white/95 p-6 shadow-2xl"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-neutral)]/60">
                  Navigate
                </p>
                <p className="text-base font-semibold text-[var(--color-neutral)]">
                  {BRAND.businessName}
                </p>
              </div>
            </div>
            <div className="mb-3 grid gap-2">
              {primaryLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => onOpenChange(false)}
                  className={cn(
                    "card-lift flex items-center justify-between rounded-2xl bg-white/70 px-4 py-3",
                    pathname === item.href && "border border-[var(--color-primary)]/20 shadow-lg"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 text-[var(--color-primary)]" />
                    <div>
                      <p className="text-sm font-semibold">{item.label}</p>
                      <p className="text-xs text-[var(--color-neutral)]/70">Tap to explore</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mb-6 grid gap-2">
              {secondaryLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => onOpenChange(false)}
                  className="flex items-center justify-between rounded-2xl border border-white/60 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 text-[var(--color-primary)]" />
                    <span className="text-sm font-semibold">{item.label}</span>
                  </div>
                  <span className="text-xs text-[var(--color-neutral)]/60">Open</span>
                </Link>
              ))}
            </div>
            <div className="grid gap-3">
              <Button
                className="w-full"
                onClick={() => {
                  onOpenChange(false);
                  const message = `Hola Aurora Botanica! I'd love to book a table.`;
                  window.open(formatWhatsAppLink(BRAND.ownerPhone, message), "_blank");
                }}
              >
                Book Now
              </Button>
              <Button
                className="w-full"
                variant="secondary"
                onClick={() => {
                  onOpenChange(false);
                  const message = `Hola! I'd love to place an order for pickup at ${BRAND.businessName}.`;
                  window.open(formatWhatsAppLink(BRAND.ownerPhone, message), "_blank");
                }}
              >
                Order Pickup
              </Button>
            </div>
          </motion.nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

const BottomNav = ({ pathname }: { pathname: string }) => {
  return (
    <nav className="fixed bottom-4 left-1/2 z-30 w-[min(420px,92%)] -translate-x-1/2 rounded-3xl bg-white/95 p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-3 gap-1">
        {NAV_LINKS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center rounded-2xl px-2 py-2 text-[11px] font-medium text-[var(--color-neutral)]/70 transition",
                active && "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
              )}
            >
              <item.icon
                className={cn("mb-1 h-5 w-5", active && "text-[var(--color-primary)]")}
              />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
