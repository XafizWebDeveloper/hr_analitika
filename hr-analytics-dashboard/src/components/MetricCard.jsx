import AnimatedCounter from './AnimatedCounter';

export default function MetricCard({ title, value, change, isPositive, icon: Icon, subtitle, accentColor = 'var(--color-accent-blue)', prefix = '', suffix = '' }) {
  const isNumeric = typeof value === 'number';

  return (
    <div className="glass-card shimmer p-6 relative overflow-hidden group">
      {/* Accent glow on top */}
      <div 
        className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
        style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }}
      />

      <div className="flex items-start justify-between mb-4">
        <div 
          className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{ background: `${accentColor}15`, border: `1px solid ${accentColor}25` }}
        >
          <Icon className="w-5 h-5" style={{ color: accentColor }} />
        </div>
        
        {change !== undefined && (
          <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
            isPositive ? 'bg-success-muted text-success' : 'bg-danger-muted text-danger'
          }`}>
            <svg 
              className={`w-3 h-3 ${isPositive ? '' : 'rotate-180'}`} 
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
            {Math.abs(change)}%
          </div>
        )}
      </div>

      <div>
        <p className="text-text-secondary text-sm font-medium mb-1.5">{title}</p>
        <p className="text-[28px] font-extrabold text-text-primary leading-none tracking-tight">
          {isNumeric ? (
            <AnimatedCounter value={value} prefix={prefix} suffix={suffix} />
          ) : (
            <span>{prefix}{value}{suffix}</span>
          )}
        </p>
        {subtitle && (
          <p className="text-text-muted text-xs mt-2 font-medium">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
