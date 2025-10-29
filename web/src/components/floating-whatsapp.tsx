"use client";

import { MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/config";
import { formatWhatsAppLink } from "@/lib/utils";

export const FloatingWhatsApp = () => {
  return (
    <div className="fixed bottom-24 right-5 z-30 md:bottom-10">
      <button
        aria-label="Chat on WhatsApp"
        className="glass-surface flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-[var(--color-neutral)] shadow-xl transition hover:-translate-y-0.5"
        onClick={() => {
          const message = `Hola! I'd love to chat with ${BRAND.businessName}.`;
          window.open(formatWhatsAppLink(BRAND.ownerPhone, message), "_blank");
        }}
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white shadow-inner">
          <MessageCircle className="h-4 w-4" />
        </span>
        <div className="flex flex-col text-left">
          <span className="text-xs uppercase tracking-[0.16em] text-[var(--color-neutral)]/70">
            WhatsApp
          </span>
          <span className="text-sm font-semibold">Chat now</span>
        </div>
      </button>
    </div>
  );
};
