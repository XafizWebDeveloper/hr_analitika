import { Users, TrendingDown, AlertTriangle, DollarSign, Clock } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';
import MetricCard from '../components/MetricCard';
import RiskBadge from '../components/RiskBadge';
import { useLanguage } from '../context/LanguageContext';
import {
  turnoverData2026, turnoverData2025, tenureBreakdown2026,
  departmentTurnover2026, SUMMARY
} from '../data/hrData';

// Top departments by volume and rate
const topDeptTurnover = [...departmentTurnover2026]
  .sort((a, b) => b.fired - a.fired)
  .slice(0, 7);

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, pct }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  if (pct < 10) return null;

  return (
    <text 
      x={x} 
      y={y} 
      fill="#ffffff" 
      textAnchor="middle" 
      dominantBaseline="central"
      className="font-black text-[12px] pointer-events-none"
      style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))' }}
    >
      {`${pct}%`}
    </text>
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-bg-card/95 backdrop-blur-xl border border-border-default rounded-2xl px-4 py-3 shadow-glow-md">
      <p className="text-sm font-bold text-text-primary mb-2">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-text-secondary">{p.name}:</span>
          <span className="font-bold text-text-primary">{p.value?.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const { t, lang } = useLanguage();

  const combinedMonthly = [
    ...turnoverData2025.map(d => ({ 
      ...d, 
      label: lang === 'ru' 
        ? d.monthFull.replace('Январь', 'Январь').replace('Февраль', 'Февраль').replace('Март', 'Март').replace('Апрель', 'Апрель').replace('Май', 'Май').replace('Июнь', 'Июнь').replace('Июль', 'Июль').replace('Август', 'Август').replace('Сентябрь', 'Сентябрь').replace('Октябрь', 'Октябрь').replace('Ноябрь', 'Ноябрь').replace('Декабрь', 'Декабрь')
        : d.monthFull
    })),
    ...turnoverData2026.map(d => ({ 
      ...d, 
      label: d.monthFull,
      turnoverPct: parseFloat(((d.fired / d.headcount) * 100).toFixed(2))
    })),
  ];

  return (
    <div className="space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 stagger-in">
        <MetricCard
          title={t('totalEmployees')}
          value={SUMMARY.totalEmployees2026}
          icon={Users}
          subtitle={t('activeEmployeesSubtitle')}
          accentColor="var(--color-accent-cyan)"
        />
        <MetricCard
          title={t('turnoverRate')}
          value={`${SUMMARY.avgTurnover2026}%`}
          icon={TrendingDown}
          subtitle={t('avgTurnoverSubtitle')}
          accentColor="var(--color-warning)"
        />
        <MetricCard
          title={t('earlyLeaveRate')}
          value={`${SUMMARY.earlyLeaveRatio2026}%`}
          icon={Clock}
          subtitle={t('earlyLeaveSubtitle')}
          accentColor="var(--color-danger)"
        />
        <MetricCard
          title={t('financialLoss')}
          value={`${(SUMMARY.totalLoss2026 / 1_000_000_000).toFixed(2)}${t('blnSuffix')}`}
          icon={DollarSign}
          subtitle={`${SUMMARY.totalFired2026} ${t('financialLossSubtitle')}`}
          accentColor="var(--color-accent-rose)"
          suffix={t('somSuffix')}
        />
      </div>

      {/* Main Chart + Tenure Donut */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Large Area Chart */}
        <div className="xl:col-span-2 glass-card-static p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-text-primary">{t('hireVsFireTrend')}</h3>
              <p className="text-xs text-text-muted mt-1">{t('hireVsFireSubtitle')}</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-1 rounded-full bg-accent-cyan" /> {t('hiredLabel')}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-1 rounded-full bg-accent-rose" /> {t('firedLabel')}
              </span>
            </div>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={combinedMonthly} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradHired" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradFired" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fb7185" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#fb7185" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,117,236,0.06)" vertical={false} />
                <XAxis 
                  dataKey="label" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 10 }} 
                  dy={10}
                  interval={1}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} dx={-5} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="hired" name={t('hiredLabel')} stroke="#22d3ee" strokeWidth={2.5} fill="url(#gradHired)" dot={false} activeDot={{ r: 5, fill: '#22d3ee', stroke: '#0c1022', strokeWidth: 2 }} />
                <Area type="monotone" dataKey="fired" name={t('firedLabel')} stroke="#fb7185" strokeWidth={2.5} fill="url(#gradFired)" dot={false} activeDot={{ r: 5, fill: '#fb7185', stroke: '#0c1022', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tenure Donut */}
        <div className="glass-card-static p-6">
          <h3 className="text-base font-bold text-text-primary mb-1">{t('tenureBreakdownTitle')}</h3>
          <p className="text-xs text-text-muted mb-2">{t('tenureBreakdownSubtitle')}</p>
          
          <div className="h-[210px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tenureBreakdown2026}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="count"
                  stroke="none"
                  labelLine={false}
                  label={renderCustomizedLabel}
                >
                  {tenureBreakdown2026.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="space-y-2 mt-1">
            {tenureBreakdown2026.map((item) => (
              <div key={item.tenure} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ background: item.color }} />
                  <span className="text-xs text-text-secondary">{item.tenure}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-text-primary">{item.count}</span>
                  <span className="text-[11px] font-semibold text-text-muted w-14 text-right">{item.pct}%</span>
                </div>
              </div>
            ))}
          </div>

          {/* Alert */}
          <div className="mt-3 p-2.5 rounded-xl bg-danger-muted border border-danger/10">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-danger shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-danger">{t('earlyLeaveAlertTitle')}</p>
                <p className="text-[10px] text-text-secondary mt-0.5">
                  {t('earlyLeaveAlertDesc')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Department turnover + Quick stats */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Department bar chart */}
        <div className="xl:col-span-2 glass-card-static p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-text-primary">{t('deptMovementTitle')}</h3>
              <p className="text-xs text-text-muted mt-1">{t('deptMovementSubtitle')}</p>
            </div>
            <div className="text-xs text-text-muted bg-bg-card px-3 py-1.5 rounded-lg border border-border-default">
              {t('biggestLoss')} <span className="text-danger font-bold">{SUMMARY.worstDepartment2026}</span>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topDeptTurnover} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,117,236,0.06)" vertical={false} />
                <XAxis dataKey="short" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} dx={-5} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="hired" name={t('hiredLabel')} fill="#22d3ee" radius={[6, 6, 0, 0]} barSize={20} />
                <Bar dataKey="fired" name={t('firedLabel')} fill="#fb7185" radius={[6, 6, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick stats cards */}
        <div className="space-y-4">
          {/* 2025 vs 2026 comparison */}
          <div className="glass-card-static p-5">
            <h4 className="text-sm font-bold text-text-primary mb-4">{t('yearComparison')}</h4>
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-text-secondary">{t('left2025')}</span>
                  <span className="text-sm font-bold text-text-primary">{SUMMARY.totalFired2025}</span>
                </div>
                <div className="h-2 rounded-full bg-bg-card overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-accent-purple to-accent-rose" style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-text-secondary">{t('left2026')}</span>
                  <span className="text-sm font-bold text-text-primary">{SUMMARY.totalFired2026}</span>
                </div>
                <div className="h-2 rounded-full bg-bg-card overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-accent-cyan to-accent-blue" style={{ width: `${(SUMMARY.totalFired2026/SUMMARY.totalFired2025)*100}%` }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-text-secondary">{t('hired2025')}</span>
                  <span className="text-sm font-bold text-text-primary">{SUMMARY.totalHired2025}</span>
                </div>
                <div className="h-2 rounded-full bg-bg-card overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-success to-accent-cyan" style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-text-secondary">{t('hired2026')}</span>
                  <span className="text-sm font-bold text-text-primary">{SUMMARY.totalHired2026}</span>
                </div>
                <div className="h-2 rounded-full bg-bg-card overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-success to-accent-cyan" style={{ width: `${(SUMMARY.totalHired2026/SUMMARY.totalHired2025)*100}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Risk summary */}
          <div className="glass-card-static p-5">
            <h4 className="text-sm font-bold text-text-primary mb-3">{t('riskZones')}</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">{SUMMARY.worstBranch2026}</span>
                <RiskBadge level="critical" size="sm" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">{SUMMARY.worstDepartment2026}</span>
                <RiskBadge level="critical" size="sm" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">Транспорт</span>
                <RiskBadge level="high" size="sm" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">Савдо</span>
                <RiskBadge level="medium" size="sm" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">Ишлаб чиқариш</span>
                <RiskBadge level="medium" size="sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
