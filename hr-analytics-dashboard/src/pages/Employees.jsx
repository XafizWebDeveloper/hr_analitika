import { Search, Filter, MoreVertical, CheckCircle2, Timer, XCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Employees() {
  const { t } = useLanguage();

  const employeesData = [
    { id: 1, name: 'Жасур Каримов', role: 'Логистика бош координатори', department: 'Логистика', status: 'active', joinDate: '15.03.2026', progress: 100 },
    { id: 2, name: 'Мадина Эргашева', role: 'Савдо менежери', department: 'Савдо', status: 'onboarding', joinDate: '20.07.2026', progress: 45 },
    { id: 3, name: 'Сардор Раҳимов', role: 'Катта диспетчер', department: 'Транспорт', status: 'onboarding', joinDate: '18.07.2026', progress: 60 },
    { id: 4, name: 'Азиза Юсупова', role: 'Бош бухгалтер', department: 'Молия', status: 'active', joinDate: '10.01.2026', progress: 100 },
    { id: 5, name: 'Дониёр Толипов', role: 'Оператор', department: 'Логистика', status: 'left', joinDate: '01.02.2026', progress: 20 },
    { id: 6, name: 'Нилуфар Ҳасанова', role: 'Хавфсизлик инспектори', department: 'Қўриқлаш', status: 'active', joinDate: '05.04.2026', progress: 100 },
    { id: 7, name: 'Бобур Алиев', role: 'Экспедитор ҳайдовчи', department: 'Транспорт', status: 'left', joinDate: '12.03.2026', progress: 35 },
    { id: 8, name: 'Зулфия Умарова', role: 'HR бизнес ҳамкор', department: 'HR', status: 'active', joinDate: '08.01.2026', progress: 100 },
  ];

  const getStatusBadge = (status) => {
    const config = {
      active: { label: t('statusActive'), icon: CheckCircle2, bg: 'bg-success-muted', text: 'text-success', ring: 'ring-success/20' },
      onboarding: { label: t('statusOnboarding'), icon: Timer, bg: 'bg-info-muted', text: 'text-info', ring: 'ring-info/20' },
      left: { label: t('statusLeft'), icon: XCircle, bg: 'bg-danger-muted', text: 'text-danger', ring: 'ring-danger/20' },
    };
    const c = config[status];
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ring-1 ${c.bg} ${c.text} ${c.ring}`}>
        <c.icon className="w-3 h-3" /> {c.label}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div />
        <div className="flex gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              className="bg-bg-card border border-border-default rounded-xl py-2 pl-9 pr-4 outline-none focus:ring-2 focus:ring-accent-blue/20 text-sm text-text-primary placeholder:text-text-muted w-56"
            />
          </div>
          <button className="flex items-center gap-2 bg-bg-card border border-border-default text-text-secondary px-4 py-2 rounded-xl text-sm font-medium hover:border-accent-blue/20 transition-colors">
            <Filter className="w-4 h-4" /> Фильтр
          </button>
        </div>
      </div>

      <div className="glass-card-static overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-default bg-bg-card/50">
                <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-wider">{t('colEmployee')}</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-wider">{t('colDept')}</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-wider">{t('colStatusEmp')}</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-wider">{t('colJoinDate')}</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-wider">{t('colOnboardingProgress')}</th>
                <th className="px-6 py-4 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-default">
              {employeesData.map((emp) => (
                <tr key={emp.id} className="hover:bg-glass-highlight transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 border border-accent-blue/15 flex items-center justify-center text-accent-indigo font-bold text-xs">
                        {emp.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-semibold text-text-primary text-sm">{emp.name}</div>
                        <div className="text-[10px] text-text-muted mt-0.5">{emp.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2.5 py-1 bg-bg-card rounded-lg text-[10px] font-semibold text-text-muted border border-border-default">
                      {emp.department}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(emp.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-text-muted">
                    {emp.joinDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-1.5 bg-bg-card rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            emp.progress === 100 ? 'bg-success' : emp.progress >= 50 ? 'bg-accent-blue' : 'bg-warning'
                          }`}
                          style={{ width: `${emp.progress}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-bold text-text-muted w-7">{emp.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <button className="p-2 text-text-muted hover:text-accent-blue hover:bg-bg-card rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
