import sys
content = r'''\"use client\";

import Link from \"next/link\";
import { useAuth } from \"@/hooks/useAuth\";
import LanguageSwitcher from \"./LanguageSwitcher\";
import { useTranslations, useLocale } from \"next-intl\";
import { Menu, X, Hammer } from \"lucide-react\";
import { useState } from \"react\";

export default function Header() {
  const t = useTranslations(\"nav\");
  const locale = useLocale();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className=\"backdrop-blur-md text-white sticky top-0 z-50 shadow-md border-b border-white/10\" style={{ backgroundColor: \"rgba(170, 29, 10, 0.9)\" }}>
      <div className=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8\">
        <div className=\"flex justify-between items-center h-16\">
          <Link href={/} className=\"flex items-center gap-2\">
            <Hammer className=\"w-6 h-6\" style={{ color: \"#f5e8e0\" }} />
            <span className=\"text-xl font-playfair font-bold\" style={{ color: \"#f5e8e0\" }}>Samsari</span>
          </Link>

          <nav className=\"hidden md:flex items-center gap-6\">
            <Link href={//search} className=\"hover:text-gold transition-colors\">
              {t(\"findArtisans\")}
            </Link>
            {user?.role === \"artisan\" && (
              <Link href={//artisan-dashboard} className=\"hover:text-gold transition-colors\">
                {t(\"dashboard\")}
              </Link>
            )}
            {user ? (
              <div className=\"flex items-center gap-4\">
                <span className=\"text-sm text-sand\">
                  {user.firstName} {user.lastName}
                </span>
                <button
                  onClick={logout}
                  className=\"btn-glass-dark px-4 py-2 text-sm font-medium\"
                >
                  {t(\"logout\")}
                </button>
              </div>
            ) : (
              <div className=\"flex items-center gap-3\">
                <Link
                  href={//login}
                  className=\"btn-glass px-4 py-2 text-sm font-medium\"
                >
                  {t(\"login\")}
                </Link>
                <Link
                  href={//register}
                  className=\"btn-glass px-4 py-2 text-sm font-bold\"
                >
                  {t(\"register\")}
                </Link>
              </div>
            )}
            <LanguageSwitcher />
          </nav>

          <div className=\"flex items-center gap-3 md:hidden\">
            <LanguageSwitcher />
            <button onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className=\"w-6 h-6\" /> : <Menu className=\"w-6 h-6\" />}
            </button>
          </div>
      </div>

      {mobileOpen && (
        <div className=\"md:hidden backdrop-blur-md border-t border-white/10 px-4 py-4 space-y-3\" style={{ backgroundColor: \"rgba(170, 29, 10, 0.95)\" }}>
          <Link href={//search} className=\"block hover:text-gold\" onClick={() => setMobileOpen(false)}>
            {t(\"findArtisans\")}
          </Link>
          {user?.role === \"artisan\" && (
            <Link href={//artisan-dashboard} className=\"block hover:text-gold\" onClick={() => setMobileOpen(false)}>
              {t(\"dashboard\")}
            </Link>
          )}
          {user ? (
            <>
              <span className=\"block text-sand\">
                {user.firstName} {user.lastName}
              </span>
              <button onClick={logout} className=\"block text-terracotta\">
                {t(\"logout\")}
              </button>
            </>
          ) : (
            <>
              <Link href={//login} className=\"block text-sand\" onClick={() => setMobileOpen(false)}>
                {t(\"login\")}
              </Link>
              <Link href={//register} className=\"block text-gold\" onClick={() => setMobileOpen(false)}>
                {t(\"register\")}
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
'''
with open('Header.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
print('Done')
