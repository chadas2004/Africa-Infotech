import React, { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, CheckCircle, Calendar, Users, Building2, 
  Loader2, AlertCircle, RefreshCw, FolderOpen 
} from 'lucide-react';
import { useI18n } from '../context/i18n';
import { useProjects } from '../hooks/useProjects';

// ==================== PORTFOLIO LIST ====================
const PortfolioList: React.FC = () => {
  const { t, lang } = useI18n();
  const [filter, setFilter] = useState('all');
  
  // ✅ Données depuis Supabase
  const { data: projects, isLoading, error, refetch } = useProjects();

  // ✅ Extraire les catégories uniques
  const categories = useMemo(() => {
    if (!projects || projects.length === 0) return ['all'];
    const cats = Array.from(new Set(projects.map((p) => p.category[lang])));
    return ['all', ...cats];
  }, [projects, lang]);

  // ✅ Filtrer les projets
  const filtered = useMemo(() => {
    if (!projects) return [];
    if (filter === 'all') return projects;
    return projects.filter((p) => p.category[lang] === filter);
  }, [projects, filter, lang]);

  return (
    <div className="pt-20">
      {/* Hero Section */}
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
              {t.nav.portfolio}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6">{t.portfolio.title}</h1>
            <p className="text-blue-100 text-lg sm:text-xl">{t.portfolio.subtitle}</p>
          </motion.div>
        </div>
      </div>

      {/* Content Section */}
      <div className="py-16 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* ✅ État de chargement */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-12 h-12 animate-spin text-blue-600 mb-4" />
              <p className="text-gray-500">
                {lang === 'fr' ? 'Chargement des projets...' : 'Loading projects...'}
              </p>
            </div>
          )}

          {/* ✅ État d'erreur */}
          {error && (
            <div className="flex flex-col items-center justify-center py-20">
              <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
              <p className="text-red-600 font-medium mb-2">
                {lang === 'fr' ? 'Erreur de chargement des projets' : 'Error loading projects'}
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

          {/* ✅ Affichage des projets */}
          {!isLoading && !error && projects && (
            <>
              {projects.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FolderOpen className="w-10 h-10 text-gray-400" />
                  </div>
                  <p className="text-gray-500">
                    {lang === 'fr' ? 'Aucun projet disponible pour le moment.' : 'No projects available at the moment.'}
                  </p>
                </div>
              ) : (
                <>
                  {/* Filter Buttons */}
                  <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                          filter === cat
                            ? 'bg-blue-700 text-white shadow-md'
                            : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:text-blue-700'
                        }`}
                      >
                        {cat === 'all' ? (lang === 'fr' ? 'Tous' : 'All') : cat}
                      </button>
                    ))}
                  </div>

                  {/* Projects Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filtered.map((project, i) => (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        layout
                        className="hover-elevate group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
                      >
                        <Link to={`/realisations/${project.id}`}>
                          {/* Image */}
                          <div className="h-52 overflow-hidden relative bg-gray-100">
                            {project.image ? (
                              <img
                                src={project.image}
                                alt={project.title[lang]}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = `https://via.placeholder.com/600x400/1e40af/ffffff?text=${encodeURIComponent(project.title[lang])}`;
                                }}
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800">
                                <FolderOpen className="w-16 h-16 text-white/50" />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent" />
                            <span className="absolute bottom-3 left-3 text-xs font-semibold text-white bg-blue-600 px-3 py-1 rounded-full">
                              {project.category[lang]}
                            </span>
                            {project.featured && (
                              <span className="absolute top-3 right-3 text-xs font-semibold text-white bg-yellow-500 px-3 py-1 rounded-full">
                                ⭐ {lang === 'fr' ? 'Vedette' : 'Featured'}
                              </span>
                            )}
                          </div>

                          {/* Content */}
                          <div className="p-6">
                            <h3 className="font-black text-gray-900 text-lg mb-2 group-hover:text-blue-700 transition-colors leading-tight">
                              {project.title[lang]}
                            </h3>
                            
                            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                              <span className="flex items-center gap-1.5">
                                <Users size={14} /> {project.client}
                              </span>
                              {project.year && (
                                <span className="flex items-center gap-1.5">
                                  <Calendar size={14} /> {project.year}
                                </span>
                              )}
                            </div>
                            
                            <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                              {project.description[lang]}
                            </p>
                            
                            {/* Technologies */}
                            <div className="flex flex-wrap gap-1.5 mb-4">
                              {project.technologies.slice(0, 4).map((tech) => (
                                <span key={tech} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                                  {tech}
                                </span>
                              ))}
                              {project.technologies.length > 4 && (
                                <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                                  +{project.technologies.length - 4}
                                </span>
                              )}
                            </div>
                            
                            <span className="text-blue-600 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                              {t.portfolio.viewProject} →
                            </span>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>

                  {/* No results message */}
                  {filtered.length === 0 && (
                    <div className="text-center py-12">
                      <p className="text-gray-500">
                        {lang === 'fr' 
                          ? 'Aucun projet dans cette catégorie.' 
                          : 'No projects in this category.'}
                      </p>
                      <button
                        onClick={() => setFilter('all')}
                        className="mt-4 text-blue-600 hover:underline"
                      >
                        {lang === 'fr' ? 'Voir tous les projets' : 'View all projects'}
                      </button>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ==================== PROJECT DETAIL ====================
const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, lang } = useI18n();
  
  // ✅ Charger tous les projets depuis Supabase
  const { data: projects, isLoading, error } = useProjects();

  // ✅ Trouver le projet par ID (slug est maintenant l'ID)
  const project = useMemo(() => {
    if (!projects || !slug) return null;
    // Chercher par ID
    return projects.find((p) => p.id.toString() === slug);
  }, [projects, slug]);

  // ✅ Projets similaires (même catégorie)
  const similarProjects = useMemo(() => {
    if (!projects || !project) return [];
    return projects
      .filter((p) => p.id !== project.id && p.category[lang] === project.category[lang])
      .slice(0, 3);
  }, [projects, project, lang]);

  // Loading state
  if (isLoading) {
    return (
      <div className="pt-32 min-h-screen flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600 mb-4" />
        <p className="text-gray-500">
          {lang === 'fr' ? 'Chargement du projet...' : 'Loading project...'}
        </p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="pt-32 min-h-screen flex flex-col items-center justify-center">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <p className="text-red-600 font-medium">
          {lang === 'fr' ? 'Erreur de chargement' : 'Loading error'}
        </p>
        <Link to="/realisations" className="text-blue-600 mt-4 hover:underline">
          ← {t.portfolio.backToList}
        </Link>
      </div>
    );
  }

  // Not found state
  if (!project) {
    return (
      <div className="pt-32 text-center min-h-screen bg-gray-50">
        <div className="max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FolderOpen className="w-10 h-10 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">
            {lang === 'fr' ? 'Projet non trouvé' : 'Project not found'}
          </h2>
          <p className="text-gray-500 mb-6">
            {lang === 'fr' 
              ? 'Ce projet n\'existe pas ou a été supprimé.' 
              : 'This project does not exist or has been deleted.'}
          </p>
          <Link 
            to="/realisations" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft size={18} />
            {t.portfolio.backToList}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 py-16 text-white relative overflow-hidden">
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
        
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/realisations"
            className="inline-flex items-center gap-2 text-blue-200 hover:text-white mb-6 text-sm font-semibold transition-colors"
          >
            <ArrowLeft size={16} /> {t.portfolio.backToList}
          </Link>
          
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-full text-green-300 text-sm font-semibold">
                  {project.category[lang]}
                </span>
                {project.featured && (
                  <span className="inline-block px-4 py-2 bg-yellow-500/20 border border-yellow-400/30 rounded-full text-yellow-300 text-sm font-semibold">
                    ⭐ {lang === 'fr' ? 'Projet vedette' : 'Featured project'}
                  </span>
                )}
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
                {project.title[lang]}
              </h1>
              
              <div className="flex items-center gap-6 text-blue-100 text-sm">
                <span className="flex items-center gap-2">
                  <Building2 size={14} /> {project.client}
                </span>
                {project.year && (
                  <span className="flex items-center gap-2">
                    <Calendar size={14} /> {project.year}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              {/* Image */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                {project.image ? (
                  <img 
                    src={project.image} 
                    alt={project.title[lang]} 
                    className="w-full h-72 sm:h-96 object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://via.placeholder.com/800x400/1e40af/ffffff?text=${encodeURIComponent(project.title[lang])}`;
                    }}
                  />
                ) : (
                  <div className="w-full h-72 sm:h-96 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                    <FolderOpen className="w-24 h-24 text-white/30" />
                  </div>
                )}
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <h2 className="text-xl font-black text-gray-900 mb-4">
                {lang === 'fr' ? 'Description du Projet' : 'Project Description'}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {project.description[lang]}
              </p>
            </motion.div>

            {/* Results - Si tu ajoutes ce champ dans Supabase */}
            {/* Pour l'instant, on peut afficher les technologies comme "résultats" */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <h2 className="text-xl font-black text-gray-900 mb-5">
                {lang === 'fr' ? 'Technologies Utilisées' : 'Technologies Used'}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {project.technologies.map((tech, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                    <CheckCircle size={18} className="text-blue-600 shrink-0" />
                    <span className="font-semibold text-gray-800 text-sm">{tech}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Technologies Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <h3 className="font-bold text-gray-900 mb-4">
                {lang === 'fr' ? 'Informations' : 'Information'}
              </h3>
              <div className="space-y-4">
                <div>
                  <span className="text-xs text-gray-500 uppercase tracking-wide">Client</span>
                  <p className="font-semibold text-gray-900">{project.client}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-500 uppercase tracking-wide">
                    {lang === 'fr' ? 'Catégorie' : 'Category'}
                  </span>
                  <p className="font-semibold text-gray-900">{project.category[lang]}</p>
                </div>
                {project.year && (
                  <div>
                    <span className="text-xs text-gray-500 uppercase tracking-wide">
                      {lang === 'fr' ? 'Année' : 'Year'}
                    </span>
                    <p className="font-semibold text-gray-900">{project.year}</p>
                  </div>
                )}
                <div>
                  <span className="text-xs text-gray-500 uppercase tracking-wide">
                    {lang === 'fr' ? 'Technologies' : 'Technologies'}
                  </span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.technologies.map((tech) => (
                      <span 
                        key={tech} 
                        className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-lg border border-blue-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-blue-700 to-blue-800 rounded-2xl p-6 text-white"
            >
              <h3 className="font-bold mb-3">
                {lang === 'fr' ? 'Un projet similaire ?' : 'Similar project?'}
              </h3>
              <p className="text-blue-200 text-sm mb-4">
                {lang === 'fr'
                  ? 'Notre équipe est disponible pour discuter de votre projet.'
                  : 'Our team is available to discuss your project.'}
              </p>
              <Link
                to="/devis"
                className="block text-center px-4 py-3 bg-white text-blue-700 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors"
              >
                {t.nav.quote}
              </Link>
            </motion.div>

            {/* Similar Projects */}
            {similarProjects.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <h3 className="font-bold text-gray-900 mb-4">
                  {lang === 'fr' ? 'Projets similaires' : 'Similar projects'}
                </h3>
                <div className="space-y-3">
                  {similarProjects.map((p) => (
                    <Link
                      key={p.id}
                      to={`/realisations/${p.id}`}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                        {p.image ? (
                          <img 
                            src={p.image} 
                            alt={p.title[lang]} 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-blue-100 flex items-center justify-center">
                            <FolderOpen size={16} className="text-blue-400" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 text-sm truncate">
                          {p.title[lang]}
                        </p>
                        <p className="text-xs text-gray-500">{p.client}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export { PortfolioList, ProjectDetail };