import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Building2, Factory, DollarSign, 
  TrendingUp, UserPlus, Users, LogOut, Sparkles
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Sidebar() {
  const location = useLocation();
  const { t } = useLanguage();

  const navSections = [
    {
      title: t('analyticsSection'),
      items: [
        { icon: LayoutDashboard, label: t('navDashboard'), path: '/' },
        { icon: Building2, label: t('navBranches'), path: '/branches' },
        { icon: Factory, label: t('navDepartments'), path: '/departments' },
        { icon: DollarSign, label: t('navFinancial'), path: '/financial' },
        { icon: TrendingUp, label: t('navPredictions'), path: '/predictions' },
      ],
    },
    {
      title: t('managementSection'),
      items: [
        { icon: UserPlus, label: t('navOnboarding'), path: '/onboarding' },
        { icon: Users, label: t('navEmployees'), path: '/employees' },
      ],
    },
  ];

  return (
    <aside className="w-72 h-screen flex flex-col fixed left-0 top-0 z-30 border-r border-border-default bg-bg-secondary/80 backdrop-blur-xl">
      {/* Logo */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-accent-cyan via-accent-blue to-accent-purple flex items-center justify-center shadow-glow-sm">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-text-primary tracking-tight">{t('appName')}</h1>
            <p className="text-[10px] font-medium text-text-muted uppercase tracking-[0.15em]">{t('appSubtitle')}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 mt-2 overflow-y-auto">
        {navSections.map((section) => (
          <div key={section.title} className="mb-5">
            <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] px-3 mb-2">
              {section.title}
            </p>
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 group relative overflow-hidden ${
                      isActive
                        ? 'text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-glass-highlight'
                    }`}
                  >
                    {/* Active background */}
                    {isActive && (
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-blue/20 to-accent-purple/10 border border-accent-blue/20" />
                    )}
                    {/* Active indicator */}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-gradient-to-b from-accent-cyan to-accent-blue" />
                    )}
                    
                    <item.icon className={`w-[18px] h-[18px] relative z-10 ${isActive ? 'text-accent-cyan' : 'text-text-muted group-hover:text-accent-blue'} transition-colors`} />
                    <span className="relative z-10 text-sm font-medium">{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-border-default">
        {/* Status */}
        <div className="glass-card-static px-4 py-3 mb-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-success pulse-dot" />
            <span className="text-xs font-semibold text-success">{t('dataUpdated')}</span>
          </div>
          <p className="text-[10px] text-text-muted">2026</p>
        </div>

        <button className="flex items-center gap-3 px-3 py-2.5 w-full text-text-muted hover:text-danger hover:bg-danger-muted rounded-xl transition-all text-sm font-medium">
          <LogOut className="w-[18px] h-[18px]" />
          {t('logout')}
        </button>
      </div>
    </aside>
  );
}
