import { useState } from 'react';
import { Factory, TrendingUp, TrendingDown, Info } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, ScatterChart, Scatter, ZAxis, Cell
} from 'recharts';
import RiskBadge from '../components/RiskBadge';
import { useLanguage } from '../context/LanguageContext';
import { departmentHeadcount2026, departmentTurnover2026, departmentTimelineData } from '../data/hrData';

const COLORS = [
  '#22d3ee', '#6375ec', '#a855f7', '#fb7185', '#fbbf24', 
  '#34d399', '#818cf8', '#f97316', '#ec4899', '#14b8a6',
  '#8b5cf6', '#ef4444', '#06b6d4', '#84cc16'
];

const majorDepts = ['Логистика', 'Савдо', 'Транспорт', 'Ишлаб чиқариш', 'Хизмат', 'Қўриқлаш'];

const bubbleData = departmentTurnover2026
  .filter(d => d.fired > 0)
  .map(d => {
    const headcount = departmentHeadcount2026.find(h => h.short === d.short);
    const avgSize = headcount ? headcount.jul : 0;
    return {
      department: d.short,
      size: avgSize,
      turnover: d.turnoverPct,
      fired: d.fired,
    };
  });

const stabilityData = departmentHeadcount2026.map(dept => {
  const values = [dept.jan, dept.feb, dept.mar, dept.apr, dept.may, dept.jun, dept.jul];
  const avg = values.reduce((s, v) => s + v, 0) / values.length;
  const variance = values.reduce((s, v) => s + Math.pow(v - avg, 2), 0) / values.length;
  const cv = avg > 0 ? (Math.sqrt(variance) / avg) * 100 : 0;
  const trend = dept.jul - dept.jan;
  const stability = Math.max(0, Math.min(100, 100 - cv * 5));
  return {
    department: dept.short,
    fullName: dept.department,
    stability: Math.round(stability),
    trend,
    trendPct: dept.jan > 0 ? ((trend / dept.jan) * 100).toFixed(1) : 0,
    current: dept.jul,
    cv: cv.toFixed(1),
  };
}).filter(d => d.current > 1);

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

function getStabilityLevel(score) {
  if (score >= 90) return 'low';
  if (score >= 70) return 'medium';
  if (score >= 50) return 'high';
  return 'critical';
}

