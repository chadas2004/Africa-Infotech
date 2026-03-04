import React from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, Shield, Cloud, Network, Database, Headphones, Code,
  CheckCircle, ArrowRight, Loader2, AlertCircle, RefreshCw 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/i18n';
import { useServices } from '../hooks/useServices';

// Map des icônes disponibles
const iconMap: Record<string, React.FC<{ size?: number; className?: string }>> = {
  Globe,
  Shield,
  Cloud,
  Network,
  Database,
  Headphones,
  Code,
};

// Configuration des couleurs
const colorConfig: Record<string, { card: string; icon: string; btn: string; badge: string }> = {
  blue: { 
    card: 'hover:border-blue-200', 
    icon: 'bg-blue-100 text-blue-700', 
    btn: 'bg-blue-700 hover:bg-blue-800', 
    badge: 'bg-blue-50 text-blue-700' 
  },
  green: { 
    card: 'hover:border-green-200', 
    icon: 'bg-green-100 text-green-700', 
    btn: 'bg-green-700 hover:bg-green-800', 
    badge: 'bg-green-50 text-green-700' 
  },
  orange: { 
    card: 'hover:border-orange-200', 
    icon: 'bg-orange-100 text-orange-700', 
    btn: 'bg-orange-600 hover:bg-orange-700', 
    badge: 'bg-orange-50 text-orange-700' 
  },
  purple: { 
    card: 'hover:border-purple-200', 
    icon: 'bg-purple-100 text-purple-700', 
    btn: 'bg-purple-700 hover:bg-purple-800', 
    badge: 'bg-purple-50 text-purple-700' 
  },
  teal: { 
    card: 'hover:border-teal-200', 
    icon: 'bg-teal-100 text-teal-700', 
    btn: 'bg-teal-700 hover:bg-teal-800', 
    badge: 'bg-teal-50 text-teal-700' 
  },
  red: { 
    card: 'hover:border-red-200', 
    icon: 'bg-red-100 text-red-700', 
    btn: 'bg-red-700 hover:bg-red-800', 
    badge: 'bg-red-50 text-red-700' 
  },
};

