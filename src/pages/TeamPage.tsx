import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Twitter, Globe, Rocket, Globe2, BookOpen, HeartHandshake, Loader2, AlertCircle } from 'lucide-react';
import { useI18n } from '../context/i18n';
import { useTeam } from '../hooks/useTeam';

const TeamPage: React.FC = () => {
  const { t, lang } = useI18n();
  
  // ✅ Données depuis Supabase
  const { data: teamMembers, isLoading, error } = useTeam();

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
              {t.nav.team}
            </span>
            <h1 className="text-4xl sm:text-5xl font-black mb-4">{t.team.title}</h1>
            <p className="text-blue-200 text-lg">{t.team.subtitle}</p>
          </motion.div>
        </div>
      </div>

      {/* Team Members Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* ✅ État de chargement */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-12 h-12 animate-spin text-blue-600 mb-4" />
              <p className="text-gray-500">
                {lang === 'fr' ? 'Chargement de l\'équipe...' : 'Loading team...'}
              </p>
            </div>
          )}

          {/* ✅ État d'erreur */}
          {error && (
            <div className="flex flex-col items-center justify-center py-20">
              <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
              <p className="text-red-600 font-medium">
                {lang === 'fr' ? 'Erreur de chargement' : 'Loading error'}
              </p>
              <p className="text-gray-500 text-sm mt-2">
                {lang === 'fr' ? 'Veuillez réessayer plus tard.' : 'Please try again later.'}
              </p>
            </div>
          )}

          {/* ✅ Affichage des membres */}
          {!isLoading && !error && teamMembers && (
            <>
              {teamMembers.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-gray-500">
                    {lang === 'fr' ? 'Aucun membre à afficher.' : 'No team members to display.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {teamMembers.map((member, i) => (
                    <motion.div
                      key={member.id}
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="hover-elevate bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group"
                    >
                      {/* Image */}
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={member.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&size=400&background=random`}
                          alt={member.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            // Fallback si l'image ne charge pas
                            (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&size=400&background=0D8ABC&color=fff`;
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="font-black text-white text-lg">{member.name}</h3>
                          <p className="text-blue-200 text-sm">{member.role[lang]}</p>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        {/* Bio */}
                        {member.bio && member.bio[lang] && (
                          <p className="text-gray-600 text-sm leading-relaxed mb-5">
                            {member.bio[lang]}
                          </p>
                        )}

                        {/* Skills */}
                        {member.skills && member.skills.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-5">
                            {member.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-lg border border-blue-100"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Social Links */}
                        <div className="flex gap-3 pt-4 border-t border-gray-100">
                          {member.linkedin && (
                            <a
                              href={member.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="LinkedIn"
                              className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-colors"
                            >
                              <Linkedin size={16} />
                            </a>
                          )}
                          {member.email && (
                            <a
                              href={`mailto:${member.email}`}
                              aria-label="Email"
                              className="p-2 bg-green-50 hover:bg-green-100 text-green-600 rounded-lg transition-colors"
                            >
                              <Globe size={16} />
                            </a>
                          )}
                          {/* Tu peux ajouter Twitter si tu as le champ dans Supabase */}
                          <a
                            href="#"
                            aria-label="Twitter"
                            className="p-2 bg-sky-50 hover:bg-sky-100 text-sky-600 rounded-lg transition-colors"
                          >
                            <Twitter size={16} />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Culture section - inchangé */}
      <div className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-4">
            {lang === 'fr' ? 'Notre Culture d\'Entreprise' : 'Our Company Culture'}
          </h2>
          <p className="text-gray-500 mb-14 max-w-2xl mx-auto">
            {lang === 'fr'
              ? 'Chez Africa Infotech, nous croyons en la puissance du collectif et en l\'épanouissement personnel de chaque talent.'
              : 'At Africa Infotech, we believe in the power of the collective and the personal development of each talent.'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0 }}
              className="p-6 bg-gray-50 rounded-2xl hover-elevate"
            >
              <div className="p-4 rounded-2xl w-fit mx-auto mb-3 bg-blue-50 text-blue-600">
                <Rocket size={32} />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{lang === 'fr' ? 'Innovation' : 'Innovation'}</h3>
              <p className="text-sm text-gray-500">{lang === 'fr' ? 'Toujours à la pointe' : 'Always cutting-edge'}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-6 bg-gray-50 rounded-2xl hover-elevate"
            >
              <div className="p-4 rounded-2xl w-fit mx-auto mb-3 bg-green-50 text-green-600">
                <Globe2 size={32} />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{lang === 'fr' ? 'Diversité' : 'Diversity'}</h3>
              <p className="text-sm text-gray-500">{lang === 'fr' ? '12 nationalités représentées' : '12 nationalities represented'}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-6 bg-gray-50 rounded-2xl hover-elevate"
            >
              <div className="p-4 rounded-2xl w-fit mx-auto mb-3 bg-orange-50 text-orange-600">
                <BookOpen size={32} />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{lang === 'fr' ? 'Formation' : 'Learning'}</h3>
              <p className="text-sm text-gray-500">{lang === 'fr' ? 'Certifications continues' : 'Continuous certifications'}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-6 bg-gray-50 rounded-2xl hover-elevate"
            >
              <div className="p-4 rounded-2xl w-fit mx-auto mb-3 bg-purple-50 text-purple-600">
                <HeartHandshake size={32} />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{lang === 'fr' ? 'Collaboration' : 'Collaboration'}</h3>
              <p className="text-sm text-gray-500">{lang === 'fr' ? 'Esprit d\'équipe fort' : 'Strong team spirit'}</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;