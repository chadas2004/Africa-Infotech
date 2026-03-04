import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Clock, 
  Loader2, MessageSquare, Globe, Linkedin, Twitter 
} from 'lucide-react';
import { useI18n } from '../context/i18n';
import { useSendMessage } from '../hooks/useMessages';

interface FormState {
  name: string;
  email: string;
  company: string;
  phone: string;
  subject: string;
  message: string;
}

const initialFormState: FormState = {
  name: '',
  email: '',
  company: '',
  phone: '',
  subject: '',
  message: '',
};

const ContactPage: React.FC = () => {
  const { t, lang } = useI18n();
  
  // ✅ Hook Supabase pour envoyer le message
  const sendMessage = useSendMessage();
  
  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    
    if (!form.name.trim()) {
      newErrors.name = lang === 'fr' ? 'Nom requis' : 'Name required';
    }
    
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = lang === 'fr' ? 'Email invalide' : 'Invalid email';
    }
    
    if (!form.subject.trim()) {
      newErrors.subject = lang === 'fr' ? 'Sujet requis' : 'Subject required';
    }
    
    if (!form.message.trim() || form.message.length < 10) {
      newErrors.message = lang === 'fr' 
        ? 'Message trop court (min. 10 caractères)' 
        : 'Message too short (min. 10 characters)';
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
      // ✅ Envoyer vers Supabase
      await sendMessage.mutateAsync({
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        company: form.company || undefined,
        subject: form.subject,
        message: form.message,
        type: 'contact', // ← Type contact (pas quote)
      });

      setStatus('success');
      setForm(initialFormState);
      
    } catch (error) {
      console.error('Error sending message:', error);
      setStatus('error');
      setErrorMessage(
        lang === 'fr' 
          ? 'Une erreur est survenue. Veuillez réessayer.' 
          : 'An error occurred. Please try again.'
      );
    }
  };

  // Réinitialiser les erreurs quand on tape
  const handleChange = (name: keyof FormState, value: string) => {
    setForm({ ...form, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: undefined });
    }
  };

  // Composant Field réutilisable
  const Field = ({ 
    name, 
    label, 
    type = 'text', 
    required = false, 
    textarea = false,
    placeholder,
  }: {
    name: keyof FormState;
    label: string;
    type?: string;
    required?: boolean;
    textarea?: boolean;
    placeholder?: string;
  }) => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {textarea ? (
        <textarea
          value={form[name]}
          onChange={(e) => handleChange(name, e.target.value)}
          rows={5}
          className={`w-full px-4 py-3 border rounded-xl text-sm resize-none outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
            errors[name] ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'
          }`}
          placeholder={placeholder || label}
        />
      ) : (
        <input
          type={type}
          value={form[name]}
          onChange={(e) => handleChange(name, e.target.value)}
          className={`w-full px-4 py-3 border rounded-xl text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
            errors[name] ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'
          }`}
          placeholder={placeholder || label}
        />
      )}
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  // Données de contact
  const contactInfo = [
    {
      icon: MapPin,
      title: t.contact.address,
      content: 'Dakar, Sénégal\nAbidjan, Côte d\'Ivoire',
      color: 'text-blue-600 bg-blue-50',
    },
    {
      icon: Phone,
      title: t.contact.phoneLabel,
      content: '+221 77 000 00 00\n+225 07 000 00 00',
      color: 'text-green-600 bg-green-50',
      link: 'tel:+221770000000',
    },
    {
      icon: Mail,
      title: t.contact.emailLabel,
      content: 'contact@africa-infotech.com\nsupport@africa-infotech.com',
      color: 'text-orange-600 bg-orange-50',
      link: 'mailto:contact@africa-infotech.com',
    },
  ];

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
              <MessageSquare size={14} className="inline mr-1.5" />
              {t.nav.contact}
            </span>
            <h1 className="text-4xl sm:text-5xl font-black mb-4">{t.contact.title}</h1>
            <p className="text-blue-200 text-lg">{t.contact.subtitle}</p>
          </motion.div>
        </div>
      </div>

      {/* Content Section */}
      <div className="py-16 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            
            {/* ==================== INFO CARDS ==================== */}
            <div className="space-y-5">
              {contactInfo.map(({ icon: Icon, title, content, color, link }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex gap-4 hover:shadow-md transition-shadow"
                >
                  <div className={`${color} p-3 rounded-xl shrink-0 h-fit`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                    {link ? (
                      <a 
                        href={link} 
                        className="text-sm text-gray-600 whitespace-pre-line hover:text-blue-600 transition-colors"
                      >
                        {content}
                      </a>
                    ) : (
                      <p className="text-sm text-gray-600 whitespace-pre-line">{content}</p>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Business Hours */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-blue-700 to-blue-800 rounded-2xl p-5 text-white"
              >
                <h3 className="font-bold mb-3 flex items-center gap-2">
                  <Clock size={18} /> 
                  {lang === 'fr' ? 'Horaires d\'ouverture' : 'Business Hours'}
                </h3>
                <div className="space-y-2 text-sm text-blue-100">
                  <div className="flex justify-between items-center">
                    <span>{lang === 'fr' ? 'Lun - Ven' : 'Mon - Fri'}</span>
                    <span className="font-semibold text-white bg-blue-600/50 px-2 py-0.5 rounded">
                      08h - 18h
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>{lang === 'fr' ? 'Samedi' : 'Saturday'}</span>
                    <span className="font-semibold text-white bg-blue-600/50 px-2 py-0.5 rounded">
                      09h - 14h
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-blue-600/30">
                    <span>Support 24/7</span>
                    <span className="text-green-300 font-semibold flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      {lang === 'fr' ? 'Disponible' : 'Available'}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
              >
                <h3 className="font-bold text-gray-900 mb-3">
                  {lang === 'fr' ? 'Suivez-nous' : 'Follow us'}
                </h3>
                <div className="flex gap-3">
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-colors"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a 
                    href="https://twitter.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-sky-50 text-sky-600 rounded-xl hover:bg-sky-100 transition-colors"
                  >
                    <Twitter size={20} />
                  </a>
                  <a 
                    href="https://africa-infotech.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-gray-50 text-gray-700 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <Globe size={20} />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* ==================== FORM ==================== */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
            >
              {/* ✅ Success State */}
              {status === 'success' ? (
                <div className="text-center py-12">
                  <motion.div 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="inline-block"
                  >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={48} className="text-green-500" />
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-black text-gray-900 mb-2">
                    {lang === 'fr' ? 'Message envoyé !' : 'Message sent!'}
                  </h3>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    {t.contact.success || (lang === 'fr' 
                      ? 'Merci pour votre message. Notre équipe vous répondra dans les plus brefs délais.'
                      : 'Thank you for your message. Our team will respond as soon as possible.')}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      onClick={() => setStatus('idle')}
                      className="px-6 py-2.5 bg-blue-700 text-white rounded-xl font-semibold hover:bg-blue-800 transition-colors"
                    >
                      {lang === 'fr' ? 'Nouveau message' : 'New message'}
                    </button>
                    <a
                      href="/"
                      className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                    >
                      {lang === 'fr' ? 'Retour à l\'accueil' : 'Back to home'}
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  {/* Form Header */}
                  <div className="mb-6">
                    <h2 className="text-xl font-black text-gray-900 mb-2">
                      {lang === 'fr' ? 'Envoyez-nous un message' : 'Send us a message'}
                    </h2>
                    <p className="text-gray-500 text-sm">
                      {lang === 'fr' 
                        ? 'Remplissez le formulaire ci-dessous et nous vous répondrons sous 24h.'
                        : 'Fill out the form below and we\'ll get back to you within 24 hours.'}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Row 1: Name & Email */}
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field 
                        name="name" 
                        label={t.contact.name} 
                        required 
                        placeholder={lang === 'fr' ? 'Votre nom complet' : 'Your full name'}
                      />
                      <Field 
                        name="email" 
                        label={t.contact.email} 
                        type="email" 
                        required 
                        placeholder="email@exemple.com"
                      />
                    </div>
                    
                    {/* Row 2: Company & Phone */}
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field 
                        name="company" 
                        label={t.contact.company}
                        placeholder={lang === 'fr' ? 'Nom de votre entreprise' : 'Your company name'}
                      />
                      <Field 
                        name="phone" 
                        label={t.contact.phone} 
                        type="tel"
                        placeholder="+221 77 000 00 00"
                      />
                    </div>
                    
                    {/* Subject */}
                    <Field 
                      name="subject" 
                      label={t.contact.subject}
                      required
                      placeholder={lang === 'fr' ? 'Objet de votre message' : 'Subject of your message'}
                    />
                    
                    {/* Message */}
                    <div>
                      <Field 
                        name="message" 
                        label={t.contact.message} 
                        textarea 
                        required
                        placeholder={lang === 'fr' 
                          ? 'Décrivez votre demande en détail...'
                          : 'Describe your request in detail...'}
                      />
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs text-gray-400">
                          {lang === 'fr' ? 'Minimum 10 caractères' : 'Minimum 10 characters'}
                        </span>
                        <span className={`text-xs ${form.message.length < 10 ? 'text-gray-400' : 'text-green-600'}`}>
                          {form.message.length} {lang === 'fr' ? 'caractères' : 'characters'}
                        </span>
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
                      disabled={status === 'loading'}
                      className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-700 to-blue-800 hover:from-blue-800 hover:to-blue-900 disabled:from-blue-400 disabled:to-blue-500 text-white rounded-xl font-bold transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:hover:translate-y-0"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 size={20} className="animate-spin" />
                          {t.contact.sending || (lang === 'fr' ? 'Envoi en cours...' : 'Sending...')}
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          {t.contact.send}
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
                </>
              )}
            </motion.div>
          </div>

          {/* ==================== MAP SECTION (Optional) ==================== */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gray-200 rounded-xl h-64 flex items-center justify-center">
                {/* Tu peux remplacer par une vraie carte Google Maps ou Mapbox */}
                <div className="text-center text-gray-500">
                  <MapPin size={48} className="mx-auto mb-3 text-gray-400" />
                  <p className="font-medium">
                    {lang === 'fr' ? 'Carte interactive' : 'Interactive Map'}
                  </p>
                  <p className="text-sm">Dakar, Sénégal | Abidjan, Côte d\'Ivoire</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;