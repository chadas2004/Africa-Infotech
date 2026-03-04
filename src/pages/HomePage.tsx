import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, CheckCircle, Globe, Shield, Cloud, Network, Database, Headphones, 
  ChevronRight, Code, Loader2, FolderOpen, Users 
} from 'lucide-react';
import { useI18n } from '../context/i18n';
import { CountUp } from '../components/CountUp';

// ✅ Import des hooks Supabase
import { useServices } from '../hooks/useServices';
import { useProjects } from '../hooks/useProjects';
import { useTeam } from '../hooks/useTeam';

// Icon & Color Maps
const iconMap: Record<string, React.FC<{ size?: number; className?: string }>> = {
  Globe, Shield, Cloud, Network, Database, Headphones, Code,
};

const colorMap: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-700 border-blue-200',
  green: 'bg-green-100 text-green-700 border-green-200',
  orange: 'bg-orange-100 text-orange-700 border-orange-200',
  purple: 'bg-purple-100 text-purple-700 border-purple-200',
  teal: 'bg-teal-100 text-teal-700 border-teal-200',
  red: 'bg-red-100 text-red-700 border-red-200',
};

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const HomePage: React.FC = () => {
  const { t, lang } = useI18n();

  // ✅ Données depuis Supabase
  const { data: services, isLoading: loadingServices } = useServices();
  const { data: projects, isLoading: loadingProjects } = useProjects();
  const { data: teamMembers, isLoading: loadingTeam } = useTeam();

  // Stats (peuvent aussi venir de Supabase si tu veux)
  const stats = [
    { value: 120, suffix: '+', label: t.hero.stat1 },
    { value: 85, suffix: '+', label: t.hero.stat2 },
    { value: 30, suffix: '+', label: t.hero.stat3 },
    { value: 8, suffix: '+', label: t.hero.stat4 },
  ];

  // Featured projects (3 premiers avec featured en priorité)
  const featuredProjects = React.useMemo(() => {
    if (!projects) return [];
    const featured = projects.filter(p => p.featured);
    const others = projects.filter(p => !p.featured);
    return [...featured, ...others].slice(0, 3);
  }, [projects]);

  return (
    <div>
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 flex items-center overflow-hidden">
        {/* Animated background orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute -top-20 -right-20 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -bottom-20 -left-20 w-80 h-80 bg-green-400/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.18, 0.1] }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute top-1/2 left-1/3 w-64 h-64 bg-purple-400/20 rounded-full blur-3xl"
          />
        </div>

        {/* Circuit board pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M0 50 L50 50 L50 25 M50 75 L100 75 L100 50 M25 0 L25 50 M75 50 L75 100" 
                      stroke="white" strokeWidth="1" fill="none"/>
                <circle cx="50" cy="50" r="2" fill="white"/>
                <circle cx="0" cy="50" r="2" fill="white"/>
                <circle cx="100" cy="50" r="2" fill="white"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#circuit)"/>
          </svg>
        </div>

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-left"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-full text-green-300 text-sm font-semibold mb-6"
              >
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                {t.hero.badge}
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.15] mb-6">
                <span className="block">{t.hero.title}</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-300 to-green-300">
                  {t.hero.titleHighlight}
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-blue-100 leading-relaxed mb-10 max-w-xl">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 px-7 py-4 bg-white text-blue-900 rounded-xl font-bold text-base hover:bg-blue-50 transition-all duration-200 shadow-xl hover:shadow-2xl hover:-translate-y-1"
                >
                  {t.hero.cta1}
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/devis"
                  className="group inline-flex items-center gap-2 px-7 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold text-base hover:from-green-400 hover:to-emerald-400 transition-all duration-200 shadow-xl hover:shadow-2xl hover:-translate-y-1"
                >
                  {t.hero.cta2}
                  <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  <div className="text-3xl sm:text-4xl font-black text-white mb-2">
                    <CountUp end={stat.value} suffix={stat.suffix} duration={2500} />
                  </div>
                  <div className="text-sm sm:text-base text-blue-100 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L1440 120L1440 60C1200 20 960 100 720 60C480 20 240 100 0 60L0 120Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ==================== SERVICES PREVIEW ==================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeInUp}
            viewport={{ once: true }}
            whileInView="animate"
            initial="initial"
            className="text-center mb-14"
          >
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">{t.nav.services}</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mt-2 mb-4">{t.services.title}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{t.services.subtitle}</p>
          </motion.div>

          {/* ✅ Loading State */}
          {loadingServices && (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
          )}

          {/* ✅ Services Grid */}
          {!loadingServices && services && services.length > 0 && (
            <motion.div
              variants={stagger}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {services.map((service) => {
                const Icon = iconMap[service.icon] || Globe;
                const colorClass = colorMap[service.color] || colorMap.blue;
                return (
                  <motion.div
                    key={service.id}
                    variants={fadeInUp}
                    className="hover-elevate bg-white border border-gray-100 rounded-2xl p-6 shadow-sm group cursor-pointer"
                  >
                    <Link to="/services" className="block">
                      <div className={`inline-flex p-3 rounded-xl border ${colorClass} mb-4`}>
                        <Icon size={22} />
                      </div>
                      <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-blue-700 transition-colors">
                        {service.title[lang]}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed mb-4">
                        {service.description[lang]}
                      </p>
                      <div className="flex items-center gap-1 text-blue-600 text-sm font-semibold group-hover:gap-2 transition-all">
                        {t.services.learnMore} <ArrowRight size={14} />
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {/* Empty state */}
          {!loadingServices && (!services || services.length === 0) && (
            <div className="text-center py-12">
              <p className="text-gray-500">
                {lang === 'fr' ? 'Aucun service disponible.' : 'No services available.'}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ==================== WHY US ==================== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">
                {lang === 'fr' ? 'Pourquoi nous ?' : 'Why us?'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mt-2 mb-6">
                {lang === 'fr' 
                  ? 'L\'expertise africaine au service de votre croissance' 
                  : 'African expertise at the service of your growth'}
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {lang === 'fr'
                  ? 'Notre équipe combine une expertise technique internationale avec une profonde compréhension des marchés africains. Nous ne sommes pas juste un prestataire, nous sommes votre partenaire stratégique.'
                  : 'Our team combines international technical expertise with a deep understanding of African markets. We are not just a service provider, we are your strategic partner.'}
              </p>
              <ul className="space-y-4">
                {[
                  lang === 'fr' ? 'Équipe certifiée (AWS, Azure, CISSP, CCNP)' : 'Certified team (AWS, Azure, CISSP, CCNP)',
                  lang === 'fr' ? 'Support 24/7 avec SLA garanti' : '24/7 support with guaranteed SLA',
                  lang === 'fr' ? 'Expertise multi-sectorielle (Banque, Télécom, Santé)' : 'Multi-sector expertise (Banking, Telecom, Health)',
                  lang === 'fr' ? 'Solutions adaptées au contexte africain' : 'Solutions adapted to the African context',
                  lang === 'fr' ? 'Présence en Afrique de l\'Ouest et Centrale' : 'Presence in West and Central Africa',
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-gray-700"
                  >
                    <CheckCircle size={20} className="text-green-500 shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-blue-700 text-white rounded-xl font-semibold hover:bg-blue-800 transition-colors"
              >
                {lang === 'fr' ? 'En savoir plus' : 'Learn more'} <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { label: lang === 'fr' ? 'Satisfaction client' : 'Client satisfaction', value: 98, suffix: '%', color: 'bg-blue-700' },
                { label: lang === 'fr' ? 'Projets livrés à temps' : 'Projects on time', value: 95, suffix: '%', color: 'bg-green-600' },
                { label: lang === 'fr' ? 'Réduction des coûts' : 'Cost reduction', value: 40, suffix: '%', color: 'bg-orange-500' },
                { label: 'Uptime moyen', value: 99.9, suffix: '%', decimals: 1, color: 'bg-purple-700' },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`${item.color} text-white rounded-2xl p-6 text-center hover-elevate`}
                >
                  <div className="text-3xl font-black mb-1">
                    <CountUp end={item.value} suffix={item.suffix} decimals={item.decimals} duration={2500} />
                  </div>
                  <div className="text-sm opacity-90 font-medium">{item.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== FEATURED PROJECTS ==================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">{t.nav.portfolio}</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mt-2 mb-4">{t.portfolio.title}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{t.portfolio.subtitle}</p>
          </motion.div>

          {/* ✅ Loading State */}
          {loadingProjects && (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
          )}

          {/* ✅ Projects Grid */}
          {!loadingProjects && featuredProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="hover-elevate group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
                >
                  <Link to={`/realisations/${project.id}`}>
                    <div className="h-48 overflow-hidden relative bg-gray-100">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title[lang]}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = `https://via.placeholder.com/600x400/1e40af/ffffff?text=${encodeURIComponent(project.title[lang])}`;
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800">
                          <FolderOpen className="w-12 h-12 text-white/50" />
                        </div>
                      )}
                      {project.featured && (
                        <span className="absolute top-3 right-3 text-xs font-semibold text-white bg-yellow-500 px-2 py-1 rounded-full">
                          ⭐ {lang === 'fr' ? 'Vedette' : 'Featured'}
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                        {project.category[lang]}
                      </span>
                      <h3 className="font-bold text-gray-900 mt-3 mb-2 group-hover:text-blue-700 transition-colors">
                        {project.title[lang]}
                      </h3>
                      <p className="text-sm text-gray-500 mb-3">
                        {t.portfolio.client}: <span className="font-semibold text-gray-700">{project.client}</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span key={tech} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loadingProjects && featuredProjects.length === 0 && (
            <div className="text-center py-12">
              <FolderOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">
                {lang === 'fr' ? 'Aucun projet disponible.' : 'No projects available.'}
              </p>
            </div>
          )}

          <div className="text-center mt-10">
            <Link
              to="/realisations"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-blue-700 text-blue-700 rounded-xl font-semibold hover:bg-blue-700 hover:text-white transition-all duration-200"
            >
              {t.portfolio.allProjects} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== TEAM PREVIEW ==================== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">{t.nav.team}</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mt-2 mb-4">{t.team.title}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{t.team.subtitle}</p>
          </motion.div>

          {/* ✅ Loading State */}
          {loadingTeam && (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
          )}

          {/* ✅ Team Grid */}
          {!loadingTeam && teamMembers && teamMembers.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {teamMembers.slice(0, 6).map((member, i) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="hover-elevate text-center group"
                >
                  <Link to="/equipe">
                    <div className="relative mb-3">
                      <img
                        src={member.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&size=200&background=random`}
                        alt={member.name}
                        className="w-full aspect-square object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-300"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&size=200&background=0D8ABC&color=fff`;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-sm">{member.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{member.role[lang]}</p>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loadingTeam && (!teamMembers || teamMembers.length === 0) && (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">
                {lang === 'fr' ? 'Aucun membre d\'équipe.' : 'No team members.'}
              </p>
            </div>
          )}

          {/* View all team button */}
          {teamMembers && teamMembers.length > 6 && (
            <div className="text-center mt-10">
              <Link
                to="/equipe"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-blue-700 text-blue-700 rounded-xl font-semibold hover:bg-blue-700 hover:text-white transition-all duration-200"
              >
                {lang === 'fr' ? 'Voir toute l\'équipe' : 'View all team'} <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ==================== CTA BANNER ==================== */}
      <section className="py-20 bg-gradient-to-r from-blue-800 to-blue-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              {lang === 'fr' ? 'Prêt à démarrer votre projet ?' : 'Ready to start your project?'}
            </h2>
            <p className="text-blue-200 mb-8 text-lg">
              {lang === 'fr'
                ? 'Contactez nos experts et obtenez une consultation gratuite sous 24h.'
                : 'Contact our experts and get a free consultation within 24 hours.'}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/devis"
                className="px-8 py-4 bg-green-500 hover:bg-green-400 text-white rounded-xl font-bold transition-all hover:-translate-y-1 shadow-lg"
              >
                {t.nav.quote}
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-xl font-bold transition-all hover:-translate-y-1"
              >
                {t.nav.contact}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;