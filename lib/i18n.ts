import fs from "fs";
import path from "path";

const cache: Record<string, any> = {};

export function loadTranslations(locale: string): any {
  if (!cache[locale]) {
    const filePath = path.join(process.cwd(), "messages", `${locale}.json`);
    try {
      const content = fs.readFileSync(filePath, "utf-8");
      cache[locale] = JSON.parse(content);
    } catch {
      cache[locale] = {};
    }
  }
  return cache[locale];
}

export function t(messages: any, key: string): string {
  return key.split(".").reduce((acc: any, k) => acc?.[k], messages) || key;
}

export type Locale = "en" | "fr" | "ar";
export const defaultLocale: Locale = "fr";
export const locales: Locale[] = ["en", "fr", "ar"];
