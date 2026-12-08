"use client";

import { Cloud as CloudIcon, Download, Eye, File, FileText, FolderOpen, ImageIcon, Link2, type LucideIcon } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { documents, documentsFolder, type DocumentKind } from "@/lib/documents";
import { site } from "@/lib/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Cloud, Sparkle, Star, Wave } from "@/components/decor/Shapes";

const KIND_ICON: Record<DocumentKind, LucideIcon> = { pdf: FileText, image: ImageIcon, file: File, link: Link2 };

/** Чередуем «наклейки»: цвет иконки, фон уголка и лёгкий наклон карточки. */
const STYLES = [
  { icon: "#7B2CBF", corner: "#FFD93D", tilt: "sm:-rotate-1" },
  { icon: "#FFD93D", corner: "#9D4EDD", tilt: "sm:rotate-1" },
  { icon: "#9D4EDD", corner: "#FFD93D", tilt: "sm:-rotate-[0.6deg]" },
];

const btnBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#7B2CBF] sm:text-base";
const btnPrimary = `${btnBase} bg-[#7B2CBF] text-white shadow-[0_10px_22px_-12px_rgb(123_44_191/0.9)] hover:shadow-[0_14px_26px_-12px_rgb(123_44_191/0.9)]`;
const btnSecondary = `${btnBase} bg-sun text-ink shadow-[0_10px_22px_-14px_rgb(224_168_0/0.9)]`;

