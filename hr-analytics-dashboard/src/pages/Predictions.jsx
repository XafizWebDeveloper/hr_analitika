import { useState, useMemo } from 'react';
import { Brain, Zap, AlertTriangle, Target } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, BarChart, Bar, Legend, ReferenceLine
} from 'recharts';
import { useLanguage } from '../context/LanguageContext';
import { turnoverData2025, turnoverData2026, branchDismissals2026, SUMMARY } from '../data/hrData';

// ─── Simple Linear Regression for predictions ───
function linearRegression(data) {
  const n = data.length;
  let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
  data.forEach((d, i) => {
    sumX += i;
    sumY += d;
    sumXY += i * d;
    sumX2 += i * i;
  });
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  return { slope, intercept, predict: (x) => Math.max(0, Math.round(slope * x + intercept)) };
}

const allFiredData = [
  ...turnoverData2025.map(d => d.fired),
  ...turnoverData2026.map(d => d.fired),
];

const firedRegression = linearRegression(allFiredData);
const hiredRegression = linearRegression([
  ...turnoverData2025.map(d => d.hired),
  ...turnoverData2026.map(d => d.hired),
]);
const headcountRegression = linearRegression([
  ...turnoverData2025.map(d => d.headcount),
  ...turnoverData2026.map(d => d.headcount),
]);

