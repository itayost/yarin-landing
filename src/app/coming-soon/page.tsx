import type { Metadata } from "next";
import Image from "next/image";
import { Instagram } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { IMAGES } from "@/lib/content";
import WhatsAppIcon from "@/components/WhatsAppIcon";

/* Shown on every URL while MAINTENANCE_MODE is on (see src/proxy.ts) */

export const metadata: Metadata = {
  title: "בקרוב | ירין מנוח",
  robots: { index: false, follow: false },
};

export default function ComingSoon() {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6 py-16">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-green/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="flex max-w-xl flex-col items-center text-center">
        <Image
          src={IMAGES.logoMark}
          alt="ירין מנוח"
          width={72}
          height={77}
          priority
          className="mb-10 h-auto w-16"
        />

        <p className="mb-4 text-sm font-semibold tracking-wide text-accent-green">
          ירין מנוח · ליווי אישי במסחר
        </p>

        <h1 className="text-[clamp(2.6rem,1rem+5vw,4.5rem)] font-black leading-[1.04] tracking-[-0.02em]">
          האתר יחזור בקרוב
        </h1>

        <p className="mt-6 text-balance text-lg leading-relaxed text-text-secondary">
          אני עושה כמה שינויים באתר, והוא יחזור לאוויר בימים הקרובים.
          בינתיים אפשר לדבר איתי ישירות.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn px-7 py-3.5 text-base"
          >
            <WhatsAppIcon className="h-5 w-5" />
            לשיחה בוואטסאפ
          </a>
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-7 py-3.5 text-base font-semibold text-text-primary transition-colors hover:border-white/30 hover:bg-white/5"
          >
            <Instagram className="h-5 w-5" aria-hidden="true" />
            אינסטגרם
          </a>
        </div>
      </div>
    </main>
  );
}
