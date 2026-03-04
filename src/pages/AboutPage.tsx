import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Zap, Shield, Users } from 'lucide-react';
import { useI18n } from '../context/i18n';

const AboutPage: React.FC = () => {
  const { t, lang } = useI18n();

  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="hero-gradient py-20 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
        <div className="relative max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-sm font-medium mb-4">
              {t.nav.about}
            </span>
            <h1 className="text-4xl sm:text-5xl font-black mb-4">{t.about.title}</h1>
            <p className="text-blue-200 text-lg max-w-2xl mx-auto">{t.about.subtitle}</p>
          </motion.div>
        </div>
      </div>

      {/* Story */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                {lang === 'fr' ? 'Notre Histoire' : 'Our Story'}
              </span>
              <h2 className="text-3xl font-black text-gray-900 mt-2 mb-6">
                {lang === 'fr' ? 'Fondée par des passionnés de technologie' : 'Founded by technology enthusiasts'}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {lang === 'fr'
                  ? 'Africa Infotech Innovation a été fondée en 2016 à Dakar par une équipe d\'ingénieurs et experts IT avec une vision claire : rendre les technologies de pointe accessibles aux entreprises africaines.'
                  : 'Africa Infotech Innovation was founded in 2016 in Dakar by a team of engineers and IT experts with a clear vision: making cutting-edge technologies accessible to African businesses.'}
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                {lang === 'fr'
                  ? 'En 8 ans, nous avons accompagné plus de 85 entreprises dans leur transformation digitale, dans des secteurs aussi divers que la finance, la santé, les télécoms et l\'industrie.'
                  : 'In 8 years, we have supported more than 85 companies in their digital transformation, in sectors as diverse as finance, health, telecoms and industry.'}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {lang === 'fr'
                  ? 'Aujourd\'hui, avec des bureaux à Dakar et Abidjan, nous sommes reconnus comme l\'un des leaders des services IT B2B en Afrique de l\'Ouest.'
                  : 'Today, with offices in Dakar and Abidjan, we are recognized as one of the leaders in B2B IT services in West Africa.'}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-blue-700 to-green-700 rounded-3xl p-8 text-white">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: '2016', label: lang === 'fr' ? 'Année de fondation' : 'Year founded' },
                    { value: '2', label: lang === 'fr' ? 'Bureaux en Afrique' : 'Offices in Africa' },
                    { value: '30+', label: lang === 'fr' ? 'Experts certifiés' : 'Certified experts' },
                    { value: '85+', label: lang === 'fr' ? 'Clients satisfaits' : 'Satisfied clients' },
                  ].map((item, i) => (
                    <div key={i} className="text-center p-4 bg-white/10 rounded-2xl">
                      <div className="text-3xl font-black mb-1">{item.value}</div>
                      <div className="text-sm text-white/80">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {[
              {
                icon: Target,
                title: t.about.mission,
                text: t.about.missionText,
                color: 'bg-blue-700',
              },
              {
                icon: Eye,
                title: t.about.vision,
                text: t.about.visionText,
                color: 'bg-green-700',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`${item.color} text-white rounded-2xl p-8`}
              >
                <div className="p-3 bg-white/10 rounded-xl w-fit mb-4">
                  <item.icon size={28} />
                </div>
                <h3 className="text-xl font-black mb-3">{item.title}</h3>
                <p className="text-white/85 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Values */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-gray-900">{t.about.values}</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap, title: t.about.value1, color: 'text-blue-600 bg-blue-50', desc: lang === 'fr' ? 'Nous visons l\'excellence dans chaque livraison' : 'We aim for excellence in every delivery' },
              { icon: Heart, title: t.about.value2, color: 'text-green-600 bg-green-50', desc: lang === 'fr' ? 'L\'innovation est dans notre ADN' : 'Innovation is in our DNA' },
              { icon: Shield, title: t.about.value3, color: 'text-orange-600 bg-orange-50', desc: lang === 'fr' ? 'Transparence et éthique professionnelle' : 'Transparency and professional ethics' },
              { icon: Users, title: t.about.value4, color: 'text-purple-600 bg-purple-50', desc: lang === 'fr' ? 'Nos solutions créent un impact réel' : 'Our solutions create real impact' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="hover-elevate bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100"
              >
                <div className={`${item.color} p-4 rounded-2xl w-fit mx-auto mb-4`}>
                  <item.icon size={24} />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-black text-gray-900 mb-10">
            {lang === 'fr' ? 'Nos Certifications & Partenariats' : 'Our Certifications & Partnerships'}
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['AWS Partner', 'Microsoft Azure', 'Google Cloud', 'Cisco Partner', 'Palo Alto', 'ISO 27001', 'ITIL v4', 'PMP'].map((cert) => (
              <div key={cert} className="px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:border-blue-300 hover:text-blue-700 transition-colors">
                {cert}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
