"use client";

import { Eye } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { documentsFolder } from "@/lib/documents";
import { Sparkle, Star, Wave } from "@/components/decor/Shapes";

/** Раздел «Құжаттар»: одна кнопка, открывающая папку с документами в Облаке Mail.ru. */
export function Documents() {
  const { t } = useLang();

  return (
    <section id="documents" aria-label={t.nav.documents} className="relative overflow-hidden bg-sun-soft">
      <Wave fill="#FFFFFF" flip variant={2} />

      <div className="relative flex justify-center px-4 py-6 sm:py-8">
        <div className="reveal relative">
          <Star className="pointer-events-none absolute -left-7 -top-3 w-5 animate-twinkle" fill="#7B2CBF" />
          <Sparkle className="pointer-events-none absolute -right-6 -bottom-2 w-4 animate-twinkle [animation-delay:-1.5s]" fill="#9D4EDD" />

          <a
            href={documentsFolder.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.nav.documents} — ${t.documents.view} (${t.documents.newTab})`}
            className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-[#7B2CBF] px-10 py-3.5 text-lg font-extrabold text-white shadow-[0_14px_28px_-12px_rgb(123_44_191/0.9)] ring-4 ring-sun transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-[#6A1FB0] hover:shadow-[0_20px_34px_-12px_rgb(123_44_191/0.95)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#5A189A] active:translate-y-0 active:scale-100 motion-reduce:transition-none motion-reduce:hover:transform-none sm:text-xl"
          >
            <Eye className="size-6 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110" aria-hidden />
            {t.documents.view}
          </a>
        </div>
      </div>

      <Wave fill="#F7F0FF" variant={1} />
    </section>
  );
}
