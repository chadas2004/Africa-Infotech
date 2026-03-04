import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Zap, Loader2 } from 'lucide-react';
import { useI18n } from '../context/i18n';
import { useServices } from '../hooks/useServices';
import { useSendMessage } from '../hooks/useMessages';

const QuotePage: React.FC = () => {
  const { t, lang } = useI18n();
  
  // ✅ Charger les services depuis Supabase
  const { data: services, isLoading: loadingServices } = useServices();
  
  // ✅ Hook pour envoyer le message
  const sendMessage = useSendMessage();

  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    budget: '',
    deadline: '',
    description: '',
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const budgets = [
    '< 5 000 €',
    '5 000 - 15 000 €',
    '15 000 - 50 000 €',
    '50 000 - 150 000 €',
    '> 150 000 €',
  ];

  const deadlines = [
    lang === 'fr' ? 'Urgent (< 1 mois)' : 'Urgent (< 1 month)',
    lang === 'fr' ? '1 à 3 mois' : '1 to 3 months',
    lang === 'fr' ? '3 à 6 mois' : '3 to 6 months',
    lang === 'fr' ? '6 mois à 1 an' : '6 months to 1 year',
    lang === 'fr' ? 'Pas de contrainte' : 'No constraint',
  ];

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!form.name.trim()) {
      newErrors.name = lang === 'fr' ? 'Nom requis' : 'Name required';
    }
    
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = lang === 'fr' ? 'Email invalide' : 'Invalid email';
    }
    
    if (!form.service) {
      newErrors.service = lang === 'fr' ? 'Service requis' : 'Service required';
    }
    
    if (!form.description.trim() || form.description.length < 20) {
      newErrors.description = lang === 'fr' 
        ? 'Description trop courte (min. 20 caractères)' 
        : 'Description too short (min. 20 characters)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setStatus('loading');
    setErrorMessage('');

    try {
      // ✅ Construire le message complet
      const selectedService = services?.find(s => s.id.toString() === form.service);
      const serviceName = selectedService?.title[lang] || form.service;

      const fullMessage = `
📋 DEMANDE DE DEVIS

🔧 Service demandé: ${serviceName}
💰 Budget estimé: ${form.budget || 'Non spécifié'}
📅 Délai souhaité: ${form.deadline || 'Non spécifié'}

📝 Description du projet:
${form.description}
      `.trim();

      // ✅ Envoyer vers Supabase
      await sendMessage.mutateAsync({
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        company: form.company || undefined,
        subject: `Demande de devis - ${serviceName}`,
        message: fullMessage,
        type: 'quote',
      });

      setStatus('success');
      
      // Reset form
      setForm({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        budget: '',
        deadline: '',
        description: '',
      });
      
    } catch (error) {
      console.error('Error sending quote request:', error);
      setStatus('error');
      setErrorMessage(
        lang === 'fr' 
          ? 'Une erreur est survenue. Veuillez réessayer.' 
          : 'An error occurred. Please try again.'
      );
    }
  };

  const inputClass = (field: string) =>
    `w-full px-4 py-3 border rounded-xl text-sm outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'
    }`;

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <div className="hero-gradient py-20 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
        <div className="relative max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-sm font-medium mb-4">
              <Zap size={14} className="inline mr-1.5" />
              {t.nav.quote}
            </span>
            <h1 className="text-4xl sm:text-5xl font-black mb-4">{t.quote.title}</h1>
            <p className="text-blue-200 text-lg">{t.quote.subtitle}</p>
          </motion.div>
        </div>
      </div>

      {/* Form Section */}
      <div className="py-16 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* ✅ Success State */}
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center bg-white rounded-2xl p-16 shadow-sm"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={48} className="text-green-500" />
              </div>
              <h2 className="text-2xl font-black text-gray-900 mb-3">
                {lang === 'fr' ? 'Demande envoyée !' : 'Request sent!'}
              </h2>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                {t.quote.success || (lang === 'fr' 
                  ? 'Nous avons bien reçu votre demande de devis. Notre équipe vous contactera dans les plus brefs délais.'
                  : 'We have received your quote request. Our team will contact you shortly.')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setStatus('idle')}
                  className="px-8 py-3 bg-blue-700 text-white rounded-xl font-bold hover:bg-blue-800 transition-colors"
                >
                  {lang === 'fr' ? 'Nouvelle demande' : 'New request'}
                </button>
                <a
                  href="/"
                  className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-colors"
                >
                  {lang === 'fr' ? 'Retour à l\'accueil' : 'Back to home'}
                </a>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm border border-gray-100"
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* Section 1: Contact Info */}
                <div>
                  <h3 className="text-lg font-black text-gray-900 mb-4 pb-3 border-b border-gray-100 flex items-center gap-2">
                    <span className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                    {lang === 'fr' ? 'Vos coordonnées' : 'Your contact details'}
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        {t.contact.name} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        className={inputClass('name')}
                        placeholder={lang === 'fr' ? 'Votre nom complet' : 'Your full name'}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        {t.contact.email} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        className={inputClass('email')}
                        placeholder="email@exemple.com"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        {t.contact.company}
                      </label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className={inputClass('company')}
                        placeholder={lang === 'fr' ? 'Nom de votre entreprise' : 'Your company name'}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        {t.contact.phone}
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={inputClass('phone')}
                        placeholder="+221 XX XXX XX XX"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2: Project Info */}
                <div>
                  <h3 className="text-lg font-black text-gray-900 mb-4 pb-3 border-b border-gray-100 flex items-center gap-2">
                    <span className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-bold">2</span>
                    {lang === 'fr' ? 'Votre projet' : 'Your project'}
                  </h3>
                  
                  <div className="grid sm:grid-cols-3 gap-4 mb-4">
                    {/* Service Select */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        {t.quote.service} <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={form.service}
                        onChange={(e) => {
                          setForm({ ...form, service: e.target.value });
                          if (errors.service) setErrors({ ...errors, service: '' });
                        }}
                        className={inputClass('service')}
                        disabled={loadingServices}
                      >
                        <option value="">
                          {loadingServices 
                            ? (lang === 'fr' ? 'Chargement...' : 'Loading...') 
                            : `-- ${lang === 'fr' ? 'Choisir un service' : 'Choose a service'} --`}
                        </option>
                        {services?.map((s) => (
                          <option key={s.id} value={s.id.toString()}>
                            {s.title[lang]}
                          </option>
                        ))}
                      </select>
                      {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
                    </div>
                    
                    {/* Budget Select */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        {t.quote.budget}
                      </label>
                      <select
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className={inputClass('budget')}
                      >
                        <option value="">-- {lang === 'fr' ? 'Sélectionner' : 'Select'} --</option>
                        {budgets.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                    
                    {/* Deadline Select */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        {t.quote.deadline}
                      </label>
                      <select
                        value={form.deadline}
                        onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                        className={inputClass('deadline')}
                      >
                        <option value="">-- {lang === 'fr' ? 'Sélectionner' : 'Select'} --</option>
                        {deadlines.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  {/* Description */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      {t.quote.projectDesc} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={form.description}
                      onChange={(e) => {
                        setForm({ ...form, description: e.target.value });
                        if (errors.description) setErrors({ ...errors, description: '' });
                      }}
                      rows={6}
                      className={`${inputClass('description')} resize-none`}
                      placeholder={lang === 'fr' 
                        ? 'Décrivez votre projet en détail : objectifs, fonctionnalités souhaitées, contraintes techniques...' 
                        : 'Describe your project in detail: objectives, desired features, technical constraints...'}
                    />
                    <div className="flex justify-between items-center mt-1">
                      {errors.description ? (
                        <p className="text-red-500 text-xs">{errors.description}</p>
                      ) : (
                        <span className="text-xs text-gray-400">
                          {lang === 'fr' ? 'Minimum 20 caractères' : 'Minimum 20 characters'}
                        </span>
                      )}
                      <span className={`text-xs ${form.description.length < 20 ? 'text-gray-400' : 'text-green-600'}`}>
                        {form.description.length} {lang === 'fr' ? 'caractères' : 'characters'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Error Message */}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600"
                  >
                    <AlertCircle size={20} className="shrink-0" />
                    <p className="text-sm">{errorMessage || t.contact.error}</p>
                  </motion.div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'loading' || loadingServices}
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-green-400 disabled:to-emerald-400 text-white rounded-xl font-black text-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:hover:translate-y-0"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={22} className="animate-spin" />
                      {lang === 'fr' ? 'Envoi en cours...' : 'Sending...'}
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      {t.quote.submit}
                    </>
                  )}
                </button>

                {/* Privacy Note */}
                <p className="text-center text-xs text-gray-500">
                  {lang === 'fr' 
                    ? '🔒 Vos données sont sécurisées et ne seront jamais partagées avec des tiers.' 
                    : '🔒 Your data is secure and will never be shared with third parties.'}
                </p>
              </form>
            </motion.div>
          )}

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center"
          >
            {[
              { icon: '⚡', text: lang === 'fr' ? 'Réponse sous 24h' : 'Response within 24h' },
              { icon: '🎯', text: lang === 'fr' ? 'Devis personnalisé' : 'Personalized quote' },
              { icon: '💼', text: lang === 'fr' ? '+100 projets réalisés' : '+100 projects completed' },
              { icon: '🤝', text: lang === 'fr' ? 'Accompagnement dédié' : 'Dedicated support' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <span className="text-2xl mb-2 block">{item.icon}</span>
                <span className="text-xs font-medium text-gray-600">{item.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default QuotePage;