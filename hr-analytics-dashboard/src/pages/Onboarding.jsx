import { useState } from 'react';
import { Send, UserPlus, Phone, Briefcase, Bot, CheckCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Onboarding() {
  const { t } = useLanguage();
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setPhone('');
      setName('');
      setRole('');
    }, 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Form */}
        <div className="glass-card-static p-7">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center">
              <UserPlus className="w-6 h-6 text-accent-cyan" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-text-primary">{t('onboardingFormTitle')}</h3>
              <p className="text-xs text-text-muted">{t('onboardingFormSubtitle')}</p>
            </div>
          </div>

          {sent ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 rounded-full bg-success-muted flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-success" />
              </div>
              <p className="text-lg font-bold text-success">{t('onboardingSuccessTitle')}</p>
              <p className="text-xs text-text-muted mt-1">{t('onboardingSuccessDesc')}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-text-secondary mb-1.5">{t('fullNameLabel')}</label>
                <div className="relative">
                  <UserPlus className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-bg-card border border-border-default rounded-xl py-2.5 pl-9 pr-4 outline-none focus:ring-2 focus:ring-accent-cyan/20 focus:border-accent-cyan/30 transition-all text-sm text-text-primary placeholder:text-text-muted"
                    placeholder="Жавлон Юсупов"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-text-secondary mb-1.5">{t('phoneLabel')}</label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-bg-card border border-border-default rounded-xl py-2.5 pl-9 pr-4 outline-none focus:ring-2 focus:ring-accent-cyan/20 focus:border-accent-cyan/30 transition-all text-sm text-text-primary placeholder:text-text-muted"
                    placeholder="+998 90 000 00 00"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-text-secondary mb-1.5">{t('roleLabel')}</label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <select
                    required
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-bg-card border border-border-default rounded-xl py-2.5 pl-9 pr-4 outline-none focus:ring-2 focus:ring-accent-cyan/20 focus:border-accent-cyan/30 transition-all text-sm text-text-primary appearance-none"
                  >
                    <option value="" disabled>{t('selectRole')}</option>
                    <option value="logistika">Логистика бўлими</option>
                    <option value="transport">Транспорт бўлими</option>
                    <option value="savdo">Савдо бўлими</option>
                    <option value="ishlab_chiqarish">Ишлаб чиқариш</option>
                    <option value="it">Ахборот технологиялари (IT)</option>
                    <option value="boshqa">Бошқа</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 bg-gradient-to-r from-accent-cyan to-accent-blue hover:from-accent-blue hover:to-accent-purple text-white py-3 rounded-xl font-bold transition-all shadow-glow-sm hover:shadow-glow-md flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                {t('btnConnectBot')}
              </button>
            </form>
          )}
        </div>

        {/* Info card */}
        <div className="glass-card-static p-7 relative overflow-hidden bg-gradient-to-br from-bg-card to-bg-secondary">
          <div className="absolute top-0 right-0 p-6 opacity-5">
            <Bot className="w-48 h-48" />
          </div>

          <div className="relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center mb-5">
              <Bot className="w-6 h-6 text-accent-purple" />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">{t('howItWorksTitle')}</h3>
            <p className="text-sm text-text-secondary leading-relaxed mb-6">
              {t('howItWorksDesc')}
            </p>

            <ul className="space-y-4">
              {[
                { icon: Sparkles, text: t('step1'), color: '#22d3ee' },
                { icon: CheckCircle, text: t('step2'), color: '#6375ec' },
                { icon: Bot, text: t('step3'), color: '#a855f7' },
                { icon: Sparkles, text: t('step4'), color: '#34d399' },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: `${item.color}15`, border: `1px solid ${item.color}25` }}
                  >
                    <item.icon className="w-3.5 h-3.5" style={{ color: item.color }} />
                  </div>
                  <span className="text-sm text-text-secondary">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