export default function Departments() {
  const { t } = useLanguage();
  const [rankingMode, setRankingMode] = useState('rate');

  const sortedRanking = [...departmentTurnover2026]
    .filter(d => (rankingMode === 'rate' ? d.turnoverPct > 0 : d.fired > 0))
    .sort((a, b) => (rankingMode === 'rate' ? b.turnoverPct - a.turnoverPct : b.fired - a.fired));

  return (
    <div className="space-y-6">
      {/* Stability Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 stagger-in">
        {stabilityData.slice(0, 8).map((dept, i) => (
          <div key={dept.department} className="glass-card p-4 relative overflow-hidden group">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${COLORS[i]}15`, border: `1px solid ${COLORS[i]}25` }}
                >
                  <Factory className="w-4 h-4" style={{ color: COLORS[i] }} />
                </div>
                <div>
                  <p className="text-xs font-bold text-text-primary">{dept.department}</p>
                  <p className="text-[10px] text-text-muted">{dept.current} {t('colEmployee').toLowerCase()}</p>
                </div>
              </div>
              <RiskBadge level={getStabilityLevel(dept.stability)} size="sm" />
            </div>

            {/* Stability meter */}
            <div className="mb-2">
              <div className="flex justify-between mb-1">
                <span className="text-[10px] text-text-muted">{t('deptStability')}</span>
                <span className="text-[10px] font-bold text-text-primary">{dept.stability}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-bg-card overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-1000"
                  style={{ 
                    width: `${dept.stability}%`,
                    background: dept.stability >= 90 ? '#34d399' : dept.stability >= 70 ? '#60a5fa' : dept.stability >= 50 ? '#fbbf24' : '#fb7185'
                  }}
                />
              </div>
            </div>

            {/* Trend */}
            <div className="flex items-center gap-1.5">
              {dept.trend >= 0 ? (
                <TrendingUp className="w-3 h-3 text-success" />
              ) : (
                <TrendingDown className="w-3 h-3 text-danger" />
              )}
              <span className={`text-[10px] font-bold ${dept.trend >= 0 ? 'text-success' : 'text-danger'}`}>
                {dept.trend > 0 ? '+' : ''}{dept.trendPct}%
              </span>
              <span className="text-[10px] text-text-muted">{t('dept7mTrend')}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Line Chart: Department timeline */}
        <div className="glass-card-static p-6">
          <h3 className="text-base font-bold text-text-primary mb-1">{t('deptDynamicsTitle')}</h3>
          <p className="text-xs text-text-muted mb-5">{t('deptDynamicsSubtitle')}</p>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={departmentTimelineData} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,117,236,0.06)" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  iconType="circle" 
                  iconSize={6}
                  wrapperStyle={{ paddingTop: '12px', fontSize: '10px' }}
                  formatter={(value) => <span style={{ color: '#94a3b8' }}>{value}</span>}
                />
                {majorDepts.map((dept, i) => (
                  <Line 
                    key={dept}
                    type="monotone" 
                    dataKey={dept} 
                    stroke={COLORS[i]} 
                    strokeWidth={2} 
                    dot={false}
                    activeDot={{ r: 4, fill: COLORS[i], stroke: '#0c1022', strokeWidth: 2 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Horizontal Bar: Turnover ranking with Toggle */}
        <div className="glass-card-static p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-text-primary mb-1">
                {rankingMode === 'rate' ? t('deptTurnoverRanking') : t('deptVolumeRanking')}
              </h3>
              <p className="text-xs text-text-muted">{t('deptCompareSubtitle')}</p>
            </div>
            
            {/* Toggle Button */}
            <div className="flex bg-bg-card p-1 rounded-xl border border-border-default text-xs font-semibold">
              <button
                onClick={() => setRankingMode('rate')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  rankingMode === 'rate'
                    ? 'bg-accent-blue text-white shadow-sm'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {t('btnInPercent')}
              </button>
              <button
                onClick={() => setRankingMode('count')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  rankingMode === 'count'
                    ? 'bg-accent-blue text-white shadow-sm'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {t('btnInCount')}
              </button>
            </div>
          </div>

          <div className="h-[310px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sortedRanking} layout="vertical" margin={{ top: 0, right: 25, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,117,236,0.06)" horizontal={false} />
                <XAxis 
                  type="number" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 11 }} 
                  unit={rankingMode === 'rate' ? '%' : ''} 
                />
                <YAxis 
                  type="category" 
                  dataKey="short" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 11 }} 
                  width={85}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey={rankingMode === 'rate' ? 'turnoverPct' : 'fired'} 
                  name={rankingMode === 'rate' ? t('turnoverRate') : t('branchDismissed')} 
                  radius={[0, 8, 8, 0]}
                  barSize={16}
                >
                  {sortedRanking.map((entry, i) => (
                    <Cell 
                      key={i} 
                      fill={
                        rankingMode === 'rate'
                          ? (entry.turnoverPct >= 10 ? '#fb7185' : entry.turnoverPct >= 7 ? '#fbbf24' : '#34d399')
                          : (entry.fired >= 100 ? '#fb7185' : entry.fired >= 30 ? '#fbbf24' : '#60a5fa')
                      } 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Explanation badge */}
          <div className="mt-3 p-3 rounded-xl bg-bg-card border border-border-default flex items-start gap-2.5">
            <Info className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
            <p className="text-[11px] text-text-secondary leading-relaxed">
              <span className="font-bold text-accent-cyan">{t('hrInsightLabel')}</span> {t('hrInsightText')}
            </p>
          </div>
        </div>
      </div>

      {/* Bubble Chart */}
      <div className="glass-card-static p-6">
        <h3 className="text-base font-bold text-text-primary mb-1">{t('deptBubbleTitle')}</h3>
        <p className="text-xs text-text-muted mb-5">{t('deptBubbleSubtitle')}</p>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,117,236,0.06)" />
              <XAxis 
                type="number" 
                dataKey="size" 
                name={t('colEmployee')} 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 11 }}
                label={{ value: t('totalEmployees'), position: 'bottom', offset: 0, style: { fill: '#64748b', fontSize: 11 } }}
              />
              <YAxis 
                type="number" 
                dataKey="turnover" 
                name={t('turnoverRate')} 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 11 }}
                label={{ value: t('turnoverRate') + ' %', angle: -90, position: 'insideLeft', offset: 15, style: { fill: '#64748b', fontSize: 11 } }}
              />
              <ZAxis type="number" dataKey="fired" range={[100, 2000]} />
              <Tooltip 
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const d = payload[0].payload;
                  return (
                    <div className="bg-bg-card/95 backdrop-blur-xl border border-border-default rounded-2xl px-4 py-3 shadow-glow-md">
                      <p className="text-sm font-bold text-text-primary mb-1">{d.department}</p>
                      <p className="text-xs text-text-secondary">{t('totalEmployees')}: {d.size}</p>
                      <p className="text-xs text-text-secondary">{t('turnoverRate')}: {d.turnover}%</p>
                      <p className="text-xs text-text-secondary">{t('branchDismissed')}: {d.fired}</p>
                    </div>
                  );
                }}
              />
              <Scatter data={bubbleData} name={t('navDepartments')}>
                {bubbleData.map((entry, i) => (
                  <Cell 
                    key={i} 
                    fill={entry.turnover >= 10 ? '#fb7185' : entry.turnover >= 7 ? '#fbbf24' : '#34d399'}
                    fillOpacity={0.7}
                    stroke={entry.turnover >= 10 ? '#fb7185' : entry.turnover >= 7 ? '#fbbf24' : '#34d399'}
                    strokeWidth={2}
                  />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
