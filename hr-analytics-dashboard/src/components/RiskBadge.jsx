import { useLanguage } from '../context/LanguageContext';

export default function RiskBadge({ level, size = 'md' }) {
  const { t } = useLanguage();

  const config = {
    critical: {
      label: t('riskCritical'),
      bg: 'bg-danger-muted',
      text: 'text-danger',
      ring: 'ring-danger/20',
      dot: 'bg-danger',
      glow: 'shadow-glow-rose',
    },
    high: {
      label: t('riskHigh'),
      bg: 'bg-warning-muted',
      text: 'text-warning',
      ring: 'ring-warning/20',
      dot: 'bg-warning',
      glow: '',
    },
    medium: {
      label: t('riskMedium'),
      bg: 'bg-info-muted',
      text: 'text-info',
      ring: 'ring-info/20',
      dot: 'bg-info',
      glow: '',
    },
    low: {
      label: t('riskLow'),
      bg: 'bg-success-muted',
      text: 'text-success',
      ring: 'ring-success/20',
      dot: 'bg-success',
      glow: 'shadow-glow-success',
    },
  };

  const c = config[level] || config.medium;
  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-3 py-1 text-xs';

  return (
    <span className={`inline-flex items-center gap-1.5 ${sizeClass} rounded-full font-semibold ring-1 ${c.bg} ${c.text} ${c.ring} ${c.glow}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot} ${level === 'critical' ? 'pulse-dot' : ''}`} />
      {c.label}
    </span>
  );
}
