# Language + Seed Data Feature Plan

## i18n Setup
- [ ] Install `next-intl`
- [ ] Create `i18n/routing.ts`
- [ ] Create `i18n/request.ts`
- [ ] Create `middleware.ts`
- [ ] Create message files: `messages/en.json`, `messages/fr.json`, `messages/ar.json`
- [ ] Update `next.config.js` for i18n
- [ ] Update `app/layout.tsx`

## Components
- [ ] Create `components/LanguageSwitcher.tsx`
- [ ] Update `components/Header.tsx` with language switcher
- [ ] Update `app/page.tsx` with translations
- [ ] Update `app/login/page.tsx` with translations
- [ ] Update `app/register/page.tsx` with translations
- [ ] Update `app/search/page.tsx` with translations

## Seed Data (Prisma)
- [ ] Install `tsx`
- [ ] Create `prisma/seed.ts` with 15 Moroccan artisans across 6 cities and 8 categories
- [ ] Use Unsplash/placeholder images for realistic photos

## Follow-up
- [ ] Rebuild and verify