const ServicesPage: React.FC = () => {
  const { t, lang } = useI18n();
  
  // ✅ Données depuis Supabase
  const { data: services, isLoading, error, refetch } = useServices();

  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 py-24 text-white text-center relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.18, 0.1] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -top-20 -right-20 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.08, 0.15, 0.08] }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute -bottom-20 -left-20 w-80 h-80 bg-green-400/15 rounded-full blur-3xl"
          />
        </div>
        
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
        
        <div className="relative max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-5 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-full text-green-300 text-sm font-semibold mb-6">
              {t.nav.services}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6">{t.services.title}</h1>
            <p className="text-blue-100 text-lg sm:text-xl max-w-2xl mx-auto">{t.services.subtitle}</p>
          </motion.div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* ✅ État de chargement */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-12 h-12 animate-spin text-blue-600 mb-4" />
              <p className="text-gray-500">
                {lang === 'fr' ? 'Chargement des services...' : 'Loading services...'}
              </p>
            </div>
          )}

          {/* ✅ État d'erreur */}
          {error && (
            <div className="flex flex-col items-center justify-center py-20">
              <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
              <p className="text-red-600 font-medium mb-2">
                {lang === 'fr' ? 'Erreur de chargement des services' : 'Error loading services'}
              </p>
              <p className="text-gray-500 text-sm mb-4">
                {lang === 'fr' ? 'Veuillez réessayer.' : 'Please try again.'}
              </p>
              <button
                onClick={() => refetch()}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <RefreshCw size={16} />
                {lang === 'fr' ? 'Réessayer' : 'Retry'}
              </button>
            </div>
          )}

          {/* ✅ Affichage des services */}
          {!isLoading && !error && services && (
            <>
              {services.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-10 h-10 text-gray-400" />
                  </div>
                  <p className="text-gray-500">
                    {lang === 'fr' ? 'Aucun service disponible pour le moment.' : 'No services available at the moment.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {services.map((service, i) => {
                    // Récupérer l'icône ou utiliser Globe par défaut
                    const Icon = iconMap[service.icon] || Globe;
                    // Récupérer la config couleur ou utiliser blue par défaut
                    const cfg = colorConfig[service.color] || colorConfig.blue;
                    
                    return (
                      <motion.div
                        key={service.id}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className={`bg-white border border-gray-100 ${cfg.card} rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 group`}
                      >
                        <div className="flex items-start gap-5">
                          {/* Icône */}
                          <div className={`p-4 rounded-2xl shrink-0 ${cfg.icon}`}>
                            <Icon size={28} />
                          </div>
                          
                          <div className="flex-1">
                            {/* Titre */}
                            <h2 className="text-xl font-black text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                              {service.title[lang]}
                            </h2>
                            
                            {/* Description */}
                            <p className="text-gray-600 mb-5 leading-relaxed">
                              {service.description[lang]}
                            </p>
                            
                            {/* Features */}
                            {service.features && service.features[lang] && service.features[lang].length > 0 && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                                {service.features[lang].map((feature: string, idx: number) => (
                                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                                    <CheckCircle size={15} className="text-green-500 shrink-0" />
                                    {feature}
                                  </div>
                                ))}
                              </div>
                            )}
                            
                            {/* CTA Button */}
                            <Link
                              to="/devis"
                              className={`inline-flex items-center gap-2 px-5 py-2.5 ${cfg.btn} text-white rounded-lg text-sm font-semibold transition-all duration-200`}
                            >
                              {t.services.learnMore} <ArrowRight size={14} />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Process - Section statique (inchangée) */}
      <div className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-4">
            {lang === 'fr' ? 'Notre Processus de Travail' : 'Our Work Process'}
          </h2>
          <p className="text-gray-500 mb-14 max-w-2xl mx-auto">
            {lang === 'fr' 
              ? 'Une méthodologie éprouvée pour garantir la réussite de vos projets IT' 
              : 'A proven methodology to ensure the success of your IT projects'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { 
                step: '01', 
                title: lang === 'fr' ? 'Analyse' : 'Analysis', 
                desc: lang === 'fr' ? 'Audit et compréhension de vos besoins' : 'Audit and understanding your needs' 
              },
              { 
                step: '02', 
                title: lang === 'fr' ? 'Conception' : 'Design', 
                desc: lang === 'fr' ? 'Architecture et planification' : 'Architecture and planning' 
              },
              { 
                step: '03', 
                title: lang === 'fr' ? 'Réalisation' : 'Development', 
                desc: lang === 'fr' ? 'Développement et déploiement agile' : 'Agile development and deployment' 
              },
              { 
                step: '04', 
                title: 'Support', 
                desc: lang === 'fr' ? 'Maintenance et évolution continue' : 'Ongoing maintenance and evolution' 
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative"
              >
                <div className="text-5xl font-black text-blue-100 mb-3">{item.step}</div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
                {i < 3 && (
                  <div className="hidden sm:block absolute top-6 right-0 translate-x-1/2 text-gray-200 text-2xl">→</div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
              {lang === 'fr' 
                ? 'Prêt à transformer votre entreprise ?' 
                : 'Ready to transform your business?'}
            </h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto">
              {lang === 'fr'
                ? 'Contactez-nous dès aujourd\'hui pour discuter de vos besoins et obtenir un devis personnalisé.'
                : 'Contact us today to discuss your needs and get a personalized quote.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/devis"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-700 rounded-xl font-bold hover:bg-gray-100 transition-colors"
              >
                {lang === 'fr' ? 'Demander un devis' : 'Request a quote'}
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-800 text-white rounded-xl font-bold hover:bg-blue-900 transition-colors border border-blue-500"
              >
                {lang === 'fr' ? 'Nous contacter' : 'Contact us'}
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;