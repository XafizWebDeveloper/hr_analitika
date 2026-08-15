import { Bell, Calendar, Search, Globe } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Header() {
  const location = useLocation();
  const { lang, setLang, t } = useLanguage();

  const getPageInfo = () => {
    switch (location.pathname) {
      case '/branches':
        return { title: t('pageBranchesTitle'), subtitle: t('pageBranchesSubtitle') };
      case '/departments':
        return { title: t('pageDepartmentsTitle'), subtitle: t('pageDepartmentsSubtitle') };
      case '/financial':
        return { title: t('pageFinancialTitle'), subtitle: t('pageFinancialSubtitle') };
      case '/predictions':
        return { title: t('pagePredictionsTitle'), subtitle: t('pagePredictionsSubtitle') };
      case '/onboarding':
        return { title: t('pageOnboardingTitle'), subtitle: t('pageOnboardingSubtitle') };
      case '/employees':
        return { title: t('pageEmployeesTitle'), subtitle: t('pageEmployeesSubtitle') };
      case '/':
      default:
        return { title: t('pageDashboardTitle'), subtitle: t('pageDashboardSubtitle') };
    }
  };

  const page = getPageInfo();

  const today = new Date().toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'uz-Latn', { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  });

  return (
    <header className="h-20 border-b border-border-default flex items-center justify-between px-8 sticky top-0 z-20 bg-bg-primary/60 backdrop-blur-xl">
      <div>
        <h2 className="text-xl font-bold text-text-primary tracking-tight">{page.title}</h2>
        <p className="text-xs text-text-muted mt-0.5">{page.subtitle}</p>
      </div>

      <div className="flex items-center gap-3">
        {/* Language Switcher Pill */}
        <div className="flex items-center bg-bg-card border border-border-default rounded-xl p-1 shadow-sm">
          <button
            onClick={() => setLang('uz')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
              lang === 'uz'
                ? 'bg-gradient-to-r from-accent-cyan to-accent-blue text-white shadow-glow-sm'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            <span>🇺🇿</span> O'zb
          </button>
          <button
            onClick={() => setLang('ru')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
              lang === 'ru'
                ? 'bg-gradient-to-r from-accent-cyan to-accent-blue text-white shadow-glow-sm'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            <span>🇷🇺</span> Рус
          </button>
        </div>

        {/* Search */}
        <div className="relative hidden sm:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            className="bg-bg-card border border-border-default rounded-xl py-2 pl-9 pr-4 outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue/30 transition-all text-sm text-text-primary placeholder:text-text-muted w-48 xl:w-56"
          />
        </div>

        {/* Date */}
        <div className="hidden lg:flex items-center gap-2 text-text-muted text-xs font-medium bg-bg-card border border-border-default px-3 py-2 rounded-xl">
          <Calendar className="w-3.5 h-3.5" />
          {today}
        </div>

        {/* Notifications */}
        <button className="relative p-2.5 text-text-muted hover:text-accent-cyan transition-colors rounded-xl hover:bg-bg-card border border-transparent hover:border-border-default">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full">
            <span className="absolute inset-0 rounded-full bg-danger animate-ping opacity-75" />
          </span>
        </button>

        {/* Avatar */}
        <div className="flex items-center gap-3 ml-1">
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold text-text-primary">Админ</p>
            <p className="text-[10px] text-text-muted font-medium">{t('adminRole')}</p>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-white font-bold text-sm shadow-glow-sm">
            А
          </div>
        </div>
      </div>
    </header>
  );
}