const futureMonths = ['Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
const totalDataPoints = allFiredData.length;

const predictionData = [
  ...turnoverData2026.map((d) => ({
    month: d.month,
    fired: d.fired,
    hired: d.hired,
    headcount: d.headcount,
    type: 'actual',
  })),
  ...futureMonths.map((month, i) => ({
    month,
    firedPred: firedRegression.predict(totalDataPoints + i),
    hiredPred: hiredRegression.predict(totalDataPoints + i),
    headcountPred: headcountRegression.predict(totalDataPoints + i),
    type: 'predicted',
  })),
];

const seasonalityData = turnoverData2025.map(d => ({
  month: d.month,
  fired2025: d.fired,
  turnover2025: d.turnoverPct,
  isHighRisk: d.turnoverPct >= 8,
}));

const branchRisk = branchDismissals2026.map(b => {
  const earlyPct = b.total > 0 ? (b.under3m / b.total) * 100 : 0;
  const riskScore = Math.min(100, Math.round(
    (b.total / 124) * 50 +
    (earlyPct / 100) * 30 +
    (b.total > 40 ? 20 : b.total > 15 ? 10 : 0)
  ));
  return {
    ...b,
    earlyPct: earlyPct.toFixed(0),
    riskScore,
  };
}).sort((a, b) => b.riskScore - a.riskScore);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-bg-card/95 backdrop-blur-xl border border-border-default rounded-2xl px-4 py-3 shadow-glow-md">
      <p className="text-sm font-bold text-text-primary mb-2">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-text-secondary">{p.name}:</span>
          <span className="font-bold text-text-primary">{p.value?.toLocaleString?.() ?? p.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function Predictions() {
  const { t } = useLanguage();
  const [scenarioReduction, setScenarioReduction] = useState(15);

  const scenarioData = useMemo(() => {
    return turnoverData2026.map(d => {
      const reducedFired = Math.round(d.fired * (1 - scenarioReduction / 100));
      return {
        month: d.month,
        actual: d.fired,
        scenario: reducedFired,
        saved: d.fired - reducedFired,
      };
    });
  }, [scenarioReduction]);

  const totalSaved = scenarioData.reduce((s, d) => s + d.saved, 0);
  const moneySaved = totalSaved * SUMMARY.costPerEmployee;

  const predictedFired2026 = turnoverData2026.reduce((s, d) => s + d.fired, 0) +
    futureMonths.reduce((s, _, i) => s + firedRegression.predict(totalDataPoints + i), 0);

  return (
    <div className="space-y-6">
      {/* Top prediction cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 stagger-in">
        <div className="glass-card p-5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent-purple to-accent-blue" />
          <div className="flex items-center gap-2 mb-3">
            <Brain className="w-5 h-5 text-accent-purple" />
            <span className="text-xs font-bold text-accent-purple uppercase tracking-wider">{t('predBadge')}</span>
          </div>
          <p className="text-xs text-text-secondary mb-1">{t('predEnd2026Title')}</p>
          <p className="text-3xl font-extrabold text-text-primary">{predictedFired2026}</p>
          <p className="text-[10px] text-text-muted mt-1">{t('predModelNote')}</p>
        </div>

        <div className="glass-card p-5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-danger to-warning" />
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-5 h-5 text-warning" />
            <span className="text-xs font-bold text-warning uppercase tracking-wider">{t('dangerSeasonBadge')}</span>
          </div>
          <p className="text-xs text-text-secondary mb-1">{t('dangerSeasonTitle')}</p>
          <p className="text-3xl font-extrabold text-danger">Сентябрь</p>
          <p className="text-[10px] text-text-muted mt-1">8.2% {t('dangerSeasonRecord')}</p>
        </div>

        <div className="glass-card p-5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-success to-accent-cyan" />
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-5 h-5 text-success" />
            <span className="text-xs font-bold text-success uppercase tracking-wider">{t('savingPotentialBadge')}</span>
          </div>
          <p className="text-xs text-text-secondary mb-1">{t('savingOpportunity')} (-{scenarioReduction}%)</p>
          <p className="text-3xl font-extrabold text-success">{(moneySaved / 1_000_000_000).toFixed(2)}{t('blnSuffix')}</p>
          <p className="text-[10px] text-text-muted mt-1">{totalSaved} {t('employeesRetained')}</p>
        </div>
      </div>

      {/* Prediction Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 glass-card-static p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-bold text-text-primary">{t('predLineChartTitle')}</h3>
              <p className="text-xs text-text-muted mt-1">{t('predLineChartSubtitle')}</p>
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={predictionData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,117,236,0.06)" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  iconType="circle" iconSize={6}
                  wrapperStyle={{ paddingTop: '12px', fontSize: '11px' }}
                  formatter={(value) => <span style={{ color: '#94a3b8' }}>{value}</span>}
                />
                <Line type="monotone" dataKey="fired" name={t('factFired')} stroke="#fb7185" strokeWidth={2.5} dot={{ r: 4, fill: '#fb7185', stroke: '#0c1022', strokeWidth: 2 }} connectNulls={false} />
                <Line type="monotone" dataKey="hired" name={t('factHired')} stroke="#22d3ee" strokeWidth={2.5} dot={{ r: 4, fill: '#22d3ee', stroke: '#0c1022', strokeWidth: 2 }} connectNulls={false} />
                <Line type="monotone" dataKey="firedPred" name={t('predFired')} stroke="#a855f7" strokeWidth={2} strokeDasharray="8 4" dot={{ r: 4, fill: '#a855f7', stroke: '#0c1022', strokeWidth: 2 }} />
                <Line type="monotone" dataKey="hiredPred" name={t('predHired')} stroke="#818cf8" strokeWidth={2} strokeDasharray="8 4" dot={{ r: 4, fill: '#818cf8', stroke: '#0c1022', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Radar */}
        <div className="glass-card-static p-6">
          <h3 className="text-base font-bold text-text-primary mb-1">{t('riskZones')}</h3>
          <p className="text-xs text-text-muted mb-4">{t('branchRiskRadarSubtitle')}</p>
          
          <div className="space-y-3">
            {branchRisk.map((b) => (
              <div key={b.short} className="group">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-text-secondary">{b.short}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-text-muted">{b.total} {t('branchDismissed').toLowerCase()}</span>
                    <span className={`text-xs font-bold ${
                      b.riskScore >= 80 ? 'text-danger' : b.riskScore >= 50 ? 'text-warning' : 'text-success'
                    }`}>{b.riskScore}</span>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-bg-card overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-700"
                    style={{ 
                      width: `${b.riskScore}%`,
                      background: b.riskScore >= 80 
                        ? 'linear-gradient(90deg, #fb7185, #f43f5e)' 
                        : b.riskScore >= 50 
                          ? 'linear-gradient(90deg, #fbbf24, #f59e0b)' 
                          : 'linear-gradient(90deg, #34d399, #10b981)'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scenario + Seasonality */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* What-if Scenario */}
        <div className="glass-card-static p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-bold text-text-primary">{t('whatIfTitle')}</h3>
              <p className="text-xs text-text-muted mt-1">{t('whatIfSubtitle')}</p>
            </div>
            <div className="flex items-center gap-3 bg-bg-card px-3 py-1.5 rounded-xl border border-border-default">
              <span className="text-xs text-text-muted">{t('whatIfReduce')}</span>
              <input
                type="range"
                min="5"
                max="50"
                step="5"
                value={scenarioReduction}
                onChange={(e) => setScenarioReduction(parseInt(e.target.value))}
                className="w-20 h-1.5 bg-bg-card rounded-full appearance-none cursor-pointer accent-success"
              />
              <span className="text-sm font-bold text-success w-10 text-right">{scenarioReduction}%</span>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scenarioData} margin={{ top: 0, right: 0, left: -15, bottom: 0 }} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,117,236,0.06)" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  iconType="circle" iconSize={6}
                  wrapperStyle={{ paddingTop: '12px', fontSize: '11px' }}
                  formatter={(value) => <span style={{ color: '#94a3b8' }}>{value}</span>}
                />
                <Bar dataKey="actual" name={t('whatIfCurrent')} fill="#fb7185" radius={[6, 6, 0, 0]} barSize={20} />
                <Bar dataKey="scenario" name={`-${scenarioReduction}% ${t('whatIfScenario')}`} fill="#34d399" radius={[6, 6, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {/* Summary */}
          <div className="mt-3 p-3 rounded-xl bg-success-muted/50 border border-success/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-success" />
              <span className="text-xs text-text-secondary">{t('whatIfSaving')}</span>
            </div>
            <div className="text-right">
              <span className="text-sm font-extrabold text-success">{totalSaved} {t('employeesRetained')}</span>
              <span className="text-xs text-text-muted mx-2">≈</span>
              <span className="text-sm font-extrabold text-success">{(moneySaved / 1_000_000).toLocaleString()} {t('mlnSuffix')}{t('somSuffix')}</span>
            </div>
          </div>
        </div>

        {/* Seasonality */}
        <div className="glass-card-static p-6">
          <h3 className="text-base font-bold text-text-primary mb-1">{t('seasonalityTitle')}</h3>
          <p className="text-xs text-text-muted mb-5">{t('seasonalitySubtitle')}</p>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={seasonalityData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradSeason" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,117,236,0.06)" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} unit="%" />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine y={8} stroke="#fb7185" strokeDasharray="6 4" label={{ value: t('riskThreshold'), position: 'right', fill: '#fb7185', fontSize: 10 }} />
                <Area 
                  type="monotone" 
                  dataKey="turnover2025" 
                  name={`${t('turnoverRate')} (2025)`} 
                  stroke="#a855f7" 
                  strokeWidth={2.5} 
                  fill="url(#gradSeason)"
                  dot={({ cx, cy, payload }) => (
                    <circle
                      key={payload.month}
                      cx={cx}
                      cy={cy}
                      r={payload.isHighRisk ? 6 : 4}
                      fill={payload.isHighRisk ? '#fb7185' : '#a855f7'}
                      stroke="#0c1022"
                      strokeWidth={2}
                    />
                  )}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* High risk months */}
          <div className="mt-3 flex flex-wrap gap-2">
            {seasonalityData.filter(d => d.isHighRisk).map(d => (
              <div key={d.month} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-danger-muted border border-danger/10">
                <AlertTriangle className="w-3 h-3 text-danger" />
                <span className="text-xs font-bold text-danger">{d.month}</span>
                <span className="text-[10px] text-text-muted">{d.turnover2025}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