export function Documents() {
  const { t, lang } = useLang();
  const d = t.documents;

  return (
    <section id="documents" aria-labelledby="documents-title" className="relative overflow-hidden bg-sun-soft">
      <Wave fill="#FFFFFF" flip variant={2} />

      {/* декор: облака, звёздочки, искорки */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Cloud className="absolute left-[-4%] top-[16%] w-28 opacity-90 animate-float-slow sm:w-36" />
        <Cloud className="absolute right-[-3%] top-[40%] hidden w-32 opacity-80 animate-float sm:block lg:w-44" />
        <Cloud className="absolute bottom-[12%] left-[6%] hidden w-24 opacity-70 animate-float [animation-delay:-3s] md:block" />
        <Star className="absolute left-[10%] top-[32%] hidden w-6 animate-twinkle md:block" fill="#7B2CBF" />
        <Star className="absolute right-[12%] top-[22%] w-5 animate-twinkle [animation-delay:-1s]" fill="#FFD93D" />
        <Star className="absolute bottom-[30%] right-[18%] hidden w-4 animate-twinkle [animation-delay:-2.2s] md:block" fill="#9D4EDD" />
        <Sparkle className="absolute bottom-[24%] right-[6%] w-5 animate-twinkle [animation-delay:-1.5s]" fill="#7B2CBF" />
        <Sparkle className="absolute left-[18%] top-[60%] hidden w-4 animate-twinkle [animation-delay:-0.6s] lg:block" fill="#FFD93D" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <SectionHeading id="documents-title" eyebrow={d.eyebrow} title={d.title} text={d.text} color="#5A189A" />

        {/* ── Карточка папки в Облаке Mail.ru ───────────────────────── */}
        <div className="reveal relative mx-auto mt-12 max-w-3xl">
          {/* «облачная» верхушка карточки */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-7 flex justify-center gap-0 sm:-top-9">
            <Cloud className="-mr-6 w-24 sm:w-32" />
            <Cloud className="w-32 sm:w-44" />
            <Cloud className="-ml-6 hidden w-24 sm:block sm:w-32" />
          </div>
          <Star className="absolute -left-2 -top-3 z-10 w-8 animate-sway sm:-left-4 sm:w-10" fill="#FFD93D" />
          <Sparkle className="absolute -bottom-3 -right-1 z-10 w-6 animate-twinkle sm:-right-3 sm:w-8" fill="#9D4EDD" />

          <article className="group relative overflow-hidden rounded-[36px] rounded-tl-[60px] rounded-br-[60px] border-4 border-dashed border-[#E9D5FF] bg-white p-5 shadow-[0_26px_54px_-30px_rgb(123_44_191/0.65)] sm:p-8">
            {/* мягкие пятна-фон */}
            <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-sun-soft" />
            <div aria-hidden className="pointer-events-none absolute -bottom-12 -left-8 size-32 rounded-full bg-sky-pale" />

            <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:text-left">
              <span className="relative grid size-20 shrink-0 place-items-center rounded-[28px] rounded-tr-[12px] bg-sun text-ink shadow-[0_12px_24px_-14px_rgb(224_168_0/0.9)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 sm:size-24">
                <FolderOpen className="size-10 sm:size-12" strokeWidth={1.8} aria-hidden />
                <span className="absolute -bottom-2 -right-2 grid size-9 place-items-center rounded-full bg-[#7B2CBF] text-white ring-4 ring-white">
                  <CloudIcon className="size-4.5" aria-hidden />
                </span>
              </span>

              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-pale px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#7B2CBF]">
                  <CloudIcon className="size-3.5" aria-hidden />
                  {d.folderBadge}
                </span>
                <h3 className="mt-2 text-xl font-extrabold text-ink sm:text-2xl">{d.folderTitle}</h3>
                <p className="mt-0.5 break-words font-hand text-xl font-bold text-[#9D4EDD]">«{documentsFolder.name}»</p>
                <p className="mt-2 leading-relaxed text-ink-soft">{d.folderText}</p>

                {documents.length === 0 && (
                  <p className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-sun-soft px-3 py-1.5 text-sm font-bold text-ink">
                    <Sparkle className="size-3.5 shrink-0" fill="#7B2CBF" />
                    {d.folderNote}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
                  <a
                    href={documentsFolder.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={btnPrimary}
                    aria-label={`${d.view}: ${d.folderTitle} (${d.newTab})`}
                  >
                    <Eye className="size-5" aria-hidden />
                    {d.view}
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* ── Отдельные документы (если добавлены в src/lib/documents.ts) ── */}
        {documents.length > 0 && (
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc, i) => {
              const s = STYLES[i % STYLES.length];
              const Icon = KIND_ICON[doc.kind];
              const title = doc.title[lang];
              return (
                <li key={doc.url} className="reveal min-w-0" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                  <article
                    className={`group relative flex h-full flex-col rounded-[28px] rounded-tr-[8px] bg-white p-5 shadow-[0_18px_36px_-24px_rgb(123_44_191/0.6)] transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-0 ${s.tilt}`}
                  >
                    {/* загнутый уголок */}
                    <span
                      aria-hidden
                      className="absolute right-0 top-0 size-10 rounded-bl-[18px]"
                      style={{ background: `linear-gradient(225deg, #FFFBE6 50%, ${s.corner} 50%)` }}
                    />
                    <span
                      className="grid size-14 place-items-center rounded-[20px] rounded-bl-[8px] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                      style={{ background: s.icon, color: s.icon === "#FFD93D" ? "#39205C" : "#fff" }}
                    >
                      <Icon className="size-7" aria-hidden />
                    </span>
                    <h3 className="mt-4 break-words font-display text-lg font-extrabold leading-snug text-ink">{title}</h3>
                    <p className="mt-1 text-sm font-bold text-[#9D4EDD]">{d.kinds[doc.kind]}</p>

                    <div className="mt-auto flex flex-wrap gap-2 pt-4">
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={btnPrimary}
                        aria-label={`${d.view}: ${title} (${d.newTab})`}
                      >
                        <Eye className="size-4.5" aria-hidden />
                        {d.view}
                      </a>
                      {doc.download && doc.kind !== "link" && (
                        <a href={doc.url} download className={btnSecondary} aria-label={`${d.download}: ${title}`}>
                          <Download className="size-4.5" aria-hidden />
                          {d.download}
                        </a>
                      )}
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        )}

        {/* ── Вопросы ─────────────────────────────────────────────── */}
        <div className="reveal mx-auto mt-8 flex max-w-3xl flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-4">
          <p className="font-bold text-ink-soft">{d.askText}</p>
          <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
            <WhatsAppIcon className="size-5" />
            {d.ask}
          </a>
        </div>
      </div>
      <Wave fill="#F7F0FF" variant={1} />
    </section>
  );
}
