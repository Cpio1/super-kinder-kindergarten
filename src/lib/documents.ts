/**
 * Официальные документы детского сада.
 *
 * Источник — публичная папка Облака Mail.ru «Документы (super kinder)».
 * На 08.12.2026 папка открыта, но в ней пока нет файлов (API Облака вернуло
 * 0 файлов), поэтому на сайте показывается карточка самой папки,
 * а массив `documents` пуст. Вымышленные документы не добавляем.
 *
 * Чтобы добавить документ, положите файл в public/documents/ и допишите объект:
 *
 *   {
 *     title: { kk: "Жарғы", ru: "Устав" },
 *     url: "/documents/ustav.pdf",
 *     kind: "pdf",          // "pdf" | "image" | "file" | "link"
 *     download: true,       // показать кнопку «Жүктеп алу / Скачать»
 *   },
 */
export type DocumentKind = "pdf" | "image" | "file" | "link";

export type DocumentItem = {
  title: { kk: string; ru: string };
  url: string;
  kind: DocumentKind;
  /** Показывать кнопку скачивания (только для файлов на этом же сайте). */
  download?: boolean;
};

/** Публичная папка с документами в Облаке Mail.ru. */
export const documentsFolder = {
  url: "https://cloud.mail.ru/public/5Qda/yEYgJXsvV",
  name: "Документы (super kinder)",
} as const;

export const documents: DocumentItem[] = [];
