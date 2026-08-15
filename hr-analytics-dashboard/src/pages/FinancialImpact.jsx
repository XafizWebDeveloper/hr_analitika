import { useState } from 'react';
import { DollarSign, Calculator, TrendingDown, Flame, PiggyBank, Briefcase, GraduationCap, Activity } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import MetricCard from '../components/MetricCard';
import AnimatedCounter from '../components/AnimatedCounter';
import { useLanguage } from '../context/LanguageContext';
import { turnoverData2026, SUMMARY } from '../data/hrData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-bg-card/95 backdrop-blur-xl border border-border-default rounded-2xl px-4 py-3 shadow-glow-md">
      <p className="text-sm font-bold text-text-primary mb-2">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-text-secondary">{p.name}:</span>
          <span className="font-bold text-text-primary">{typeof p.value === 'number' ? p.value.toLocaleString() : p.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function FinancialImpact() {
  const { t } = useLanguage();
  const [hiringCost, setHiringCost] = useState(2);
  const [trainingCost, setTrainingCost] = useState(3);
  const [productivityCost, setProductivityCost] = useState(5);

  const costPerEmployee = (hiringCost + trainingCost + productivityCost) * 1_000_000;
  const totalLoss2026 = SUMMARY.totalFired2026 * costPerEmployee;
  const totalLoss2025 = SUMMARY.totalFired2025 * costPerEmployee;
  const monthlyAvg2026 = totalLoss2026 / 7;

  // Cumulative loss chart
  let cumulative = 0;
  const cumulativeLossData = turnoverData2026.map(d => {
    cumulative += d.fired * costPerEmployee;
    return {
      month: d.monthFull,
      shortMonth: d.month,
      loss: cumulative,
      fired: d.fired,
      monthlyCost: d.fired * costPerEmployee,
    };
  });

  // Monthly loss bar chart
  const monthlyLossData = turnoverData2026.map(d => ({
    month: d.monthFull,
    shortMonth: d.month,
    loss: (d.fired * costPerEmployee) / 1_000_000,
    hired: d.hired,
    fired: d.fired,
  }));

  // ROI Scenario: if turnover reduced by X%
  const scenarios = [5, 10, 15, 20, 30].map(reduction => {
    const savedEmployees = Math.round(SUMMARY.totalFired2026 * (reduction / 100));
    const savedMoney = savedEmployees * costPerEmployee;
    return {
      label: `${reduction}%`,
      saved: savedMoney,
      employees: savedEmployees,
      reduction,
    };
  });

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 stagger-in">
        <MetricCard
          title={t('totalLoss2026Card')}
          value={(totalLoss2026 / 1_000_000_000).toFixed(2) + t('blnSuffix')}
          icon={Flame}
          subtitle={`${SUMMARY.totalFired2026} ${t('totalLoss2026Subtitle')}`}
          accentColor="var(--color-danger)"
          suffix={t('somSuffix')}
        />
        <MetricCard
          title={t('monthlyAvgLoss')}
          value={(monthlyAvg2026 / 1_000_000).toFixed(0) + t('mlnSuffix')}
          icon={DollarSign}
          subtitle={`${t('lossPerEmployee')} ${(costPerEmployee / 1_000_000).toFixed(0)}${t('mlnSuffix')}`}
          accentColor="var(--color-accent-rose)"
          suffix={t('somSuffix')}
        />
        <MetricCard
          title={t('totalLoss2025Card')}
          value={(totalLoss2025 / 1_000_000_000).toFixed(2) + t('blnSuffix')}
          icon={TrendingDown}
          subtitle={`${SUMMARY.totalFired2025} ${t('totalLoss2025Subtitle')}`}
          accentColor="var(--color-accent-purple)"
          suffix={t('somSuffix')}
        />
        <MetricCard
          title={t('savingOpportunity')}
          value={(totalLoss2026 * 0.15 / 1_000_000_000).toFixed(2) + t('blnSuffix')}
          icon={PiggyBank}
          subtitle={t('savingOpportunitySubtitle')}
          accentColor="var(--color-success)"
          suffix={t('somSuffix')}
        />
      </div>

      {/* Concept Explanations */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card-static p-4 border-l-4 border-l-accent-cyan">
          <div className="flex items-center gap-2 mb-1.5">
            <Briefcase className="w-4 h-4 text-accent-cyan" />
            <h4 className="text-xs font-bold text-text-primary">{t('recruitmentCostCard')}</h4>
          </div>
          <p className="text-[11px] text-text-secondary leading-relaxed">
            {t('recruitmentCostDesc')}
          </p>
        </div>

        <div className="glass-card-static p-4 border-l-4 border-l-accent-blue">
          <div className="flex items-center gap-2 mb-1.5">
            <GraduationCap className="w-4 h-4 text-accent-blue" />
            <h4 className="text-xs font-bold text-text-primary">{t('trainingCostCard')}</h4>
          </div>
          <p className="text-[11px] text-text-secondary leading-relaxed">
            {t('trainingCostDesc')}
          </p>
        </div>

        <div className="glass-card-static p-4 border-l-4 border-l-accent-rose">
          <div className="flex items-center gap-2 mb-1.5">
            <Activity className="w-4 h-4 text-accent-rose" />
            <h4 className="text-xs font-bold text-text-primary">{t('productivityLossCard')}</h4>
          </div>
          <p className="text-[11px] text-text-secondary leading-relaxed">
            {t('productivityLossDesc')}
          </p>
        </div>
      </div>

      {/* Calculator + Cost breakdown */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Interactive Calculator */}
        <div className="glass-card-static p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center">
              <Calculator className="w-5 h-5 text-accent-cyan" />
            </div>
            <div>
              <h3 className="text-base font-bold text-text-primary">{t('calculatorTitle')}</h3>
              <p className="text-[10px] text-text-muted">{t('calculatorSubtitle')}</p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-xs font-medium text-text-secondary">{t('hiringCostSlider')}</label>
                <span className="text-xs font-bold text-accent-cyan">{hiringCost} {t('mlnSuffix')}</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="10"
                step="0.5"
                value={hiringCost}
                onChange={(e) => setHiringCost(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-bg-card rounded-full appearance-none cursor-pointer accent-accent-cyan"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-xs font-medium text-text-secondary">{t('trainingCostSlider')}</label>
                <span className="text-xs font-bold text-accent-blue">{trainingCost} {t('mlnSuffix')}</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="15"
                step="0.5"
                value={trainingCost}
                onChange={(e) => setTrainingCost(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-bg-card rounded-full appearance-none cursor-pointer accent-accent-blue"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-xs font-medium text-text-secondary">{t('productivityCostSlider')}</label>
                <span className="text-xs font-bold text-accent-rose">{productivityCost} {t('mlnSuffix')}</span>
              </div>
              <input
                type="range"
                min="1"
                max="20"
                step="0.5"
                value={productivityCost}
                onChange={(e) => setProductivityCost(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-bg-card rounded-full appearance-none cursor-pointer accent-accent-rose"
              />
            </div>

            {/* Result */}
            <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-danger/10 to-accent-rose/5 border border-danger/15">
              <p className="text-xs text-text-secondary mb-1">{t('singleEmployeeCost')}</p>
              <p className="text-2xl font-extrabold gradient-text-warm">
                <AnimatedCounter value={costPerEmployee / 1_000_000} decimals={1} suffix={t('mlnSuffix') + t('somSuffix')} />
              </p>
              <div className="h-px bg-border-default my-3" />
              <p className="text-xs text-text-secondary mb-1">{t('totalLoss2026Card')} ({SUMMARY.totalFired2026} {t('colEmployee').toLowerCase()}):</p>
              <p className="text-xl font-extrabold text-danger">
                <AnimatedCounter value={totalLoss2026 / 1_000_000_000} decimals={2} suffix={t('blnSuffix') + t('somSuffix')} />
              </p>
            </div>
          </div>
        </div>

        {/* Cumulative Loss Chart */}
        <div className="xl:col-span-2 glass-card-static p-6">
          <h3 className="text-base font-bold text-text-primary mb-1">{t('cumulativeLossTitle')}</h3>
          <p className="text-xs text-text-muted mb-5">{t('cumulativeLossSubtitle')}</p>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cumulativeLossData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradLoss" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fb7185" stopOpacity={0.3} />
                    <stop offset="50%" stopColor="#f43f5e" stopOpacity={0.1} />
                    <stop offset="100%" stopColor="#fb7185" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,117,236,0.06)" vertical={false} />
                <XAxis dataKey="shortMonth" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} dy={10} />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 10 }} 
                  tickFormatter={(val) => `${(val / 1_000_000_000).toFixed(1)}${t('blnSuffix')}`}
                />
                <Tooltip 
                  content={({ active, payload, label }) => {
                    if (!active || !payload?.length) return null;
                    const d = payload[0].payload;
                    return (
                      <div className="bg-bg-card/95 backdrop-blur-xl border border-border-default rounded-2xl px-4 py-3 shadow-glow-md">
                        <p className="text-sm font-bold text-text-primary mb-2">{d.month}</p>
                        <p className="text-xs text-text-secondary">{t('branchDismissed')}: <span className="font-bold text-danger">{d.fired}</span></p>
                        <p className="text-xs text-text-secondary">{t('monthlyAvgLoss')}: <span className="font-bold text-danger">{(d.monthlyCost / 1_000_000).toLocaleString()} {t('mlnSuffix')}</span></p>
                        <p className="text-xs text-text-secondary">{t('totalLoss2026Card')}: <span className="font-bold text-accent-rose">{(d.loss / 1_000_000_000).toFixed(2)} {t('blnSuffix')}</span></p>
                      </div>
                    );
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="loss" 
                  name={t('cumulativeLossTitle')}
                  stroke="#fb7185" 
                  strokeWidth={3} 
                  fill="url(#gradLoss)" 
                  dot={{ r: 4, fill: '#fb7185', stroke: '#0c1022', strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: '#fb7185', stroke: '#0c1022', strokeWidth: 3 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Scenarios + Monthly bar */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* ROI Scenarios */}
        <div className="glass-card-static p-6">
          <h3 className="text-base font-bold text-text-primary mb-1">{t('scenariosTitle')}</h3>
          <p className="text-xs text-text-muted mb-5">{t('scenariosSubtitle')}</p>
          
          <div className="space-y-3">
            {scenarios.map((s) => (
              <div key={s.label} className="p-3 rounded-xl bg-bg-card/50 border border-border-default hover:border-success/20 transition-all group">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-success bg-success-muted px-2 py-0.5 rounded-md">
                      -{s.label}
                    </span>
                    <span className="text-xs text-text-secondary">{t('reducedTurnoverLabel')}</span>
                  </div>
                  <span className="text-xs font-bold text-text-muted">{s.employees} {t('employeesRetained')}</span>
                </div>
                <div className="flex items-end justify-between">
                  <div className="h-1.5 flex-1 rounded-full bg-bg-card overflow-hidden mr-3">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-success to-accent-cyan transition-all duration-700"
                      style={{ width: `${(s.reduction / 30) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-extrabold text-success whitespace-nowrap">
                    {(s.saved / 1_000_000_000).toFixed(2)} {t('blnSuffix')}{t('somSuffix')}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom advice */}
          <div className="mt-4 p-3 rounded-xl bg-success-muted/50 border border-success/10">
            <div className="flex items-start gap-2">
              <PiggyBank className="w-4 h-4 text-success shrink-0 mt-0.5" />
              <p className="text-[11px] text-text-secondary leading-relaxed">
                <span className="font-bold text-success">{t('hrAdviceTitle')}</span> {t('hrAdviceText')}
              </p>
            </div>
          </div>
        </div>

        {/* Monthly loss bar */}
        <div className="glass-card-static p-6">
          <h3 className="text-base font-bold text-text-primary mb-1">{t('monthlyLossBreakdownTitle')}</h3>
          <p className="text-xs text-text-muted mb-5">{t('monthlyLossBreakdownSubtitle')}</p>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyLossData} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,117,236,0.06)" vertical={false} />
                <XAxis dataKey="shortMonth" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} unit={t('mlnSuffix')} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="loss" name={t('financialLoss') + ` (${t('mlnSuffix')})`} radius={[8, 8, 0, 0]} barSize={32}>
                  {monthlyLossData.map((entry, i) => (
                    <Cell 
                      key={i} 
                      fill={entry.loss >= 800 ? '#fb7185' : entry.loss >= 600 ? '#fbbf24' : '#60a5fa'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
