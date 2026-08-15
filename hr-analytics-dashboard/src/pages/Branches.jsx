import { Building2, TrendingDown, TrendingUp } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  Legend
} from 'recharts';
import RiskBadge from '../components/RiskBadge';
import AnimatedCounter from '../components/AnimatedCounter';
import { useLanguage } from '../context/LanguageContext';
import { branchDismissals2026, branchDismissals2025, branchComparison } from '../data/hrData';

const maxFired = Math.max(...branchDismissals2026.map(b => b.total));

const stackedBranchData = branchDismissals2026.map(b => ({
  branch: b.short,
  '1-3 ой': b.under3m,
  '3-6 ой': b.m3to6,
  '6-12 ой': b.m6to12,
  '1+ йил': b.over1y,
}));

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

function getRiskLevel(total) {
  if (total >= 100) return 'critical';
  if (total >= 30) return 'high';
  if (total >= 10) return 'medium';
  return 'low';
}

export default function Branches() {
  const { t } = useLanguage();

  const radarData = branchDismissals2026.map(b => ({
    branch: b.short,
    intensity: Math.round((b.total / maxFired) * 100),
    earlyPct: Math.round((b.under3m / (b.total || 1)) * 100),
  }));

  return (
    <div className="space-y-6">
      {/* Branch Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 stagger-in">
        {branchDismissals2026.map((branch) => {
          const prev = branchDismissals2025.find(b => b.short === branch.short);
          const change = prev ? branch.total - prev.total : 0;
          const changePct = prev ? ((change / prev.total) * 100).toFixed(0) : 0;
          const isImproved = change < 0;
          const earlyPct = branch.total > 0 ? ((branch.under3m / branch.total) * 100).toFixed(0) : 0;

          return (
            <div key={branch.short} className="glass-card p-5 relative overflow-hidden">
              {/* Top accent based on risk */}
              <div className={`absolute top-0 left-0 right-0 h-[2px] ${
                getRiskLevel(branch.total) === 'critical' ? 'bg-gradient-to-r from-danger to-accent-rose' :
                getRiskLevel(branch.total) === 'high' ? 'bg-gradient-to-r from-warning to-accent-rose' :
                'bg-gradient-to-r from-success to-accent-cyan'
              }`} />
              
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-accent-blue" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-text-primary">{branch.short}</h4>
                    <p className="text-[10px] text-text-muted">{t('branch')}</p>
                  </div>
                </div>
                <RiskBadge level={getRiskLevel(branch.total)} size="sm" />
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <p className="text-[10px] text-text-muted mb-0.5">{t('branchDismissed')}</p>
                  <p className="text-2xl font-extrabold text-text-primary">
                    <AnimatedCounter value={branch.total} />
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-text-muted mb-0.5">{t('branchChange')}</p>
                  <div className={`flex items-center gap-1 ${isImproved ? 'text-success' : 'text-danger'}`}>
                    {isImproved ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                    <span className="text-lg font-bold">{changePct}%</span>
                  </div>
                </div>
              </div>

              {/* Tenure mini bar */}
              <div>
                <p className="text-[10px] text-text-muted mb-1.5">{t('branchTenureDist')}</p>
                <div className="flex h-2 rounded-full overflow-hidden bg-bg-card">
                  <div className="bg-danger" style={{ width: `${earlyPct}%` }} title={t('under3mLabel')} />
                  <div className="bg-warning" style={{ width: `${branch.total > 0 ? ((branch.m3to6 / branch.total) * 100) : 0}%` }} title="3-6" />
                  <div className="bg-info" style={{ width: `${branch.total > 0 ? ((branch.m6to12 / branch.total) * 100) : 0}%` }} title="6-12" />
                  <div className="bg-success" style={{ width: `${branch.total > 0 ? ((branch.over1y / branch.total) * 100) : 0}%` }} title={t('over1yLabel')} />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-[9px] text-danger font-medium">{t('under3mLabel')}: {earlyPct}%</span>
                  <span className="text-[9px] text-success font-medium">{t('over1yLabel')}: {branch.total > 0 ? ((branch.over1y / branch.total) * 100).toFixed(0) : 0}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Stacked Bar: Tenure by branch */}
        <div className="glass-card-static p-6">
          <h3 className="text-base font-bold text-text-primary mb-1">{t('tenureBreakdownTitle')}</h3>
          <p className="text-xs text-text-muted mb-5">{t('branchTenureDist')}</p>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stackedBranchData} margin={{ top: 0, right: 0, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,117,236,0.06)" vertical={false} />
                <XAxis dataKey="branch" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  iconType="circle" 
                  iconSize={8}
                  wrapperStyle={{ paddingTop: '15px', fontSize: '11px' }}
                  formatter={(value) => <span style={{ color: '#94a3b8' }}>{value}</span>}
                />
                <Bar dataKey="1-3 ой" name={t('under3mLabel')} stackId="a" fill="#fb7185" radius={[0, 0, 0, 0]} />
                <Bar dataKey="3-6 ой" name="3-6" stackId="a" fill="#fbbf24" />
                <Bar dataKey="6-12 ой" name="6-12" stackId="a" fill="#60a5fa" />
                <Bar dataKey="1+ йил" name={t('over1yLabel')} stackId="a" fill="#34d399" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Radar Chart */}
        <div className="glass-card-static p-6">
          <h3 className="text-base font-bold text-text-primary mb-1">{t('branchRiskRadar')}</h3>
          <p className="text-xs text-text-muted mb-5">{t('branchRiskRadarSubtitle')}</p>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="70%">
                <PolarGrid stroke="rgba(99,117,236,0.1)" />
                <PolarAngleAxis dataKey="branch" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} />
                <Radar name={t('branchIntensity')} dataKey="intensity" stroke="#fb7185" fill="#fb7185" fillOpacity={0.15} strokeWidth={2} />
                <Radar name={t('branchEarlyRate')} dataKey="earlyPct" stroke="#fbbf24" fill="#fbbf24" fillOpacity={0.1} strokeWidth={2} />
                <Legend 
                  iconType="circle" 
                  iconSize={8}
                  wrapperStyle={{ paddingTop: '15px', fontSize: '11px' }}
                  formatter={(value) => <span style={{ color: '#94a3b8' }}>{value}</span>}
                />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Year-over-Year Comparison Table */}
      <div className="glass-card-static p-6">
        <h3 className="text-base font-bold text-text-primary mb-1">{t('branchYoYTableTitle')}</h3>
        <p className="text-xs text-text-muted mb-5">{t('branchYoYTableSubtitle')}</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border-default">
                <th className="pb-3 text-xs font-semibold text-text-muted">{t('colBranch')}</th>
                <th className="pb-3 text-xs font-semibold text-text-muted text-center">{t('colYear2025')}</th>
                <th className="pb-3 text-xs font-semibold text-text-muted text-center">{t('colYear2026')}</th>
                <th className="pb-3 text-xs font-semibold text-text-muted text-center">{t('colChange')}</th>
                <th className="pb-3 text-xs font-semibold text-text-muted text-center">{t('colTrend')}</th>
                <th className="pb-3 text-xs font-semibold text-text-muted text-center">{t('colStatus')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-default">
              {branchComparison.map((b) => (
                <tr key={b.branch} className="hover:bg-glass-highlight transition-colors">
                  <td className="py-3.5 text-sm font-medium text-text-primary">{b.branch}</td>
                  <td className="py-3.5 text-sm text-text-secondary text-center">{b.fired2025}</td>
                  <td className="py-3.5 text-sm font-bold text-text-primary text-center">{b.fired2026}</td>
                  <td className="py-3.5 text-center">
                    <span className={`text-sm font-bold ${b.change < 0 ? 'text-success' : 'text-danger'}`}>
                      {b.change > 0 ? '+' : ''}{b.changePct}%
                    </span>
                  </td>
                  <td className="py-3.5 text-center">
                    {b.change < 0 ? (
                      <TrendingDown className="w-4 h-4 text-success inline" />
                    ) : (
                      <TrendingUp className="w-4 h-4 text-danger inline" />
                    )}
                  </td>
                  <td className="py-3.5 text-center">
                    <RiskBadge level={getRiskLevel(b.fired2026)} size="sm" />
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
